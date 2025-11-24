import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { DeleteProductCommand } from '../delete-product.command';
import { IProductRepository } from '../../../domain/repositories/product.repository.interface';
import { ProductId } from '../../../domain/value-objects/product-id.value-object';

@CommandHandler(DeleteProductCommand)
export class DeleteProductHandler implements ICommandHandler<DeleteProductCommand> {
  constructor(private readonly productRepository: IProductRepository) {}

  async execute(command: DeleteProductCommand): Promise<void> {
    const productId = new ProductId(command.id);
    await this.productRepository.delete(productId);
  }
}

