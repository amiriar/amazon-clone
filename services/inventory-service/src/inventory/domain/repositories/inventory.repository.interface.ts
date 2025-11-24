import { Inventory } from '../entities/inventory.entity';

export interface IInventoryRepository {
  findByProductId(productId: string): Promise<Inventory | null>;
  save(inventory: Inventory): Promise<Inventory>;
  findAll(): Promise<Inventory[]>;
}

