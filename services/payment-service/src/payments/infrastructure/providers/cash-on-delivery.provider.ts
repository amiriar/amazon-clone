import { Injectable } from '@nestjs/common';
import { IPaymentProvider } from '../../domain/interfaces/payment-provider.interface';

@Injectable()
export class CashOnDeliveryProvider implements IPaymentProvider {
  async process(amount: number, paymentData: any): Promise<{ transactionId: string }> {
    // COD - payment deferred
    return { transactionId: `cod_${Date.now()}_${Math.random().toString(36).substr(2, 9)}` };
  }

  async refund(transactionId: string, amount: number): Promise<void> {
    // COD refunds handled separately
    console.log(`COD refund for transaction ${transactionId}`);
  }
}

