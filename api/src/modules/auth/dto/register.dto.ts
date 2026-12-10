import {
  IsEmail,
  IsNotEmpty,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';
import { IsCpf } from '../../../common/validators/is-cpf.validator';

const MAX_NAME_LENGTH = 150;
const MAX_EMAIL_LENGTH = 150;
const MIN_PASSWORD_LENGTH = 8;

export class RegisterDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(MAX_NAME_LENGTH)
  name: string;

  @IsEmail()
  @MaxLength(MAX_EMAIL_LENGTH)
  email: string;

  @IsString()
  @IsCpf() // Custom validator for CPF format
  cpf: string;

  @IsString()
  @MinLength(MIN_PASSWORD_LENGTH)
  password: string;
}
