import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersController } from './infrastructure/controllers/users.controller';
import { UsersService } from './application/services/users.service';
import { UserRepository } from './infrastructure/repositories/user.repository';
import { UserEntity } from './infrastructure/entities/user.entity';
import { EventBusModule } from './infrastructure/event-bus/event-bus.module';

@Module({
  imports: [TypeOrmModule.forFeature([UserEntity]), EventBusModule],
  controllers: [UsersController],
  providers: [UsersService, UserRepository],
  exports: [UsersService],
})
export class UsersModule {}

