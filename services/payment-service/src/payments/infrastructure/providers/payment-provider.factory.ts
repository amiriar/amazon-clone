import { Injectable } from '@nestjs/common';
import { PaymentProvider } from '../../../../../shared/src/types/common.types';
import { IPaymentProvider } from '../../domain/interfaces/payment-provider.interface';
import { StripePaymentProvider } from './stripe.provider';
import { WalletPaymentProvider } from './wallet.provider';
import { CashOnDeliveryProvider } from './cash-on-delivery.provider';

@Injectable()
export class PaymentProviderFactory {
  constructor(
    private readonly stripeProvider: StripePaymentProvider,
    private readonly walletProvider: WalletPaymentProvider,
    private readonly codProvider: CashOnDeliveryProvider,
  ) {}

  create(provider: PaymentProvider): IPaymentProvider {
    switch (provider) {
      case PaymentProvider.STRIPE:
        return this.stripeProvider;
      case PaymentProvider.WALLET:
        return this.walletProvider;
      case PaymentProvider.CASH_ON_DELIVERY:
        return this.codProvider;
      default:
        throw new Error(`Unknown payment provider: ${provider}`);
    }
  }
}

