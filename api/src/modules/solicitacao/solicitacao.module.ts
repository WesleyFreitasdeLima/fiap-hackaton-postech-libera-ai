import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Solicitacao } from './entities/solicitacao.entity';

import { SolicitacaoController } from './solicitacao.controller';
import { SolicitacaoService } from './solicitacao.service';

import { AuthModule } from '../auth/auth.module';
import { Modalidade } from '../modalidade/entities/modalidade.entity';
import { User } from '../users/entities/user.entity';
import { StorageModule } from '../../storage/storage.module';
import { DocumentoModule } from '../documentos/documento.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Solicitacao, Modalidade, User]),
    AuthModule,
    StorageModule,
    DocumentoModule
  ],
  controllers: [SolicitacaoController],
  providers: [SolicitacaoService],
  exports: [SolicitacaoService],
})
export class SolicitacaoModule {}
