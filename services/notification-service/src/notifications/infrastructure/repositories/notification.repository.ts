import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NotificationEntity } from '../entities/notification.entity';

@Injectable()
export class NotificationRepository {
  constructor(
    @InjectRepository(NotificationEntity)
    private readonly repository: Repository<NotificationEntity>,
  ) {}

  async create(data: {
    type: string;
    recipient: string;
    subject: string | null;
    body: string;
    status: string;
  }): Promise<NotificationEntity> {
    const entity = this.repository.create(data);
    return this.repository.save(entity);
  }
}

