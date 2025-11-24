import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InventoryController } from './infrastructure/controllers/inventory.controller';
import { InventoryService } from './application/services/inventory.service';
import { InventoryRepository } from './infrastructure/repositories/inventory.repository';
import { InventoryEntity } from './infrastructure/entities/inventory.entity';
import { EventBusModule } from './infrastructure/event-bus/event-bus.module';
import { KafkaConsumerModule } from './infrastructure/kafka/kafka-consumer.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([InventoryEntity]),
    EventBusModule,
    KafkaConsumerModule,
  ],
  controllers: [InventoryController],
  providers: [InventoryService, InventoryRepository],
})
export class InventoryModule {}

