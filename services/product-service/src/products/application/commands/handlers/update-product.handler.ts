import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { UpdateProductCommand } from '../update-product.command';
import { IProductRepository } from '../../../domain/repositories/product.repository.interface';
import { ProductId } from '../../../domain/value-objects/product-id.value-object';
import { Money } from '../../../domain/value-objects/money.value-object';

@CommandHandler(UpdateProductCommand)
export class UpdateProductHandler implements ICommandHandler<UpdateProductCommand> {
  constructor(private readonly productRepository: IProductRepository) {}

  async execute(command: UpdateProductCommand): Promise<Product> {
    const productId = new ProductId(command.id);
    const product = await this.productRepository.findById(productId);
    
    if (!product) {
      throw new Error('Product not found');
    }

    let updated = product;
    if (command.price !== undefined) {
      updated = updated.updatePrice(new Money(command.price));
    }
    if (command.stock !== undefined) {
      updated = updated.updateStock(command.stock);
    }

    return this.productRepository.save(updated);
  }
}

