import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { ProxyService } from '../rest/proxy.service';

@Resolver()
export class GraphqlResolver {
  constructor(private readonly proxyService: ProxyService) {}

  @Query(() => String)
  async hello() {
    return 'Hello from Amazon Clone API Gateway!';
  }

  // Product queries
  @Query(() => String)
  async products(@Args('query') query: string) {
    return this.proxyService.proxyRequest('search', `/search?q=${query}`, 'GET');
  }

  // Order queries
  @Query(() => String)
  async orders() {
    return this.proxyService.proxyRequest('orders', '/orders', 'GET');
  }
}

