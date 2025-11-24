export class CreateProductCommand {
  constructor(
    public readonly name: string,
    public readonly description: string,
    public readonly price: number,
    public readonly category: string,
    public readonly tags: string[],
    public readonly stock: number,
    public readonly sku: string,
    public readonly images?: string[],
  ) {}
}

