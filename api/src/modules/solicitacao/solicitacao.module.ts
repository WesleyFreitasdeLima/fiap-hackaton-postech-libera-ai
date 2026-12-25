import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Solicitacao } from './entities/solicitacao.entity';

import { SolicitacaoController } from './solicitacao.controller';
import { SolicitacaoService } from './solicitacao.service';

import { AuthModule } from '../auth/auth.module';
import { Modalidade } from '../modalidade/entities/modalidade.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Solicitacao, Modalidade]), AuthModule],
  controllers: [SolicitacaoController],
  providers: [SolicitacaoService],
  exports: [SolicitacaoService],
})
export class SolicitacaoModule {}
