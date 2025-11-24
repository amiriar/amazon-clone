import { Injectable, OnModuleInit } from '@nestjs/common';
import { Client } from '@elastic/elasticsearch';

@Injectable()
export class ElasticSearchAdapter implements OnModuleInit {
  private client: Client;
  private readonly indexName = 'products';

  async onModuleInit() {
    this.client = new Client({
      node: process.env.ELASTICSEARCH_NODE || 'http://localhost:9200',
    });

    // Create index with mappings
    await this.createIndexIfNotExists();
  }

  private async createIndexIfNotExists() {
    const exists = await this.client.indices.exists({ index: this.indexName });
    if (!exists) {
      await this.client.indices.create({
        index: this.indexName,
        body: {
          mappings: {
            properties: {
              name: { type: 'text', analyzer: 'standard' },
              description: { type: 'text' },
              category: { type: 'keyword' },
              tags: { type: 'keyword' },
              price: { type: 'float' },
              name_suggest: {
                type: 'completion',
                analyzer: 'simple',
              },
            },
          },
        },
      });
    }
  }

  async search(query: string, filters?: any, page: number = 1, limit: number = 20) {
    const from = (page - 1) * limit;

    const body: any = {
      query: {
        bool: {
          must: [
            {
              multi_match: {
                query,
                fields: ['name^3', 'description', 'tags'],
                fuzziness: 'AUTO',
              },
            },
          ],
        },
      },
      from,
      size: limit,
    };

    if (filters?.category) {
      body.query.bool.filter = [{ term: { category: filters.category } }];
    }

    if (filters?.minPrice || filters?.maxPrice) {
      const range: any = {};
      if (filters.minPrice) range.gte = filters.minPrice;
      if (filters.maxPrice) range.lte = filters.maxPrice;
      body.query.bool.filter = body.query.bool.filter || [];
      body.query.bool.filter.push({ range: { price: range } });
    }

    const result = await this.client.search({
      index: this.indexName,
      body,
    });

    return {
      hits: result.hits.hits.map((hit: any) => hit._source),
      total: result.hits.total,
      page,
      limit,
    };
  }

  async autocomplete(query: string) {
    const result = await this.client.search({
      index: this.indexName,
      body: {
        suggest: {
          product_suggest: {
            prefix: query,
            completion: {
              field: 'name_suggest',
            },
          },
        },
      },
    });

    return result.suggest.product_suggest[0].options.map((opt: any) => opt._source);
  }

  async indexProduct(product: any) {
    await this.client.index({
      index: this.indexName,
      id: product.id,
      body: {
        ...product,
        name_suggest: {
          input: product.name.split(' '),
        },
      },
    });
  }

  async bulkIndex(products: any[]) {
    const body = products.flatMap((product) => [
      { index: { _index: this.indexName, _id: product.id } },
      {
        ...product,
        name_suggest: {
          input: product.name.split(' '),
        },
      },
    ]);

    await this.client.bulk({ body });
  }

  async deleteProduct(productId: string) {
    await this.client.delete({
      index: this.indexName,
      id: productId,
    });
  }
}

