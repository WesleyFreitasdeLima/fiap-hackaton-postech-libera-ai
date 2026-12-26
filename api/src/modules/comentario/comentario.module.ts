import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AuthModule } from '../auth/auth.module';
import { Comentario } from './entities/comentario.entity';
import { Solicitacao } from '../solicitacao/entities/solicitacao.entity';
import { ComentarioController } from './comentario.controller';
import { ComentarioService } from './comentario.service';

@Module({
  imports: [TypeOrmModule.forFeature([Comentario, Solicitacao]), AuthModule],
  controllers: [ComentarioController],
  providers: [ComentarioService],
  exports: [ComentarioService],
})
export class ComentarioModule {}
