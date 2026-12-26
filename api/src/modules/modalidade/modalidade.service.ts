import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Not, Repository } from 'typeorm';
import { Modalidade } from './entities/modalidade.entity';
import { ModalidadeDto } from './dto/modalidade.dto';

const BCRYPT_SALT_ROUNDS = 10;

@Injectable()
export class ModalidadeService {
  constructor(
    @InjectRepository(Modalidade)
    private readonly modalidadeRepository: Repository<Modalidade>,
  ) {}

  async list() {
    return await this.modalidadeRepository.find({
      order: {
        descricao: 'ASC',
      },
    });
  }

  async findById(id: string): Promise<Modalidade> {
    const modalidade = await this.modalidadeRepository.findOneBy({ id });

    if (!modalidade) {
      throw new NotFoundException('Modalidade was not found');
    }

    return modalidade;
  }

  async create(registerData: ModalidadeDto): Promise<Modalidade> {
    const descricao = registerData.descricao;

    const modalidadeAlreadyExists = await this.modalidadeRepository.exists({
      where: [{ descricao }],
    });

    if (modalidadeAlreadyExists) {
      throw new ConflictException('Modalidade is already created');
    }

    const dado = await this.modalidadeRepository.save({
      descricao: registerData.descricao.trim(),
      taxa: registerData.taxa,
    });

    return dado;
  }

  async update(
    id: string,
    registerData: Partial<ModalidadeDto>,
  ): Promise<Modalidade> {
    const modalidade = await this.modalidadeRepository.findOne({
      where: { id },
    });

    if (!modalidade) {
      throw new NotFoundException('Modalidade was not found');
    }

    if (registerData.descricao) {
      const descricao = registerData.descricao.trim();

      const modalidadeAlreadyExists = await this.modalidadeRepository.exists({
        where: {
          descricao,
          id: Not(id),
        },
      });

      if (modalidadeAlreadyExists) {
        throw new ConflictException('Modalidade is already created');
      }

      modalidade.descricao = descricao;
    }

    modalidade.taxa = registerData.taxa ?? modalidade.taxa;

    return this.modalidadeRepository.save(modalidade);
  }

  async delete(id: string): Promise<void> {
    const result = await this.modalidadeRepository.delete(id);

    if (result.affected === 0) {
      throw new NotFoundException('Modalidade was not found');
    }
  }
}
