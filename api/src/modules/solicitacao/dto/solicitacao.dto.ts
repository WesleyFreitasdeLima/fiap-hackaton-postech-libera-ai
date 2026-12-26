import {
  IsNotEmpty,
  IsNumber,
  IsString,
  IsUUID,
  MaxLength,
} from 'class-validator';

export class SolicitacaoDto {
  @IsNumber()
  valor: number;

  @IsNumber()
  prazo: number;

  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  finalidade: string;

  @IsNumber()
  renda: number;

  @IsUUID()
  @IsNotEmpty()
  modalidade: string;
}
