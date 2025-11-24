import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { RestController } from './rest.controller';
import { ProxyService } from './proxy.service';

@Module({
  imports: [HttpModule],
  controllers: [RestController],
  providers: [ProxyService],
})
export class RestModule {}

