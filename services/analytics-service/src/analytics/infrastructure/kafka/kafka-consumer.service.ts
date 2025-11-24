import { Injectable, OnModuleInit } from '@nestjs/common';
import { Kafka, Consumer } from 'kafkajs';
import { AnalyticsService } from '../../application/services/analytics.service';
import { EventType } from '../../../../../shared/src/events/event.types';

@Injectable()
export class KafkaConsumerService implements OnModuleInit {
  private consumer: Consumer;

  constructor(private readonly analyticsService: AnalyticsService) {}

  async onModuleInit() {
    const kafka = new Kafka({
      clientId: 'analytics-service-consumer',
      brokers: [process.env.KAFKA_BROKER || 'localhost:9092'],
    });

    this.consumer = kafka.consumer({ groupId: 'analytics-service-group' });
    await this.consumer.connect();

    // Subscribe to all event types
    const topics = Object.values(EventType);
    for (const topic of topics) {
      await this.consumer.subscribe({ topic, fromBeginning: false });
    }

    await this.consumer.run({
      eachMessage: async ({ topic, message }) => {
        const event = JSON.parse(message.value?.toString() || '{}');
        await this.analyticsService.recordEvent(
          topic,
          event.payload,
          event.payload?.userId,
        );
      },
    });
  }
}

