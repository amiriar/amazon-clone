import { Product } from '../entities/product.entity';
import { ProductId } from '../value-objects/product-id.value-object';

export interface IProductRepository {
  save(product: Product): Promise<Product>;
  findById(id: ProductId): Promise<Product | null>;
  findAll(): Promise<Product[]>;
  findByCategory(category: string): Promise<Product[]>;
  delete(id: ProductId): Promise<void>;
}

