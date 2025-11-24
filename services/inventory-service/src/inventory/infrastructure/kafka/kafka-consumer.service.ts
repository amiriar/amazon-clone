import { Injectable, OnModuleInit } from '@nestjs/common';
import { Kafka, Consumer } from 'kafkajs';
import { InventoryService } from '../../application/services/inventory.service';
import { EventType } from '../../../../../shared/src/events/event.types';

@Injectable()
export class KafkaConsumerService implements OnModuleInit {
  private consumer: Consumer;

  constructor(private readonly inventoryService: InventoryService) {}

  async onModuleInit() {
    const kafka = new Kafka({
      clientId: 'inventory-service-consumer',
      brokers: [process.env.KAFKA_BROKER || 'localhost:9092'],
    });

    this.consumer = kafka.consumer({ groupId: 'inventory-service-group' });
    await this.consumer.connect();

    // Subscribe to product events
    await this.consumer.subscribe({ topic: EventType.PRODUCT_CREATED, fromBeginning: false });
    await this.consumer.subscribe({ topic: EventType.ORDER_CANCELLED, fromBeginning: false });

    await this.consumer.run({
      eachMessage: async ({ topic, message }) => {
        const event = JSON.parse(message.value?.toString() || '{}');
        await this.handleEvent(topic, event);
      },
    });
  }

  private async handleEvent(topic: string, event: any): Promise<void> {
    if (topic === EventType.PRODUCT_CREATED) {
      await this.inventoryService.updateStock(event.payload.productId, 0);
    } else if (topic === EventType.ORDER_CANCELLED) {
      for (const item of event.payload.items || []) {
        await this.inventoryService.release(
          item.productId,
          item.quantity,
          event.payload.orderId,
          'Order cancelled',
        );
      }
    }
  }
}

