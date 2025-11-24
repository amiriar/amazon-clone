import { Injectable, OnModuleInit } from '@nestjs/common';
import { Kafka, Consumer } from 'kafkajs';
import { SearchService } from '../../application/services/search.service';
import { EventType } from '../../../../../shared/src/events/event.types';

@Injectable()
export class KafkaConsumerService implements OnModuleInit {
  private consumer: Consumer;

  constructor(private readonly searchService: SearchService) {}

  async onModuleInit() {
    const kafka = new Kafka({
      clientId: 'search-service-consumer',
      brokers: [process.env.KAFKA_BROKER || 'localhost:9092'],
    });

    this.consumer = kafka.consumer({ groupId: 'search-service-group' });
    await this.consumer.connect();

    await this.consumer.subscribe({ topic: EventType.PRODUCT_CREATED, fromBeginning: false });
    await this.consumer.subscribe({ topic: EventType.PRODUCT_UPDATED, fromBeginning: false });
    await this.consumer.subscribe({ topic: EventType.PRODUCT_DELETED, fromBeginning: false });

    await this.consumer.run({
      eachMessage: async ({ topic, message }) => {
        const event = JSON.parse(message.value?.toString() || '{}');
        await this.handleEvent(topic, event);
      },
    });
  }

  private async handleEvent(topic: string, event: any): Promise<void> {
    if (topic === EventType.PRODUCT_CREATED || topic === EventType.PRODUCT_UPDATED) {
      await this.searchService.indexProduct(event.payload);
    } else if (topic === EventType.PRODUCT_DELETED) {
      await this.searchService.deleteProduct(event.payload.productId);
    }
  }
}

