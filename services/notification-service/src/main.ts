import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import { initializeTracing } from '../../../shared/src/utils/observability';

async function bootstrap() {
  const sdk = initializeTracing('notification-service', process.env.OTEL_EXPORTER_OTLP_ENDPOINT);
  sdk.start();

  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
  app.enableCors();

  const port = process.env.PORT || 3010;
  await app.listen(port);
  console.log(`📧 Notification Service is running on: http://localhost:${port}`);
}

bootstrap();

