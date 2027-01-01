import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { SolicitacaoDto } from './dto/solicitacao.dto';
import { Solicitacao } from './entities/solicitacao.entity';
import { Modalidade } from '../modalidade/entities/modalidade.entity';
import { IResultadoSimulacao, SimulacaoDto } from './dto/simulacao.dto';

@Injectable()
export class SolicitacaoService {
  constructor(
    @InjectRepository(Solicitacao)
    private readonly solicitacaoRepository: Repository<Solicitacao>,

    @InjectRepository(Modalidade)
    private readonly modalidadeRepository: Repository<Modalidade>,
  ) {}

  async list() {
    return await this.solicitacaoRepository.find({
      relations: {
        modalidade: true,
        user: true,
        comentarios: {
          user: true,
        },
        documentos: {
          user: true,
        },
      },
      order: {
        createdAt: 'DESC',
      },
    });
  }

  async listByUsuario(user: string) {
    return await this.solicitacaoRepository.find({
      where: {
        user: {
          id: user,
        },
      },
      relations: {
        modalidade: true,
        user: true,
        comentarios: {
          user: true,
        },
        documentos: {
          user: true,
        },
      },
      order: {
        createdAt: 'DESC',
      },
    });
  }

  async findById(id: string): Promise<Solicitacao> {
    const solicitacao = await this.solicitacaoRepository.findOne({
      where: { id },
      relations: {
        modalidade: true,
        user: true,
        comentarios: {
          user: true,
        },
        documentos: {
          user: true,
        },
      },
    });

    if (!solicitacao) {
      throw new NotFoundException('Solicitação was not found');
    }

    return solicitacao;
  }

  async create(
    registerData: SolicitacaoDto,
    userId: string,
  ): Promise<Solicitacao> {
    const modalidade = await this.findModalidade(registerData.modalidade);

    const solicitacao = this.solicitacaoRepository.create({
      valor: registerData.valor,
      prazo: registerData.prazo,
      finalidade: registerData.finalidade.trim(),
      renda: registerData.renda,
      modalidade: {
        id: modalidade.id,
        descricao: modalidade.descricao,
        taxa: modalidade.taxa,
      },
      user: {
        id: userId,
      },
    });

    return this.solicitacaoRepository.save(solicitacao);
  }

  async update(
    id: string,
    registerData: Partial<SolicitacaoDto>,
  ): Promise<Solicitacao> {
    const solicitacao = await this.findById(id);

    solicitacao.valor = registerData.valor ?? solicitacao.valor;
    solicitacao.prazo = registerData.prazo ?? solicitacao.prazo;
    solicitacao.finalidade =
      registerData.finalidade?.trim() ?? solicitacao.finalidade;
    solicitacao.renda = registerData.renda ?? solicitacao.renda;

    if (registerData.modalidade) {
      const modalidade = await this.findModalidade(registerData.modalidade);
      solicitacao.modalidade = modalidade;
    }

    return this.solicitacaoRepository.save(solicitacao);
  }

  async delete(id: string): Promise<void> {
    const result = await this.solicitacaoRepository.delete(id);

    if (result.affected === 0) {
      throw new NotFoundException('Solicitação  was not found');
    }
  }

  async simularCredito(
    registerData: SimulacaoDto,
  ): Promise<IResultadoSimulacao> {
    const { valor, prazo, renda, modalidade } = registerData;

    const modalidadeSimulacao = await this.findModalidade(modalidade);

    const LIMITE_COMPROMETIMENTO = 0.3;

    // Converte a taxa percentual para decimal.
    // Exemplo: 2% = 0.02
    const i = modalidadeSimulacao.taxa / 100;

    const PV = valor;
    const n = prazo;

    // Cálculo da parcela pela Tabela Price.
    const parcela = i === 0 ? PV / n : (PV * i) / (1 - Math.pow(1 + i, -n));

    const valorParcela = this.roundCurrency(parcela);

    const totalPagar = this.roundCurrency(valorParcela * n);

    const totalJuros = this.roundCurrency(totalPagar - PV);

    // Comprometimento da renda.
    const percentualComprometimento = (valorParcela / renda) * 100;

    const valorLimiteParcela = this.roundCurrency(
      renda * LIMITE_COMPROMETIMENTO,
    );

    const comprometeRenda = valorParcela > valorLimiteParcela;

    return {
      valorSolicitado: this.roundCurrency(PV),
      taxaJurosMensal: modalidadeSimulacao.taxa,
      prazo: n,
      valorParcela,
      totalPagar,
      totalJuros,
      rendaMensal: this.roundCurrency(renda),
      percentualComprometimento: Number(percentualComprometimento.toFixed(2)),
      limiteComprometimento: LIMITE_COMPROMETIMENTO * 100,
      valorLimiteParcela,
      comprometeRenda,
      situacao: comprometeRenda ? 'ANALISE' : 'APROVAVEL',
    };
  }

  private async findModalidade(id: string): Promise<Modalidade> {
    const modalidade = await this.modalidadeRepository.findOneBy({ id });

    if (!modalidade) {
      throw new NotFoundException('Modalidade  was not found');
    }

    return modalidade;
  }

  private roundCurrency(value: number): number {
    return Math.round((value + Number.EPSILON) * 100) / 100;
  }
}
