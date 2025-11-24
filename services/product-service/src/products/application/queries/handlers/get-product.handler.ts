import { QueryHandler, IQueryHandler } from '@nestjs/cqrs';
import { GetProductQuery } from '../get-product.query';
import { IProductRepository } from '../../../domain/repositories/product.repository.interface';
import { ProductId } from '../../../domain/value-objects/product-id.value-object';
import { Product } from '../../../domain/entities/product.entity';

@QueryHandler(GetProductQuery)
export class GetProductHandler implements IQueryHandler<GetProductQuery> {
  constructor(private readonly productRepository: IProductRepository) {}

  async execute(query: GetProductQuery): Promise<Product | null> {
    const productId = new ProductId(query.id);
    return this.productRepository.findById(productId);
  }
}

