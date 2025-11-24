import { QueryHandler, IQueryHandler } from '@nestjs/cqrs';
import { GetOrderQuery } from '../get-order.query';
import { OrderRepository } from '../../../infrastructure/repositories/order.repository';

@QueryHandler(GetOrderQuery)
export class GetOrderHandler implements IQueryHandler<GetOrderQuery> {
  constructor(private readonly orderRepository: OrderRepository) {}

  async execute(query: GetOrderQuery) {
    return this.orderRepository.findById(query.orderId);
  }
}

