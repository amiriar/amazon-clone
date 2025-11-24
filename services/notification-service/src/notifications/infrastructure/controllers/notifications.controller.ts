import { Controller, Post, Body } from '@nestjs/common';
import { NotificationService } from '../../application/services/notification.service';

@Controller('notifications')
export class NotificationsController {
  constructor(private readonly notificationService: NotificationService) {}

  @Post('email')
  async sendEmail(@Body() dto: { to: string; subject: string; body: string }) {
    return this.notificationService.sendEmail(dto.to, dto.subject, dto.body);
  }

  @Post('sms')
  async sendSms(@Body() dto: { to: string; message: string }) {
    return this.notificationService.sendSms(dto.to, dto.message);
  }
}

