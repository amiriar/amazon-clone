import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ProductDocument } from '../schemas/product.schema';
import { IProductRepository } from '../../domain/repositories/product.repository.interface';
import { Product } from '../../domain/entities/product.entity';
import { ProductId } from '../../domain/value-objects/product-id.value-object';
import { Money } from '../../domain/value-objects/money.value-object';

@Injectable()
export class ProductRepository implements IProductRepository {
  constructor(
    @InjectModel(ProductDocument.name)
    private readonly model: Model<ProductDocument>,
  ) {}

  async save(product: Product): Promise<Product> {
    const doc = await this.model.findOneAndUpdate(
      { _id: product.id.value },
      {
        _id: product.id.value,
        name: product.name,
        description: product.description,
        price: product.price.amount,
        currency: product.price.currency,
        category: product.category,
        tags: product.tags,
        images: product.images,
        stock: product.stock,
        sku: product.sku,
        updatedAt: new Date(),
      },
      { upsert: true, new: true },
    );
    return this.toDomain(doc);
  }

  async findById(id: ProductId): Promise<Product | null> {
    const doc = await this.model.findOne({ _id: id.value });
    return doc ? this.toDomain(doc) : null;
  }

  async findAll(): Promise<Product[]> {
    const docs = await this.model.find();
    return docs.map((d) => this.toDomain(d));
  }

  async findByCategory(category: string): Promise<Product[]> {
    const docs = await this.model.find({ category });
    return docs.map((d) => this.toDomain(d));
  }

  async delete(id: ProductId): Promise<void> {
    await this.model.deleteOne({ _id: id.value });
  }

  private toDomain(doc: ProductDocument): Product {
    return new Product(
      new ProductId(doc._id),
      doc.name,
      doc.description,
      new Money(doc.price, doc.currency),
      doc.category,
      doc.tags || [],
      doc.images || [],
      doc.stock,
      doc.sku,
      doc.createdAt,
      doc.updatedAt,
    );
  }
}

