import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { SanitizedLogger } from '../utils/logger';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  private readonly logger = new SanitizedLogger(LoggingInterceptor.name);

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    const { method, url, body, query, params } = request;
    const now = Date.now();

    return next.handle().pipe(
      tap({
        next: (data) => {
          const responseTime = Date.now() - now;
          this.logger.log(
            `${method} ${url} ${responseTime}ms`,
            `${context.getClass().name}.${context.getHandler().name}`,
          );
        },
        error: (error) => {
          const responseTime = Date.now() - now;
          this.logger.error(
            `${method} ${url} ${responseTime}ms - ${error.message}`,
            error.stack,
            `${context.getClass().name}.${context.getHandler().name}`,
          );
        },
      }),
    );
  }
}

