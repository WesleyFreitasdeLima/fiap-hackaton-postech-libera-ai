import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { Modalidade } from '../../modalidade/entities/modalidade.entity';
import { Comentario } from '../../comentario/entities/comentario.entity';
import { Documento } from '../../documentos/entities/documento.entity';
import { SolicitacaoStatus } from '../enums/solicitacao-status.enum';

@Entity('solicitacoes')
export class Solicitacao {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({
    type: 'integer',
    unsigned: true,
    unique: true,
    default: () => "nextval('solicitacoes_numero_seq')",
  })
  numero: number;

  @ManyToOne(() => Modalidade, {
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn()
  modalidade: Modalidade;

  @Column({ type: 'float', unsigned: true })
  valor: number;

  @Column({ type: 'integer', unsigned: true })
  prazo: number;

  @Column({ type: 'varchar', length: 255 })
  finalidade: string;

  @Column({ type: 'float', unsigned: true })
  renda: number;

  @Column({
    type: 'enum',
    enum: SolicitacaoStatus,
    default: SolicitacaoStatus.SOLICITADA,
  })
  status: SolicitacaoStatus;

  @ManyToOne(() => User, {
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn()
  user: User;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamptz' })
  updatedAt: Date;

  @OneToMany(() => Comentario, (comentario) => comentario.solicitacao)
  comentarios: Comentario[];

  @OneToMany(() => Documento, (documento) => documento.solicitacao)
  documentos: Documento[];
}
