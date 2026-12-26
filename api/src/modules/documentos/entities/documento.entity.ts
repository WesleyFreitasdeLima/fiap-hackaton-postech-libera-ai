import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { Solicitacao } from '../../solicitacao/entities/solicitacao.entity';

@Entity('documentos')
export class Documento {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'nome_original', type: 'varchar', length: 255 })
  nomeOriginal: string;

  @Column({ name: 'nome_arquivo', type: 'varchar', length: 255 })
  nomeArquivo: string;

  @Column({ type: 'varchar', length: 500 })
  caminho: string;

  @Column({ name: 'mime_type', type: 'varchar', length: 100 })
  mimeType: string;

  @Column({ type: 'bigint' })
  tamanho: string;

  @ManyToOne(() => Solicitacao, (solicitacao) => solicitacao.documentos, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn()
  solicitacao: Solicitacao;

  @ManyToOne(() => User, {
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn()
  user: User;

  @CreateDateColumn({ name: 'created_at', type: 'timestamptz' })
  createdAt: Date;
}
