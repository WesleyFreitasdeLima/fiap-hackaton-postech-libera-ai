import { IsNotEmpty, IsNumber, IsString, MaxLength, Min } from 'class-validator';

export class ModalidadeDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  descricao: string;

  @IsNumber()
  @Min(0.01)
  taxa: number;
}
