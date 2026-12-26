import { Injectable, NotFoundException } from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { User } from '../users/entities/user.entity';
import { Documento } from './entities/documento.entity';
import { Solicitacao } from '../solicitacao/entities/solicitacao.entity';
import { StorageService } from '../../storage/storage.service';

@Injectable()
export class DocumentoService {
  constructor(
    @InjectRepository(Documento)
    private readonly documentoRepository: Repository<Documento>,

    @InjectRepository(Solicitacao)
    private readonly solicitacaoRepository: Repository<Solicitacao>,

    private readonly storageService: StorageService,
  ) {}

  async findById(id: string): Promise<Documento> {
    const documento = await this.documentoRepository.findOne({
      where: { id },
      relations: {
        user: true,
      },
    });

    if (!documento) {
      throw new NotFoundException('Documento was not found');
    }

    return documento;
  }

  async create(
    solicitacaoId: string,
    userId: string,
    file: Express.Multer.File,
  ): Promise<Documento> {
    const solicitacao = await this.solicitacaoRepository.findOneBy({
      id: solicitacaoId,
    });

    if (!solicitacao) {
      throw new NotFoundException('Solicitação não encontrada');
    }

    const arquivo = await this.storageService.save(
      file,
      `documentos/solicitacoes/${solicitacaoId}`,
    );

    try {
      const documento = this.documentoRepository.create({
        nomeOriginal: file.originalname,
        nomeArquivo: arquivo.nomeArquivo,
        caminho: arquivo.caminho,
        mimeType: file.mimetype,
        tamanho: String(file.size),
        solicitacao,
        user: { id: userId } as User,
      });

      return await this.documentoRepository.save(documento);
    } catch (error) {
      await this.storageService.delete(arquivo.caminho);
      throw error;
    }
  }

  async delete(id: string): Promise<void> {
    const documento = await this.findById(id);
    const path = documento.caminho;
    const result = await this.documentoRepository.delete(id);

    if (result.affected === 0) {
      throw new NotFoundException('Documento  was not found');
    }

    // Remove o arquivo físico
    await this.storageService.delete(path);
  }

  async list(solicitacaoId: string): Promise<Documento[]> {
    return this.documentoRepository.find({
      where: {
        solicitacao: { id: solicitacaoId },
      },
      relations: {
        user: true,
      },
      order: {
        createdAt: 'DESC',
      },
    });
  }
}
