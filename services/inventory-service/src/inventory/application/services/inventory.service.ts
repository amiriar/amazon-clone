import { Injectable, BadRequestException } from '@nestjs/common';
import { IInventoryRepository } from '../../domain/repositories/inventory.repository.interface';
import { Inventory } from '../../domain/entities/inventory.entity';
import { EventBus } from '../../infrastructure/event-bus/event-bus';
import { EventType } from '../../../../../shared/src/events/event.types';

@Injectable()
export class InventoryService {
  constructor(
    private readonly inventoryRepository: IInventoryRepository,
    private readonly eventBus: EventBus,
  ) {}

  async reserve(productId: string, quantity: number, orderId: string): Promise<Inventory> {
    const inventory = await this.inventoryRepository.findByProductId(productId);
    if (!inventory) {
      throw new BadRequestException('Product not found in inventory');
    }

    if (inventory.availableQuantity < quantity) {
      throw new BadRequestException('Insufficient stock');
    }

    inventory.reserve(quantity);
    const updated = await this.inventoryRepository.save(inventory);

    await this.eventBus.publish({
      eventId: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      eventType: EventType.INVENTORY_RESERVED,
      timestamp: new Date(),
      source: 'inventory-service',
      payload: { productId, quantity, orderId },
    });

    return updated;
  }

  async release(productId: string, quantity: number, orderId: string, reason: string): Promise<void> {
    const inventory = await this.inventoryRepository.findByProductId(productId);
    if (!inventory) return;

    inventory.release(quantity);
    await this.inventoryRepository.save(inventory);

    await this.eventBus.publish({
      eventId: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      eventType: EventType.INVENTORY_RELEASED,
      timestamp: new Date(),
      source: 'inventory-service',
      payload: { productId, quantity, orderId, reason },
    });
  }

  async findAll(): Promise<Inventory[]> {
    return this.inventoryRepository.findAll();
  }

  async updateStock(productId: string, quantity: number): Promise<Inventory> {
    const inventory = await this.inventoryRepository.findByProductId(productId);
    if (!inventory) {
      const newInventory = new Inventory(productId, quantity, 0);
      return this.inventoryRepository.save(newInventory);
    }

    inventory.updateAvailableQuantity(quantity);
    return this.inventoryRepository.save(inventory);
  }
}

