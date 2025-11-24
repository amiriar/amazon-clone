import { QueryHandler, IQueryHandler } from '@nestjs/cqrs';
import { ListProductsQuery } from '../list-products.query';
import { IProductRepository } from '../../../domain/repositories/product.repository.interface';
import { Product } from '../../../domain/entities/product.entity';

@QueryHandler(ListProductsQuery)
export class ListProductsHandler implements IQueryHandler<ListProductsQuery> {
  constructor(private readonly productRepository: IProductRepository) {}

  async execute(query: ListProductsQuery): Promise<Product[]> {
    if (query.category) {
      return this.productRepository.findByCategory(query.category);
    }
    return this.productRepository.findAll();
  }
}

