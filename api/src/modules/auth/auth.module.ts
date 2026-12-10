import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtModule, type JwtSignOptions } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../users/entities/user.entity';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { RolesGuard } from './guards/roles.guard';
import { JwtStrategy } from './strategies/jwt.strategy';
import { DefaultUsersSeed } from '../../database/seeds/default-users.seed';

const DEFAULT_JWT_EXPIRATION = '1d';
const JWT_STRATEGY_NAME = 'jwt';

@Module({
  imports: [
    // Gives AuthService and JwtStrategy access to the User repository
    TypeOrmModule.forFeature([User]),

    // Registers JWT as the default authentication strategy for Passport
    PassportModule.register({ defaultStrategy: JWT_STRATEGY_NAME }),

    // Configures JWT signing asynchronously so environment variables are loaded first
    JwtModule.registerAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const secret = configService.getOrThrow<string>('JWT_SECRET');
        const expiresIn = (configService.get<string>('JWT_EXPIRES_IN') ??
          DEFAULT_JWT_EXPIRATION) as JwtSignOptions['expiresIn'];

        return {
          secret,
          signOptions: { expiresIn },
        };
      },
    }),
  ],

  controllers: [AuthController],

  // JwtStrategy must be listed here so NestJS instantiates and registers it with Passport
  providers: [
    AuthService,
    JwtStrategy,
    JwtAuthGuard,
    RolesGuard,
    DefaultUsersSeed,
  ],

  // Export guards so other feature modules can protect their routes without redefining auth logic
  exports: [JwtModule, PassportModule, JwtAuthGuard, RolesGuard],
})
export class AuthModule {}
