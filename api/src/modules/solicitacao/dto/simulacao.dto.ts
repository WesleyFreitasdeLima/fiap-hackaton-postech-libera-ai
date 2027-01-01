import {
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsUUID,
  Min,
} from 'class-validator';

export class SimulacaoDto {
  @IsNumber()  
  @Min(0.01)
  valor: number;

  @IsInt()
  @Min(1)
  prazo: number;

  @IsNumber()
  @Min(0.01)
  renda: number;

  @IsUUID()
  @IsNotEmpty()
  modalidade: string;
}

export interface IResultadoSimulacao {
  valorSolicitado: number;
  taxaJurosMensal: number;
  prazo: number;
  valorParcela: number;
  totalPagar: number;
  totalJuros: number;
  rendaMensal: number;
  percentualComprometimento: number;
  limiteComprometimento: number;
  valorLimiteParcela: number;
  comprometeRenda: boolean;
  situacao: 'APROVAVEL' | 'ANALISE';
}