import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { InventoryService } from '../../application/services/inventory.service';

@Controller('inventory')
export class InventoryController {
  constructor(private readonly inventoryService: InventoryService) {}

  @Get()
  async findAll() {
    return this.inventoryService.findAll();
  }

  @Post('reserve')
  async reserve(@Body() dto: { productId: string; quantity: number; orderId: string }) {
    return this.inventoryService.reserve(dto.productId, dto.quantity, dto.orderId);
  }

  @Post('release')
  async release(@Body() dto: { productId: string; quantity: number; orderId: string; reason: string }) {
    return this.inventoryService.release(dto.productId, dto.quantity, dto.orderId, dto.reason);
  }

  @Post(':productId/update')
  async updateStock(@Param('productId') productId: string, @Body() dto: { quantity: number }) {
    return this.inventoryService.updateStock(productId, dto.quantity);
  }
}

