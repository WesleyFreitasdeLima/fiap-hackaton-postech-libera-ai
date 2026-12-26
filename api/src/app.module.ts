import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { dataSourceOptions } from './config/typeorm.config';
import { AuthModule } from './modules/auth/auth.module';
import { HealthModule } from './modules/health/health.module';
import { ModalidadeModule } from './modules/modalidade/modalidade.module';
import { SolicitacaoModule } from './modules/solicitacao/solicitacao.module';
import { ComentarioModule } from './modules/comentario/comentario.module';
import { DocumentoModule } from './modules/documentos/documento.module';

@Module({
  imports: [
    // Load environment variables globally from .env
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    // Initialize PostgreSQL connection and apply pending migrations on startup
    TypeOrmModule.forRoot({
      ...dataSourceOptions,
      autoLoadEntities: true,
      migrationsRun: true,
    }),
    HealthModule,
    AuthModule,
    ModalidadeModule,
    SolicitacaoModule,
    ComentarioModule,
    DocumentoModule
  ],
})
export class AppModule {}
