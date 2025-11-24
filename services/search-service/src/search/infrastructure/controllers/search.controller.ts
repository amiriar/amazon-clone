import { Controller, Get, Post, Body, Query, Param } from '@nestjs/common';
import { SearchService } from '../../application/services/search.service';

@Controller('search')
export class SearchController {
  constructor(private readonly searchService: SearchService) {}

  @Get()
  async search(
    @Query('q') query: string,
    @Query('category') category?: string,
    @Query('minPrice') minPrice?: number,
    @Query('maxPrice') maxPrice?: number,
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 20,
  ) {
    return this.searchService.search(
      query,
      { category, minPrice, maxPrice },
      Number(page),
      Number(limit),
    );
  }

  @Get('autocomplete')
  async autocomplete(@Query('q') query: string) {
    return this.searchService.autocomplete(query);
  }

  @Post('index')
  async indexProduct(@Body() product: any) {
    return this.searchService.indexProduct(product);
  }

  @Post('bulk-index')
  async bulkIndex(@Body() products: any[]) {
    return this.searchService.bulkIndex(products);
  }
}

