import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { InjectRepository } from '@nestjs/typeorm';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { Repository } from 'typeorm';
import { maskCpf } from '../../../common/utils/cpf.util';
import { User } from '../../users/entities/user.entity';
import type { AuthenticatedUser } from '../interfaces/auth-response.interface';
import type { JwtPayload } from '../interfaces/jwt-payload.interface';

/**
 * Defines how incoming JWT tokens are extracted and validated by Passport.
 * Whenever a route uses @UseGuards(JwtAuthGuard), NestJS runs this strategy
 * before the controller method is executed.
 */
@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    configService: ConfigService,
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
  ) {
    super({
      // Read the token from the "Authorization: Bearer <token>" HTTP header
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      // Automatically reject expired tokens with 401 Unauthorized
      ignoreExpiration: false,
      // Use the same secret key that signed the token during login/register
      secretOrKey: configService.getOrThrow<string>('JWT_SECRET'),
    });
  }

  /**
   * Called automatically by Passport only after the token signature and
   * expiration are verified. Whatever this method returns is attached to
   * `request.user` for guards and controllers to use.
   */
  async validate(payload: JwtPayload): Promise<AuthenticatedUser> {
    // Re-check the database so tokens from deleted users stop working immediately
    const user = await this.usersRepository.findOne({
      where: { id: payload.sub },
    });

    if (!user) {
      throw new UnauthorizedException(
        'User associated with token no longer exists',
      );
    }

    // Apply LGPD masking here so every protected route receives a safe CPF by default
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      cpf: maskCpf(user.cpf),
      role: user.role,
    };
  }
}
