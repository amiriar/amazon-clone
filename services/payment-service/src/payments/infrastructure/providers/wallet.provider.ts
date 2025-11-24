import { Injectable } from '@nestjs/common';
import { IPaymentProvider } from '../../domain/interfaces/payment-provider.interface';

@Injectable()
export class WalletPaymentProvider implements IPaymentProvider {
  async process(amount: number, paymentData: any): Promise<{ transactionId: string }> {
    // Mock wallet payment
    return { transactionId: `wallet_${Date.now()}_${Math.random().toString(36).substr(2, 9)}` };
  }

  async refund(transactionId: string, amount: number): Promise<void> {
    console.log(`Refunding ${amount} to wallet for transaction ${transactionId}`);
  }
}

