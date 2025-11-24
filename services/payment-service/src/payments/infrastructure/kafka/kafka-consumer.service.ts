import { Injectable, OnModuleInit } from '@nestjs/common';
import { Kafka, Consumer } from 'kafkajs';
import { PaymentSaga } from '../../application/saga/payment.saga';
import { EventType } from '../../../../../shared/src/events/event.types';

@Injectable()
export class KafkaConsumerService implements OnModuleInit {
  private consumer: Consumer;

  constructor(private readonly paymentSaga: PaymentSaga) {}

  async onModuleInit() {
    const kafka = new Kafka({
      clientId: 'payment-service-consumer',
      brokers: [process.env.KAFKA_BROKER || 'localhost:9092'],
    });

    this.consumer = kafka.consumer({ groupId: 'payment-service-group' });
    await this.consumer.connect();

    await this.consumer.subscribe({ topic: EventType.ORDER_CREATED, fromBeginning: false });

    await this.consumer.run({
      eachMessage: async ({ topic, message }) => {
        const event = JSON.parse(message.value?.toString() || '{}');
        if (topic === EventType.ORDER_CREATED) {
          await this.paymentSaga.handleOrderCreated(event);
        }
      },
    });
  }
}

