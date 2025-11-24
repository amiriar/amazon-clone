export class ListProductsQuery {
  constructor(
    public readonly category?: string,
    public readonly page?: number,
    public readonly limit?: number,
  ) {}
}

