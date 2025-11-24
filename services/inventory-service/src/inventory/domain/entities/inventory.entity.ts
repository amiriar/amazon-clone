export class Inventory {
  constructor(
    public readonly id: string = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    public readonly productId: string,
    public availableQuantity: number,
    public reservedQuantity: number,
    public readonly createdAt: Date = new Date(),
    public readonly updatedAt: Date = new Date(),
  ) {}

  reserve(quantity: number): void {
    if (this.availableQuantity < quantity) {
      throw new Error('Insufficient stock');
    }
    this.availableQuantity -= quantity;
    this.reservedQuantity += quantity;
  }

  release(quantity: number): void {
    this.reservedQuantity -= quantity;
    this.availableQuantity += quantity;
  }

  updateAvailableQuantity(quantity: number): void {
    this.availableQuantity = quantity;
  }
}

