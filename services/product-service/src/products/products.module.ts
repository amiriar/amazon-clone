import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { ProductsController } from './infrastructure/controllers/products.controller';
import { CreateProductHandler } from './application/commands/handlers/create-product.handler';
import { UpdateProductHandler } from './application/commands/handlers/update-product.handler';
import { DeleteProductHandler } from './application/commands/handlers/delete-product.handler';
import { GetProductHandler } from './application/queries/handlers/get-product.handler';
import { ListProductsHandler } from './application/queries/handlers/list-products.handler';
import { ProductRepository } from './infrastructure/repositories/product.repository';
import { ProductSchema } from './infrastructure/schemas/product.schema';
import { EventBusModule } from './infrastructure/event-bus/event-bus.module';
import { FileStorageModule } from './infrastructure/file-storage/file-storage.module';

const CommandHandlers = [
  CreateProductHandler,
  UpdateProductHandler,
  DeleteProductHandler,
];

const QueryHandlers = [
  GetProductHandler,
  ListProductsHandler,
];

@Module({
  imports: [
    CqrsModule,
    EventBusModule,
    FileStorageModule,
  ],
  controllers: [ProductsController],
  providers: [
    ProductRepository,
    ...CommandHandlers,
    ...QueryHandlers,
  ],
})
export class ProductsModule {}

