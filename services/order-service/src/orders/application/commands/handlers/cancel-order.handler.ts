import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { CancelOrderCommand } from '../cancel-order.command';
import { OrderRepository } from '../../../infrastructure/repositories/order.repository';
import { OrderEventStore } from '../../../infrastructure/event-store/order-event-store';
import { EventBus } from '../../../infrastructure/event-bus/event-bus';
import { EventType } from '../../../../../shared/src/events/event.types';

@CommandHandler(CancelOrderCommand)
export class CancelOrderHandler implements ICommandHandler<CancelOrderCommand> {
  constructor(
    private readonly orderRepository: OrderRepository,
    private readonly eventStore: OrderEventStore,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: CancelOrderCommand): Promise<void> {
    const order = await this.orderRepository.findById(command.orderId);
    if (!order) {
      throw new Error('Order not found');
    }

    order.cancel();
    await this.eventStore.append(command.orderId, 'OrderCancelled', order);
    await this.orderRepository.save(order);

    await this.eventBus.publish({
      eventId: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      eventType: EventType.ORDER_CANCELLED,
      timestamp: new Date(),
      source: 'order-service',
      payload: {
        orderId: order.id,
        items: order.items.map((i) => ({
          productId: i.productId,
          quantity: i.quantity,
        })),
      },
    });
  }
}

