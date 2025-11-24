import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { IUserRepository } from '../../domain/repositories/user.repository.interface';
import { ISessionRepository } from '../../domain/repositories/session.repository.interface';
import { User } from '../../domain/entities/user.entity';
import { Session } from '../../domain/entities/session.entity';
import { UserRole } from '../../../../../shared/src/types/common.types';
import { EventBus } from '../../infrastructure/event-bus/event-bus';
import { EventType } from '../../../../../shared/src/events/event.types';

@Injectable()
export class AuthService {
  constructor(
    private readonly userRepository: IUserRepository,
    private readonly sessionRepository: ISessionRepository,
    private readonly jwtService: JwtService,
    private readonly eventBus: EventBus,
  ) {}

  async register(email: string, password: string, roles: UserRole[] = [UserRole.CUSTOMER]): Promise<{ user: User; token: string }> {
    const existingUser = await this.userRepository.findByEmail(email);
    if (existingUser) {
      throw new ConflictException('User already exists');
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await this.userRepository.create({
      email,
      passwordHash,
      roles,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    const token = await this.generateToken(user);
    await this.createSession(user.id, token);

    // Publish event
    await this.eventBus.publish({
      eventId: this.generateEventId(),
      eventType: EventType.USER_CREATED,
      timestamp: new Date(),
      source: 'auth-service',
      payload: {
        userId: user.id,
        email: user.email,
        role: roles[0] || UserRole.CUSTOMER,
      },
    });

    return { user, token };
  }

  async login(email: string, password: string): Promise<{ user: User; token: string }> {
    const user = await this.userRepository.findByEmail(email);
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const token = await this.generateToken(user);
    await this.createSession(user.id, token);

    return { user, token };
  }

  async validateToken(token: string): Promise<User | null> {
    try {
      const payload = this.jwtService.verify(token);
      const session = await this.sessionRepository.findByToken(token);
      
      if (!session || !session.isValid()) {
        return null;
      }

      return await this.userRepository.findById(payload.sub);
    } catch {
      return null;
    }
  }

  async logout(token: string): Promise<void> {
    await this.sessionRepository.revoke(token);
  }

  async logoutAll(userId: string): Promise<void> {
    await this.sessionRepository.revokeAll(userId);
  }

  private async generateToken(user: User): Promise<string> {
    const payload = {
      sub: user.id,
      email: user.email,
      roles: user.roles,
    };
    return this.jwtService.sign(payload);
  }

  private async createSession(userId: string, token: string): Promise<void> {
    const expiresAt = new Date();
    expiresAt.setHours(expiresAt.getHours() + 24); // 24 hours

    await this.sessionRepository.create({
      userId,
      token,
      expiresAt,
      revoked: false,
      createdAt: new Date(),
    });
  }

  private generateEventId(): string {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }
}

