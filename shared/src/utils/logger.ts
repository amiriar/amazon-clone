import { Logger } from '@nestjs/common';

export class SanitizedLogger extends Logger {
  private sensitiveFields = ['password', 'token', 'secret', 'authorization', 'creditCard', 'cvv'];

  log(message: string, context?: string) {
    const sanitized = this.sanitize(message);
    super.log(sanitized, context);
  }

  error(message: string, trace?: string, context?: string) {
    const sanitized = this.sanitize(message);
    super.error(sanitized, trace, context);
  }

  warn(message: string, context?: string) {
    const sanitized = this.sanitize(message);
    super.warn(sanitized, context);
  }

  private sanitize(message: string): string {
    try {
      const obj = JSON.parse(message);
      return JSON.stringify(this.sanitizeObject(obj));
    } catch {
      return message;
    }
  }

  private sanitizeObject(obj: any): any {
    if (typeof obj !== 'object' || obj === null) {
      return obj;
    }

    if (Array.isArray(obj)) {
      return obj.map((item) => this.sanitizeObject(item));
    }

    const sanitized: any = {};
    for (const [key, value] of Object.entries(obj)) {
      const lowerKey = key.toLowerCase();
      if (this.sensitiveFields.some((field) => lowerKey.includes(field))) {
        sanitized[key] = '***REDACTED***';
      } else if (typeof value === 'object' && value !== null) {
        sanitized[key] = this.sanitizeObject(value);
      } else {
        sanitized[key] = value;
      }
    }

    return sanitized;
  }
}

