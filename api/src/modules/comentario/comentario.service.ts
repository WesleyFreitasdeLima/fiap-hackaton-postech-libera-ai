import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Comentario } from './entities/comentario.entity';
import { ComentarioDto } from './dto/comentario.dto';

@Injectable()
export class ComentarioService {
  constructor(
    @InjectRepository(Comentario)
    private readonly comentarioRepository: Repository<Comentario>,
  ) {}

  async list(solicitacao: string) {
    return await this.comentarioRepository.find({
      where: {
        solicitacao: {
          id: solicitacao,
        },
      },
      relations: {
        user: true,
      },
      order: {
        createdAt: 'DESC',
      },
    });
  }

  async findById(id: string): Promise<Comentario> {
    const solicitacao = await this.comentarioRepository.findOne({
      where: { id },
      relations: {
        user: true,
      },
    });

    if (!solicitacao) {
      throw new NotFoundException('Comentário was not found');
    }

    return solicitacao;
  }

  async create(
    registerData: ComentarioDto,
    userId: string,
  ): Promise<Comentario> {
    const solicitacao = this.comentarioRepository.create({
      texto: registerData.texto,
      solicitacao: {
        id: registerData.solicitacao,
      },
      user: {
        id: userId,
      },
    });

    return this.comentarioRepository.save(solicitacao);
  }

  async update(
    id: string,
    registerData: Partial<ComentarioDto>,
  ): Promise<Comentario> {
    const solicitacao = await this.findById(id);

    solicitacao.texto = registerData.texto ?? solicitacao.texto;

    return this.comentarioRepository.save(solicitacao);
  }

  async delete(id: string): Promise<void> {
    const result = await this.comentarioRepository.delete(id);

    if (result.affected === 0) {
      throw new NotFoundException('Comentário  was not found');
    }
  }
}
