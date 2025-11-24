import { Injectable, OnModuleInit } from '@nestjs/common';
import { Kafka, Producer } from 'kafkajs';
import { DomainEvent } from '../../../../../shared/src/events/event.types';

@Injectable()
export class EventBus implements OnModuleInit {
  private producer: Producer;

  async onModuleInit() {
    const kafka = new Kafka({
      clientId: 'auth-service',
      brokers: [process.env.KAFKA_BROKER || 'localhost:9092'],
    });

    this.producer = kafka.producer();
    await this.producer.connect();
  }

  async publish(event: DomainEvent): Promise<void> {
    try {
      await this.producer.send({
        topic: event.eventType,
        messages: [
          {
            key: event.eventId,
            value: JSON.stringify(event),
          },
        ],
      });
    } catch (error) {
      console.error('Failed to publish event:', error);
    }
  }
}

