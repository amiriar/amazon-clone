import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PaymentEntity } from '../entities/payment.entity';
import { PaymentStatus, PaymentProvider } from '../../../../../shared/src/types/common.types';

@Injectable()
export class PaymentRepository {
  constructor(
    @InjectRepository(PaymentEntity)
    private readonly repository: Repository<PaymentEntity>,
  ) {}

  async create(data: {
    orderId: string;
    amount: number;
    provider: PaymentProvider;
    status: PaymentStatus;
    transactionId: string | null;
  }): Promise<PaymentEntity> {
    const entity = this.repository.create(data);
    return this.repository.save(entity);
  }

  async findByOrderId(orderId: string): Promise<PaymentEntity | null> {
    return this.repository.findOne({ where: { orderId } });
  }
}

