import { Controller, Get, ServiceUnavailableException } from '@nestjs/common';
import { DataSource } from 'typeorm';

@Controller()
export class HealthController {
  // NestJS automatically injects the active TypeORM DataSource
  constructor(private readonly dataSource: DataSource) {}

  @Get(['health'])
  async check() {
    try {
      await this.dataSource.query('SELECT 1');

      return {
        status: 'ok',
        service: 'app-api',
        database: 'up',
        timestamp: new Date().toISOString(),
      };
    } catch {
      throw new ServiceUnavailableException('Database is unavailable');
    }
  }
}
