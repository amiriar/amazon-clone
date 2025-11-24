import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { OrderEventEntity } from '../entities/order-event.entity';

@Injectable()
export class OrderEventStore {
  constructor(
    @InjectRepository(OrderEventEntity)
    private readonly repository: Repository<OrderEventEntity>,
  ) {}

  async append(orderId: string, eventType: string, eventData: any): Promise<void> {
    const event = this.repository.create({
      orderId,
      eventType,
      eventData,
    });
    await this.repository.save(event);
  }

  async getEvents(orderId: string): Promise<OrderEventEntity[]> {
    return this.repository.find({
      where: { orderId },
      order: { createdAt: 'ASC' },
    });
  }
}

