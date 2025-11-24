import { Injectable, OnModuleInit } from '@nestjs/common';
import { Kafka, Consumer } from 'kafkajs';
import { NotificationService } from '../../application/services/notification.service';
import { EventType } from '../../../../../shared/src/events/event.types';

@Injectable()
export class KafkaConsumerService implements OnModuleInit {
  private consumer: Consumer;

  constructor(private readonly notificationService: NotificationService) {}

  async onModuleInit() {
    const kafka = new Kafka({
      clientId: 'notification-service-consumer',
      brokers: [process.env.KAFKA_BROKER || 'localhost:9092'],
    });

    this.consumer = kafka.consumer({ groupId: 'notification-service-group' });
    await this.consumer.connect();

    await this.consumer.subscribe({ topic: EventType.ORDER_CREATED, fromBeginning: false });
    await this.consumer.subscribe({ topic: EventType.ORDER_STATUS_CHANGED, fromBeginning: false });
    await this.consumer.subscribe({ topic: EventType.PAYMENT_SUCCEEDED, fromBeginning: false });

    await this.consumer.run({
      eachMessage: async ({ topic, message }) => {
        const event = JSON.parse(message.value?.toString() || '{}');
        await this.handleEvent(topic, event);
      },
    });
  }

  private async handleEvent(topic: string, event: any): Promise<void> {
    if (topic === EventType.ORDER_CREATED) {
      await this.notificationService.sendEmail(
        event.payload.userId, // In real app, fetch user email
        'Order Confirmed',
        `Your order ${event.payload.orderId} has been created successfully.`,
      );
    } else if (topic === EventType.PAYMENT_SUCCEEDED) {
      await this.notificationService.sendEmail(
        event.payload.userId,
        'Payment Successful',
        `Payment for order ${event.payload.orderId} was successful.`,
      );
    }
  }
}

