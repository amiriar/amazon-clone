import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AnalyticsController } from './infrastructure/controllers/analytics.controller';
import { AnalyticsService } from './application/services/analytics.service';
import { EventRepository } from './infrastructure/repositories/event.repository';
import { AnalyticsEventEntity } from './infrastructure/entities/analytics-event.entity';
import { KafkaConsumerModule } from './infrastructure/kafka/kafka-consumer.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([AnalyticsEventEntity]),
    KafkaConsumerModule,
  ],
  controllers: [AnalyticsController],
  providers: [AnalyticsService, EventRepository],
})
export class AnalyticsModule {}

