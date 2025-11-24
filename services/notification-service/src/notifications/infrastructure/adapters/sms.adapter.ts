import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class SmsAdapter {
  constructor(private readonly configService: ConfigService) {}

  async send(to: string, message: string): Promise<void> {
    // Mock SMS sending
    const accountSid = this.configService.get('TWILIO_ACCOUNT_SID');
    if (!accountSid) {
      console.log(`[MOCK SMS] To: ${to}, Message: ${message}`);
      return;
    }

    // In production, use Twilio SDK here
    // const client = require('twilio')(accountSid, this.configService.get('TWILIO_AUTH_TOKEN'));
    // await client.messages.create({ body: message, to, from: this.configService.get('TWILIO_PHONE_NUMBER') });
  }
}

