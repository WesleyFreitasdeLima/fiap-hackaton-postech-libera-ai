import { Injectable, Logger, OnApplicationBootstrap } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Modalidade } from '../../modules/modalidade/entities/modalidade.entity';

interface SeedModalidade {
  descricao: string;
  taxa: number;
}

/**
 * Default test accounts for local development, Docker, and evaluation.
 * Public registration only creates CLIENTE users, so this seed guarantees that
 * an ANALISTA account is always available for the team to test protected routes.
 */
const DEFAULT_TEST_MODALIDADES: SeedModalidade[] = [
  {
    descricao: 'Empréstimo Pessoal',
    taxa: 13.75,
  },
  {
    descricao: 'Crédito consignado',
    taxa: 13.75,
  },
  {
    descricao: 'Financiamento de veículo',
    taxa: 13.75,
  },
  {
    descricao: 'Aumento de limite do cartão de crédito',
    taxa: 13.75,
  },
  {
    descricao: 'Capital de Giro',
    taxa: 13.75,
  },
  {
    descricao: 'Crédito com garantia de imóvel',
    taxa: 13.75,
  },
  {
    descricao: 'Antecipação de saque-aniversário do FGTS',
    taxa: 13.75,
  },
];

@Injectable()
export class DefaultModalidadesSeed implements OnApplicationBootstrap {
  private readonly logger = new Logger(DefaultModalidadesSeed.name);

  constructor(
    private readonly configService: ConfigService,
    @InjectRepository(Modalidade)
    private readonly modalidadesRepository: Repository<Modalidade>,
  ) {}

  // Runs automatically once the application starts and database migrations finish
  async onApplicationBootstrap(): Promise<void> {
    if (process.env.NODE_ENV === 'test') {
      return;
    }

    const defaultPassword = this.configService.get<string>(
      'SEED_DEFAULT_PASSWORD',
    );

    // Skip seeding if no default password is configured for the current environment
    if (!defaultPassword) {
      this.logger.warn(
        'SEED_DEFAULT_PASSWORD is not set; skipping default users seed',
      );
      return;
    }

    for (const seedModalidade of DEFAULT_TEST_MODALIDADES) {
      const modalidadeAlreadyExists = await this.modalidadesRepository.exists({
        where: [{ descricao: seedModalidade.descricao }],
      });

      if (modalidadeAlreadyExists) {
        continue;
      }

      await this.modalidadesRepository.save({
        descricao: seedModalidade.descricao,
        taxa: seedModalidade.taxa,
      });

      this.logger.log(`Seeded default ${seedModalidade.descricao})`);
    }
  }
}
