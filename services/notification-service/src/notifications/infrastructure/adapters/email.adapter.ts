import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class EmailAdapter {
  private transporter: nodemailer.Transporter;

  constructor(private readonly configService: ConfigService) {
    this.transporter = nodemailer.createTransport({
      host: this.configService.get('SMTP_HOST') || 'smtp.gmail.com',
      port: parseInt(this.configService.get('SMTP_PORT') || '587', 10),
      secure: false,
      auth: {
        user: this.configService.get('SMTP_USER'),
        pass: this.configService.get('SMTP_PASS'),
      },
    });
  }

  async send(to: string, subject: string, body: string): Promise<void> {
    // Mock email sending in development
    if (!this.configService.get('SMTP_USER')) {
      console.log(`[MOCK EMAIL] To: ${to}, Subject: ${subject}, Body: ${body}`);
      return;
    }

    await this.transporter.sendMail({
      from: this.configService.get('SMTP_USER'),
      to,
      subject,
      html: body,
    });
  }
}

