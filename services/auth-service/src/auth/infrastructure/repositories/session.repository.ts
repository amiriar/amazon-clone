import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SessionEntity } from '../entities/session.entity';
import { ISessionRepository } from '../../domain/repositories/session.repository.interface';
import { Session } from '../../domain/entities/session.entity';

@Injectable()
export class SessionRepository implements ISessionRepository {
  constructor(
    @InjectRepository(SessionEntity)
    private readonly repository: Repository<SessionEntity>,
  ) {}

  async create(session: Omit<Session, 'id' | 'createdAt'>): Promise<Session> {
    const entity = this.repository.create({
      userId: session.userId,
      token: session.token,
      expiresAt: session.expiresAt,
      revoked: session.revoked,
    });
    const saved = await this.repository.save(entity);
    return this.toDomain(saved);
  }

  async findByToken(token: string): Promise<Session | null> {
    const entity = await this.repository.findOne({ where: { token } });
    return entity ? this.toDomain(entity) : null;
  }

  async revoke(token: string): Promise<void> {
    await this.repository.update({ token }, { revoked: true });
  }

  async revokeAll(userId: string): Promise<void> {
    await this.repository.update({ userId }, { revoked: true });
  }

  async findByUserId(userId: string): Promise<Session[]> {
    const entities = await this.repository.find({ where: { userId } });
    return entities.map((e) => this.toDomain(e));
  }

  private toDomain(entity: SessionEntity): Session {
    return new Session(
      entity.id,
      entity.userId,
      entity.token,
      entity.expiresAt,
      entity.createdAt,
      entity.revoked,
    );
  }
}

