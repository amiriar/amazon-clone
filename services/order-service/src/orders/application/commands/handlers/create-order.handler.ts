import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { CreateOrderCommand } from '../create-order.command';
import { OrderRepository } from '../../../infrastructure/repositories/order.repository';
import { OrderEventStore } from '../../../infrastructure/event-store/order-event-store';
import { Order, OrderItem } from '../../../domain/entities/order.entity';
import { OrderStatus } from '../../../domain/entities/order.entity';
import { EventBus } from '../../../infrastructure/event-bus/event-bus';
import { EventType } from '../../../../../shared/src/events/event.types';

@CommandHandler(CreateOrderCommand)
export class CreateOrderHandler implements ICommandHandler<CreateOrderCommand> {
  constructor(
    private readonly orderRepository: OrderRepository,
    private readonly eventStore: OrderEventStore,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: CreateOrderCommand): Promise<Order> {
    const totalAmount = command.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const orderId = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const now = new Date();

    const order = new Order(
      orderId,
      command.userId,
      command.items.map((i) => new OrderItem(i.productId, i.quantity, i.price)),
      totalAmount,
      OrderStatus.PENDING,
      now,
      now,
    );

    // Save to event store
    await this.eventStore.append(orderId, 'OrderCreated', order);

    // Save to read model
    const saved = await this.orderRepository.save(order);

    // Publish event
    await this.eventBus.publish({
      eventId: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      eventType: EventType.ORDER_CREATED,
      timestamp: new Date(),
      source: 'order-service',
      payload: {
        orderId: saved.id,
        userId: saved.userId,
        items: saved.items.map((i) => ({
          productId: i.productId,
          quantity: i.quantity,
          price: i.price,
        })),
        totalAmount: saved.totalAmount,
      },
    });

    return saved;
  }
}

