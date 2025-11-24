import { Controller, Post, Body, Get, Param } from '@nestjs/common';
import { PaymentService } from '../../application/services/payment.service';
import { PaymentProvider } from '../../../../../shared/src/types/common.types';

@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentService: PaymentService) {}

  @Post('process')
  async process(@Body() dto: {
    orderId: string;
    amount: number;
    provider: PaymentProvider;
    paymentData?: any;
  }) {
    return this.paymentService.processPayment(
      dto.orderId,
      dto.amount,
      dto.provider,
      dto.paymentData || {},
    );
  }
}

