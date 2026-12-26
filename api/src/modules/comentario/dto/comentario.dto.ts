import {
  IsNotEmpty,
  IsNumber,
  IsString,
  IsUUID,
  MaxLength,
} from 'class-validator';

export class ComentarioDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  texto: string;

  @IsUUID()
  @IsNotEmpty()
  solicitacao: string;
}
