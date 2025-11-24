import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { InventoryEntity } from '../entities/inventory.entity';
import { IInventoryRepository } from '../../domain/repositories/inventory.repository.interface';
import { Inventory } from '../../domain/entities/inventory.entity';

@Injectable()
export class InventoryRepository implements IInventoryRepository {
  constructor(
    @InjectRepository(InventoryEntity)
    private readonly repository: Repository<InventoryEntity>,
  ) {}

  async findByProductId(productId: string): Promise<Inventory | null> {
    const entity = await this.repository.findOne({ where: { productId } });
    return entity ? this.toDomain(entity) : null;
  }

  async save(inventory: Inventory): Promise<Inventory> {
    const entity = this.repository.create({
      id: inventory.id,
      productId: inventory.productId,
      availableQuantity: inventory.availableQuantity,
      reservedQuantity: inventory.reservedQuantity,
    });
    const saved = await this.repository.save(entity);
    return this.toDomain(saved);
  }

  async findAll(): Promise<Inventory[]> {
    const entities = await this.repository.find();
    return entities.map((e) => this.toDomain(e));
  }

  private toDomain(entity: InventoryEntity): Inventory {
    const inventory = new Inventory(
      entity.id,
      entity.productId,
      entity.availableQuantity,
      entity.reservedQuantity,
      entity.createdAt,
      entity.updatedAt,
    );
    return inventory;
  }
}

