import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { Repository } from 'typeorm';
import { maskCpf, sanitizeCpf } from '../../common/utils/cpf.util';
import { User } from '../users/entities/user.entity';
import { UserRole } from '../users/enums/user-role.enum';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { AuthResponse } from './interfaces/auth-response.interface';
import { JwtPayload } from './interfaces/jwt-payload.interface';

const BCRYPT_SALT_ROUNDS = 10;

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
    private readonly jwtService: JwtService,
  ) {}

  async register(registerData: RegisterDto): Promise<AuthResponse> {
    const email = this.normalizeEmail(registerData.email);
    const cpf = sanitizeCpf(registerData.cpf);

    const userAlreadyExists = await this.usersRepository.exists({
      where: [{ email }, { cpf }],
    });

    if (userAlreadyExists) {
      throw new ConflictException('User is already registered');
    }

    const passwordHash = await bcrypt.hash(
      registerData.password,
      BCRYPT_SALT_ROUNDS,
    );

    // Public registration always assigns the CLIENTE role
    const user = await this.usersRepository.save({
      name: registerData.name.trim(),
      email,
      cpf,
      passwordHash,
      role: UserRole.CLIENTE,
    });

    return this.buildAuthResponse(user);
  }

  async login(loginData: LoginDto): Promise<AuthResponse> {
    const email = this.normalizeEmail(loginData.email);

    // Explicitly include passwordHash because it is hidden by default on the User entity
    const user = await this.usersRepository.findOne({
      where: { email },
      select: {
        id: true,
        name: true,
        email: true,
        cpf: true,
        role: true,
        passwordHash: true,
      },
    });

    const isPasswordValid =
      user !== null &&
      (await bcrypt.compare(loginData.password, user.passwordHash));

    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid email or password');
    }

    return this.buildAuthResponse(user);
  }

  private normalizeEmail(email: string): string {
    return email.trim().toLowerCase();
  }

  private async buildAuthResponse(user: User): Promise<AuthResponse> {
    const { id, name, email, cpf, role } = user;
    const payload: JwtPayload = { sub: id, email, role };
    const accessToken = await this.jwtService.signAsync(payload);

    return {
      accessToken,
      user: {
        id,
        name,
        email,
        cpf: maskCpf(cpf),
        role,
      },
    };
  }
}
