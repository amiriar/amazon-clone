import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrdersController } from './infrastructure/controllers/orders.controller';
import { CreateOrderHandler } from './application/commands/handlers/create-order.handler';
import { CancelOrderHandler } from './application/commands/handlers/cancel-order.handler';
import { GetOrderHandler } from './application/queries/handlers/get-order.handler';
import { OrderRepository } from './infrastructure/repositories/order.repository';
import { OrderEventStore } from './infrastructure/event-store/order-event-store';
import { OrderEntity } from './infrastructure/entities/order.entity';
import { OrderEventEntity } from './infrastructure/entities/order-event.entity';
import { EventBusModule } from './infrastructure/event-bus/event-bus.module';
import { KafkaConsumerModule } from './infrastructure/kafka/kafka-consumer.module';

const CommandHandlers = [CreateOrderHandler, CancelOrderHandler];
const QueryHandlers = [GetOrderHandler];

@Module({
  imports: [
    CqrsModule,
    TypeOrmModule.forFeature([OrderEntity, OrderEventEntity]),
    EventBusModule,
    KafkaConsumerModule,
  ],
  controllers: [OrdersController],
  providers: [
    OrderRepository,
    OrderEventStore,
    ...CommandHandlers,
    ...QueryHandlers,
  ],
})
export class OrdersModule {}

