import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AuthModule } from '../auth/auth.module';
import { Documento } from '../documentos/entities/documento.entity';
import { DocumentoService } from '../documentos/documento.service';
import { StorageModule } from '../../storage/storage.module';
import { DocumentoController } from './documento.controller';
import { Solicitacao } from '../solicitacao/entities/solicitacao.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Documento, Solicitacao]), AuthModule, StorageModule],
  controllers: [DocumentoController],
  providers: [DocumentoService],
  exports: [DocumentoService],
})
export class DocumentoModule {}
