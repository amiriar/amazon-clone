import { Module } from '@nestjs/common';
import { NotificationsController } from './infrastructure/controllers/notifications.controller';
import { NotificationService } from './application/services/notification.service';
import { EmailAdapter } from './infrastructure/adapters/email.adapter';
import { SmsAdapter } from './infrastructure/adapters/sms.adapter';
import { NotificationRepository } from './infrastructure/repositories/notification.repository';
import { NotificationEntity } from './infrastructure/entities/notification.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { KafkaConsumerModule } from './infrastructure/kafka/kafka-consumer.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([NotificationEntity]),
    KafkaConsumerModule,
  ],
  controllers: [NotificationsController],
  providers: [
    NotificationService,
    EmailAdapter,
    SmsAdapter,
    NotificationRepository,
  ],
})
export class NotificationsModule {}

