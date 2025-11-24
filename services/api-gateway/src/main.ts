import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import { initializeTracing } from '../../shared/src/utils/observability';

async function bootstrap() {
  // Initialize OpenTelemetry tracing
  const sdk = initializeTracing(
    'api-gateway',
    process.env.OTEL_EXPORTER_OTLP_ENDPOINT,
  );
  sdk.start();

  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  app.enableCors();

  const restPort = process.env.PORT || 3001;
  await app.listen(restPort);
  console.log(`🚀 API Gateway REST API is running on: http://localhost:${restPort}`);

  // GraphQL server starts automatically via Apollo
}

bootstrap();

