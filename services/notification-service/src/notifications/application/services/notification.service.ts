import { Injectable } from '@nestjs/common';
import { EmailAdapter } from '../../infrastructure/adapters/email.adapter';
import { SmsAdapter } from '../../infrastructure/adapters/sms.adapter';
import { NotificationRepository } from '../../infrastructure/repositories/notification.repository';

@Injectable()
export class NotificationService {
  constructor(
    private readonly emailAdapter: EmailAdapter,
    private readonly smsAdapter: SmsAdapter,
    private readonly notificationRepository: NotificationRepository,
  ) {}

  async sendEmail(to: string, subject: string, body: string) {
    try {
      await this.emailAdapter.send(to, subject, body);
      await this.notificationRepository.create({
        type: 'EMAIL',
        recipient: to,
        subject,
        body,
        status: 'SENT',
      });
    } catch (error) {
      await this.notificationRepository.create({
        type: 'EMAIL',
        recipient: to,
        subject,
        body,
        status: 'FAILED',
      });
      throw error;
    }
  }

  async sendSms(to: string, message: string) {
    try {
      await this.smsAdapter.send(to, message);
      await this.notificationRepository.create({
        type: 'SMS',
        recipient: to,
        subject: null,
        body: message,
        status: 'SENT',
      });
    } catch (error) {
      await this.notificationRepository.create({
        type: 'SMS',
        recipient: to,
        subject: null,
        body: message,
        status: 'FAILED',
      });
      throw error;
    }
  }
}

