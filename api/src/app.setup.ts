import { INestApplication, ValidationPipe } from '@nestjs/common';
import { GlobalHttpExceptionFilter } from './common/filters/http-exception.filter';

export function setupApp(app: INestApplication): void {
  // Apply standard HTTP security headers
  app.useSecurityHeaders({
    contentSecurityPolicy: false,
  });

  // Enable Cross-Origin Resource Sharing for the frontend.
  app.enableCors({
    origin: process.env.API_CORS_ORIGIN || '*',
    credentials: true,
  });

  // Standardize all HTTP and unhandled error responses across the API.
  app.useGlobalFilters(new GlobalHttpExceptionFilter());

  // Habilita a emissão de erros para a validação dos dados de DTO
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
}
