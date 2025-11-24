import { Injectable, OnModuleInit } from '@nestjs/common';
import { Kafka, Consumer } from 'kafkajs';
import { EventType } from '../../../../../shared/src/events/event.types';
import { OrderRepository } from '../repositories/order.repository';
import { OrderStatus } from '../../infrastructure/entities/order.entity';

@Injectable()
export class KafkaConsumerService implements OnModuleInit {
  private consumer: Consumer;

  constructor(private readonly orderRepository: OrderRepository) {}

  async onModuleInit() {
    const kafka = new Kafka({
      clientId: 'order-service-consumer',
      brokers: [process.env.KAFKA_BROKER || 'localhost:9092'],
    });

    this.consumer = kafka.consumer({ groupId: 'order-service-group' });
    await this.consumer.connect();

    await this.consumer.subscribe({ topic: EventType.PAYMENT_SUCCEEDED, fromBeginning: false });
    await this.consumer.subscribe({ topic: EventType.PAYMENT_FAILED, fromBeginning: false });

    await this.consumer.run({
      eachMessage: async ({ topic, message }) => {
        const event = JSON.parse(message.value?.toString() || '{}');
        await this.handleEvent(topic, event);
      },
    });
  }

  private async handleEvent(topic: string, event: any): Promise<void> {
    if (topic === EventType.PAYMENT_SUCCEEDED) {
      const order = await this.orderRepository.findById(event.payload.orderId);
      if (order) {
        order.complete();
        await this.orderRepository.save(order);
      }
    } else if (topic === EventType.PAYMENT_FAILED) {
      const order = await this.orderRepository.findById(event.payload.orderId);
      if (order) {
        order.cancel();
        await this.orderRepository.save(order);
      }
    }
  }
}

