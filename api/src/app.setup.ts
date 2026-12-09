import { INestApplication, ValidationPipe } from '@nestjs/common';
import { GlobalHttpExceptionFilter } from './common/filters/http-exception.filter';

export function setupApp(app: INestApplication): void {
  app.useGlobalFilters(new GlobalHttpExceptionFilter());
}
