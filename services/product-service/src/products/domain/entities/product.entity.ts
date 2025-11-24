import { Money } from '../value-objects/money.value-object';
import { ProductId } from '../value-objects/product-id.value-object';

export class Product {
  constructor(
    public readonly id: ProductId,
    public readonly name: string,
    public readonly description: string,
    public readonly price: Money,
    public readonly category: string,
    public readonly tags: string[],
    public readonly images: string[],
    public readonly stock: number,
    public readonly sku: string,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
  ) {}

  updatePrice(newPrice: Money): Product {
    return new Product(
      this.id,
      this.name,
      this.description,
      newPrice,
      this.category,
      this.tags,
      this.images,
      this.stock,
      this.sku,
      this.createdAt,
      new Date(),
    );
  }

  updateStock(newStock: number): Product {
    return new Product(
      this.id,
      this.name,
      this.description,
      this.price,
      this.category,
      this.tags,
      this.images,
      newStock,
      this.sku,
      this.createdAt,
      new Date(),
    );
  }
}

