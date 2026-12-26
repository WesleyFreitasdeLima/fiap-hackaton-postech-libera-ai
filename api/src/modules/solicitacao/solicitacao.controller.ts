import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Post,
  Put,
  Req,
  UseGuards,
} from '@nestjs/common';

import { SolicitacaoService } from './solicitacao.service';
import { SolicitacaoDto } from './dto/solicitacao.dto';
import { Solicitacao } from './entities/solicitacao.entity';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../users/enums/user-role.enum';

import type { Request, Response } from 'express';
import { SimulacaoDto, IResultadoSimulacao } from './dto/simulacao.dto';

import { DocumentoService } from '../documentos/documento.service';
import { StorageService } from '../../storage/storage.service';

interface AuthenticatedRequest extends Request {
  user: {
    id: string;
    email: string;
    role: UserRole;
  };
}

type UsuarioResumo = {
  id: string;
  name: string;
};

type SolicitacaoResponse = Omit<
  Solicitacao,
  'modalidade' | 'user' | 'comentarios' | 'documentos'
> & {
  modalidade: {
    id: string;
    descricao: string;
    taxa: number;
  } | null;

  user: UsuarioResumo | null;

  comentarios: {
    id: string;
    texto: string;
    user: UsuarioResumo;
  }[];

  documentos: {
    id: string;
    caminho: string;
    user: UsuarioResumo;
  }[];
};

@Controller('solicitacoes')
export class SolicitacaoController {
  constructor(
    private readonly solicitacaoService: SolicitacaoService,
    private readonly documentoService: DocumentoService,
    private readonly storageService: StorageService,
  ) {}

  @Get('list')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ANALISTA)
  async list() {
    const lista: Solicitacao[] = await this.solicitacaoService.list();

    return lista.map((item) => ({
      ...item,
      modalidade: item.modalidade
        ? {
            id: item.modalidade.id,
            descricao: item.modalidade.descricao,
            taxa: item.modalidade.taxa,
          }
        : null,
      user: item.user ? { id: item.user.id, name: item.user.name } : null,
      comentarios:
        item.comentarios?.map((comentario) => ({
          id: comentario.id,
          texto: comentario.texto,
          user: {
            id: comentario.user.id,
            name: comentario.user.name,
          },
        })) ?? [],
      documentos:
        item.documentos?.map((documento) => ({
          id: documento.id,
          caminho: documento.caminho.replace(
            documento.nomeArquivo,
            'visualizar',
          ),
          user: {
            id: documento.user.id,
            name: documento.user.name,
          },
        })) ?? [],
    }));
  }

  @Get('me')
  @UseGuards(JwtAuthGuard, RolesGuard)
  async listMe(@Req() req: AuthenticatedRequest) {
    const lista: Solicitacao[] = await this.solicitacaoService.listByUsuario(
      req.user.id,
    );

    return lista.map((item) => ({
      ...item,
      modalidade: item.modalidade
        ? {
            id: item.modalidade.id,
            descricao: item.modalidade.descricao,
            taxa: item.modalidade.taxa,
          }
        : null,
      user: item.user ? { id: item.user.id, name: item.user.name } : null,
      comentarios:
        item.comentarios?.map((comentario) => ({
          id: comentario.id,
          texto: comentario.texto,
          user: {
            id: comentario.user.id,
            name: comentario.user.name,
          },
        })) ?? [],
      documentos:
        item.documentos?.map((documento) => ({
          id: documento.id,
          caminho: `/solicitacoes/${item.id}/documentos/${documento.id}/visualizar`,
          user: {
            id: documento.user.id,
            name: documento.user.name,
          },
        })) ?? [],
    }));
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  async findById(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<SolicitacaoResponse> {
    const dado: Solicitacao = await this.solicitacaoService.findById(id);

    return {
      ...dado,
      modalidade: dado.modalidade
        ? {
            id: dado.modalidade.id,
            descricao: dado.modalidade.descricao,
            taxa: dado.modalidade.taxa,
          }
        : null,
      user: dado.user ? { id: dado.user.id, name: dado.user.name } : null,
      comentarios:
        dado.comentarios?.map((comentario) => ({
          id: comentario.id,
          texto: comentario.texto,
          user: {
            id: comentario.user.id,
            name: comentario.user.name,
          },
        })) ?? [],
      documentos:
        dado.documentos?.map((documento) => ({
          id: documento.id,
          caminho: `/solicitacoes/${dado.id}/documentos/${documento.id}/visualizar`,
          user: {
            id: documento.user.id,
            name: documento.user.name,
          },
        })) ?? [],
    };
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @HttpCode(HttpStatus.CREATED)
  async create(
    @Body() registerData: SolicitacaoDto,
    @Req() req: AuthenticatedRequest,
  ): Promise<SolicitacaoResponse> {
    const dado: Solicitacao = await this.solicitacaoService.create(
      registerData,
      req.user.id,
    );

    return {
      ...dado,
      modalidade: dado.modalidade
        ? {
            id: dado.modalidade.id,
            descricao: dado.modalidade.descricao,
            taxa: dado.modalidade.taxa,
          }
        : null,
      user: dado.user ? { id: dado.user.id, name: dado.user.name } : null,
    };
  }

  @Put(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ANALISTA)
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() registerData: Partial<SolicitacaoDto>,
  ): Promise<SolicitacaoResponse> {
    const dado: Solicitacao = await this.solicitacaoService.update(
      id,
      registerData,
    );

    return {
      ...dado,
      modalidade: dado.modalidade
        ? {
            id: dado.modalidade.id,
            descricao: dado.modalidade.descricao,
            taxa: dado.modalidade.taxa,
          }
        : null,
      user: dado.user ? { id: dado.user.id, name: dado.user.name } : null,
    };
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ANALISTA)
  @HttpCode(HttpStatus.NO_CONTENT)
  delete(@Param('id', ParseUUIDPipe) id: string): Promise<void> {
    return this.solicitacaoService.delete(id);
  }

  @Post('simular')
  simular(@Body() registerData: SimulacaoDto): Promise<IResultadoSimulacao> {
    return this.solicitacaoService.simularCredito(registerData);
  }
}
