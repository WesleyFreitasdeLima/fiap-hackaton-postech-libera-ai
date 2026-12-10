import { registerDecorator, ValidationOptions } from 'class-validator';
import { isValidCpf } from '../utils/cpf.util';

// Custom class-validator decorator to validate CPF fields in DTOs
export function IsCpf(validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      name: 'isCpf',
      target: object.constructor,
      propertyName,
      options: {
        message: 'Invalid CPF',
        ...validationOptions,
      },
      validator: {
        validate(value: unknown) {
          return typeof value === 'string' && isValidCpf(value);
        },
      },
    });
  };
}
