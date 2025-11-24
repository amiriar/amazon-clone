import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserEntity } from '../entities/user.entity';
import { IUserRepository } from '../../domain/repositories/user.repository.interface';
import { User, Address } from '../../domain/entities/user.entity';

@Injectable()
export class UserRepository implements IUserRepository {
  constructor(
    @InjectRepository(UserEntity)
    private readonly repository: Repository<UserEntity>,
  ) {}

  async findById(id: string): Promise<User | null> {
    const entity = await this.repository.findOne({ where: { id } });
    return entity ? this.toDomain(entity) : null;
  }

  async findAll(): Promise<User[]> {
    const entities = await this.repository.find();
    return entities.map((e) => this.toDomain(e));
  }

  async update(id: string, updates: Partial<User>): Promise<User> {
    await this.repository.update(id, updates as any);
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity) throw new Error('User not found');
    return this.toDomain(entity);
  }

  private toDomain(entity: UserEntity): User {
    return new User(
      entity.id,
      entity.email,
      entity.firstName,
      entity.lastName,
      entity.phone,
      new Address(
        entity.address.street,
        entity.address.city,
        entity.address.state,
        entity.address.zipCode,
        entity.address.country,
      ),
      entity.createdAt,
      entity.updatedAt,
    );
  }
}

