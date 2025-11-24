import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PaymentsController } from './infrastructure/controllers/payments.controller';
import { PaymentService } from './application/services/payment.service';
import { PaymentSaga } from './application/saga/payment.saga';
import { PaymentRepository } from './infrastructure/repositories/payment.repository';
import { PaymentEntity } from './infrastructure/entities/payment.entity';
import { StripePaymentProvider } from './infrastructure/providers/stripe.provider';
import { WalletPaymentProvider } from './infrastructure/providers/wallet.provider';
import { CashOnDeliveryProvider } from './infrastructure/providers/cash-on-delivery.provider';
import { PaymentProviderFactory } from './infrastructure/providers/payment-provider.factory';
import { EventBusModule } from './infrastructure/event-bus/event-bus.module';
import { KafkaConsumerModule } from './infrastructure/kafka/kafka-consumer.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([PaymentEntity]),
    EventBusModule,
    KafkaConsumerModule,
  ],
  controllers: [PaymentsController],
  providers: [
    PaymentService,
    PaymentSaga,
    PaymentRepository,
    StripePaymentProvider,
    WalletPaymentProvider,
    CashOnDeliveryProvider,
    PaymentProviderFactory,
  ],
})
export class PaymentsModule {}

