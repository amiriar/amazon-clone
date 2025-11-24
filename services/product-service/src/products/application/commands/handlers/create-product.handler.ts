import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { CreateProductCommand } from '../create-product.command';
import { IProductRepository } from '../../../domain/repositories/product.repository.interface';
import { Product } from '../../../domain/entities/product.entity';
import { ProductId } from '../../../domain/value-objects/product-id.value-object';
import { Money } from '../../../domain/value-objects/money.value-object';
import { EventType } from '../../../../../shared/src/events/event.types';
import { EventBus } from '../../../infrastructure/event-bus/event-bus';

@CommandHandler(CreateProductCommand)
export class CreateProductHandler implements ICommandHandler<CreateProductCommand> {
  constructor(
    private readonly productRepository: IProductRepository,
    private readonly eventBus: EventBus,
  ) {}

  async execute(command: CreateProductCommand): Promise<Product> {
    const productId = new ProductId(`${Date.now()}-${Math.random().toString(36).substr(2, 9)}`);
    const price = new Money(command.price);
    const now = new Date();

    const product = new Product(
      productId,
      command.name,
      command.description,
      price,
      command.category,
      command.tags || [],
      command.images || [],
      command.stock,
      command.sku,
      now,
      now,
    );

    const saved = await this.productRepository.save(product);

    // Publish event
    await this.eventBus.publish({
      eventId: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      eventType: EventType.PRODUCT_CREATED,
      timestamp: new Date(),
      source: 'product-service',
      payload: {
        productId: saved.id.value,
        name: saved.name,
        category: saved.category,
        price: saved.price.amount,
      },
    });

    return saved;
  }
}

