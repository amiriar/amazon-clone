import { Injectable } from '@nestjs/common';
import { EventRepository } from '../../infrastructure/repositories/event.repository';

@Injectable()
export class AnalyticsService {
  constructor(private readonly eventRepository: EventRepository) {}

  async recordEvent(eventType: string, payload: any, userId?: string) {
    return this.eventRepository.create({
      eventType,
      payload,
      userId,
      timestamp: new Date(),
    });
  }

  async getEvents(filters?: { eventType?: string; userId?: string; startDate?: Date; endDate?: Date }) {
    return this.eventRepository.find(filters);
  }

  async getMetrics(eventType: string, startDate: Date, endDate: Date) {
    return this.eventRepository.getMetrics(eventType, startDate, endDate);
  }
}

