import { Injectable, Logger, OnApplicationBootstrap } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { Repository } from 'typeorm';
import { User } from '../../modules/users/entities/user.entity';
import { UserRole } from '../../modules/users/enums/user-role.enum';

const BCRYPT_SALT_ROUNDS = 10;

interface SeedUser {
  name: string;
  email: string;
  cpf: string;
  role: UserRole;
}

/**
 * Default test accounts for local development, Docker, and evaluation.
 * Public registration only creates CLIENTE users, so this seed guarantees that
 * an ANALISTA account is always available for the team to test protected routes.
 */
const DEFAULT_TEST_USERS: SeedUser[] = [
  {
    name: 'Analista Credlink',
    email: 'seed_analista@credlink.com',
    cpf: '00000000191',
    role: UserRole.ANALISTA,
  },
  {
    name: 'Cliente Credlink',
    email: 'seed_cliente@credlink.com',
    cpf: '00000000272',
    role: UserRole.CLIENTE,
  },
];

@Injectable()
export class DefaultUsersSeed implements OnApplicationBootstrap {
  private readonly logger = new Logger(DefaultUsersSeed.name);

  constructor(
    private readonly configService: ConfigService,
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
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

    for (const seedUser of DEFAULT_TEST_USERS) {
      const userAlreadyExists = await this.usersRepository.exists({
        where: [{ email: seedUser.email }, { cpf: seedUser.cpf }],
      });

      if (userAlreadyExists) {
        continue;
      }

      const passwordHash = await bcrypt.hash(
        defaultPassword,
        BCRYPT_SALT_ROUNDS,
      );

      await this.usersRepository.save({
        name: seedUser.name,
        email: seedUser.email,
        cpf: seedUser.cpf,
        passwordHash,
        role: seedUser.role,
      });

      this.logger.log(
        `Seeded default ${seedUser.role} user (${seedUser.email})`,
      );
    }
  }
}
