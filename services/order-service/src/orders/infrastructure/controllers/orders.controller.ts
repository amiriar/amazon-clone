import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { CreateOrderCommand } from '../../application/commands/create-order.command';
import { CancelOrderCommand } from '../../application/commands/cancel-order.command';
import { GetOrderQuery } from '../../application/queries/get-order.query';

@Controller('orders')
export class OrdersController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Post()
  async create(@Body() dto: { userId: string; items: Array<{ productId: string; quantity: number; price: number }> }) {
    const command = new CreateOrderCommand(dto.userId, dto.items);
    return this.commandBus.execute(command);
  }

  @Get(':id')
  async get(@Param('id') id: string) {
    const query = new GetOrderQuery(id);
    return this.queryBus.execute(query);
  }

  @Post(':id/cancel')
  async cancel(@Param('id') id: string) {
    const command = new CancelOrderCommand(id);
    await this.commandBus.execute(command);
    return { message: 'Order cancelled' };
  }
}

