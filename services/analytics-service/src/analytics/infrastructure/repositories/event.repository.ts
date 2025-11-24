import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import { AnalyticsEventEntity } from '../entities/analytics-event.entity';

@Injectable()
export class EventRepository {
  constructor(
    @InjectRepository(AnalyticsEventEntity)
    private readonly repository: Repository<AnalyticsEventEntity>,
  ) {}

  async create(data: {
    eventType: string;
    payload: any;
    userId?: string;
    timestamp: Date;
  }): Promise<AnalyticsEventEntity> {
    const entity = this.repository.create(data);
    return this.repository.save(entity);
  }

  async find(filters?: {
    eventType?: string;
    userId?: string;
    startDate?: Date;
    endDate?: Date;
  }): Promise<AnalyticsEventEntity[]> {
    const where: any = {};
    if (filters?.eventType) where.eventType = filters.eventType;
    if (filters?.userId) where.userId = filters.userId;
    if (filters?.startDate && filters?.endDate) {
      where.timestamp = Between(filters.startDate, filters.endDate);
    }
    return this.repository.find({ where });
  }

  async getMetrics(eventType: string, startDate: Date, endDate: Date) {
    const count = await this.repository.count({
      where: {
        eventType,
        timestamp: Between(startDate, endDate),
      },
    });
    return { eventType, count, startDate, endDate };
  }
}

