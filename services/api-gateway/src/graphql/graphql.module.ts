import { Module } from '@nestjs/common';
import { GraphqlResolver } from './graphql.resolver';
import { ProxyService } from '../rest/proxy.service';
import { HttpModule } from '@nestjs/axios';

@Module({
  imports: [HttpModule],
  providers: [GraphqlResolver, ProxyService],
})
export class GraphqlModule {}

