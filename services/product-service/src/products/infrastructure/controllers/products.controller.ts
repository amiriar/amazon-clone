import { Controller, Get, Post, Put, Delete, Body, Param, Query } from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';
import { CreateProductCommand } from '../../application/commands/create-product.command';
import { UpdateProductCommand } from '../../application/commands/update-product.command';
import { DeleteProductCommand } from '../../application/commands/delete-product.command';
import { GetProductQuery } from '../../application/queries/get-product.query';
import { ListProductsQuery } from '../../application/queries/list-products.query';

@Controller('products')
export class ProductsController {
  constructor(
    private readonly commandBus: CommandBus,
    private readonly queryBus: QueryBus,
  ) {}

  @Post()
  async create(@Body() dto: any) {
    const command = new CreateProductCommand(
      dto.name,
      dto.description,
      dto.price,
      dto.category,
      dto.tags || [],
      dto.stock,
      dto.sku,
      dto.images || [],
    );
    return this.commandBus.execute(command);
  }

  @Get()
  async list(@Query('category') category?: string) {
    const query = new ListProductsQuery(category);
    return this.queryBus.execute(query);
  }

  @Get(':id')
  async get(@Param('id') id: string) {
    const query = new GetProductQuery(id);
    return this.queryBus.execute(query);
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() dto: any) {
    const command = new UpdateProductCommand(
      id,
      dto.name,
      dto.description,
      dto.price,
      dto.category,
      dto.tags,
      dto.stock,
      dto.images,
    );
    return this.commandBus.execute(command);
  }

  @Delete(':id')
  async delete(@Param('id') id: string) {
    const command = new DeleteProductCommand(id);
    await this.commandBus.execute(command);
    return { message: 'Product deleted' };
  }
}

