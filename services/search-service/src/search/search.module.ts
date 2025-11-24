import { Module } from '@nestjs/common';
import { SearchController } from './infrastructure/controllers/search.controller';
import { SearchService } from './application/services/search.service';
import { ElasticSearchAdapter } from './infrastructure/adapters/elasticsearch.adapter';
import { KafkaConsumerModule } from './infrastructure/kafka/kafka-consumer.module';

@Module({
  imports: [KafkaConsumerModule],
  controllers: [SearchController],
  providers: [SearchService, ElasticSearchAdapter],
})
export class SearchModule {}

