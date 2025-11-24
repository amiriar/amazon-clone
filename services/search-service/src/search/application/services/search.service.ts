import { Injectable } from '@nestjs/common';
import { ElasticSearchAdapter } from '../../infrastructure/adapters/elasticsearch.adapter';

@Injectable()
export class SearchService {
  constructor(private readonly elasticSearch: ElasticSearchAdapter) {}

  async search(query: string, filters?: any, page: number = 1, limit: number = 20) {
    return this.elasticSearch.search(query, filters, page, limit);
  }

  async autocomplete(query: string) {
    return this.elasticSearch.autocomplete(query);
  }

  async indexProduct(product: any) {
    return this.elasticSearch.indexProduct(product);
  }

  async bulkIndex(products: any[]) {
    return this.elasticSearch.bulkIndex(products);
  }

  async deleteProduct(productId: string) {
    return this.elasticSearch.deleteProduct(productId);
  }
}

