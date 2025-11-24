export class UpdateProductCommand {
  constructor(
    public readonly id: string,
    public readonly name?: string,
    public readonly description?: string,
    public readonly price?: number,
    public readonly category?: string,
    public readonly tags?: string[],
    public readonly stock?: number,
    public readonly images?: string[],
  ) {}
}

