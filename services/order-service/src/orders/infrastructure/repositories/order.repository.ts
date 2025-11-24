import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { OrderEntity } from '../entities/order.entity';
import { Order, OrderItem } from '../../domain/entities/order.entity';
import { OrderStatus } from '../entities/order.entity';

@Injectable()
export class OrderRepository {
  constructor(
    @InjectRepository(OrderEntity)
    private readonly repository: Repository<OrderEntity>,
  ) {}

  async save(order: Order): Promise<Order> {
    const entity = this.repository.create({
      id: order.id,
      userId: order.userId,
      items: order.items.map((i) => ({
        productId: i.productId,
        quantity: i.quantity,
        price: i.price,
      })),
      totalAmount: order.totalAmount,
      status: order.status,
    });
    const saved = await this.repository.save(entity);
    return this.toDomain(saved);
  }

  async findById(id: string): Promise<Order | null> {
    const entity = await this.repository.findOne({ where: { id } });
    return entity ? this.toDomain(entity) : null;
  }

  private toDomain(entity: OrderEntity): Order {
    return new Order(
      entity.id,
      entity.userId,
      entity.items.map((i) => new OrderItem(i.productId, i.quantity, i.price)),
      parseFloat(entity.totalAmount.toString()),
      entity.status as OrderStatus,
      entity.createdAt,
      entity.updatedAt,
    );
  }
}

