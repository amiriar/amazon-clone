import { Injectable } from '@nestjs/common';
import { PaymentRepository } from '../../infrastructure/repositories/payment.repository';
import { PaymentProviderFactory } from '../../infrastructure/providers/payment-provider.factory';
import { PaymentStatus, PaymentProvider } from '../../../../../shared/src/types/common.types';
import { EventBus } from '../../infrastructure/event-bus/event-bus';
import { EventType } from '../../../../../shared/src/events/event.types';

@Injectable()
export class PaymentService {
  constructor(
    private readonly paymentRepository: PaymentRepository,
    private readonly providerFactory: PaymentProviderFactory,
    private readonly eventBus: EventBus,
  ) {}

  async processPayment(
    orderId: string,
    amount: number,
    provider: PaymentProvider,
    paymentData: any,
  ): Promise<any> {
    const paymentProvider = this.providerFactory.create(provider);
    
    try {
      const result = await paymentProvider.process(amount, paymentData);
      
      const payment = await this.paymentRepository.create({
        orderId,
        amount,
        provider,
        status: PaymentStatus.SUCCEEDED,
        transactionId: result.transactionId,
      });

      await this.eventBus.publish({
        eventId: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        eventType: EventType.PAYMENT_SUCCEEDED,
        timestamp: new Date(),
        source: 'payment-service',
        payload: {
          paymentId: payment.id,
          orderId,
          amount,
          provider,
        },
      });

      return payment;
    } catch (error) {
      const payment = await this.paymentRepository.create({
        orderId,
        amount,
        provider,
        status: PaymentStatus.FAILED,
        transactionId: null,
      });

      await this.eventBus.publish({
        eventId: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        eventType: EventType.PAYMENT_FAILED,
        timestamp: new Date(),
        source: 'payment-service',
        payload: {
          paymentId: payment.id,
          orderId,
          amount,
          provider,
          reason: error.message,
        },
      });

      throw error;
    }
  }
}

