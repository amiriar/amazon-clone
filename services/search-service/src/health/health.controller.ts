import { Controller, Get } from '@nestjs/common';
import { HealthCheckService, HealthCheck } from '@nestjs/terminus';
import { ElasticSearchAdapter } from '../search/infrastructure/adapters/elasticsearch.adapter';

@Controller('health')
export class HealthController {
  constructor(
    private health: HealthCheckService,
    private elasticsearch: ElasticSearchAdapter,
  ) {}

  @Get()
  @HealthCheck()
  async check() {
    return this.health.check([
      async () => {
        try {
          await (this.elasticsearch as any).client.ping();
          return { elasticsearch: { status: 'up' } };
        } catch {
          return { elasticsearch: { status: 'down' } };
        }
      },
    ]);
  }
}

