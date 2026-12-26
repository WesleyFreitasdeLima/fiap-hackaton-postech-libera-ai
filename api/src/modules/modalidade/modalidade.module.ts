import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Modalidade } from './entities/modalidade.entity';
import { ModalidadeController } from './modalidade.controller';
import { ModalidadeService } from './modalidade.service';

import { AuthModule } from '../auth/auth.module';
import { DefaultModalidadesSeed } from '../../database/seeds/default-modalidade.seed';


@Module({
  imports: [TypeOrmModule.forFeature([Modalidade]), AuthModule],

  controllers: [ModalidadeController],

  providers: [ModalidadeService, DefaultModalidadesSeed],
})
export class ModalidadeModule {}
