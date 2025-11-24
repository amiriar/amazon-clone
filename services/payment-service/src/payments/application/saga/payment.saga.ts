import { Injectable } from '@nestjs/common';
import { PaymentService } from '../services/payment.service';
import { EventBus } from '../../infrastructure/event-bus/event-bus';
import { EventType } from '../../../../../shared/src/events/event.types';

@Injectable()
export class PaymentSaga {
  constructor(
    private readonly paymentService: PaymentService,
    private readonly eventBus: EventBus,
  ) {}

  async handleOrderCreated(event: any): Promise<void> {
    // Saga orchestration: Start payment process
    try {
      await this.paymentService.processPayment(
        event.payload.orderId,
        event.payload.totalAmount,
        event.payload.paymentProvider || 'STRIPE',
        event.payload.paymentData || {},
      );
    } catch (error) {
      // Compensating transaction: Release inventory
      await this.eventBus.publish({
        eventId: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        eventType: EventType.INVENTORY_RELEASED,
        timestamp: new Date(),
        source: 'payment-service',
        payload: {
          orderId: event.payload.orderId,
          reason: 'Payment failed',
        },
      });
    }
  }
}

