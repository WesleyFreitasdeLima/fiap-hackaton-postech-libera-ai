import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

const JWT_STRATEGY_NAME = 'jwt';

/**
 * Route guard that enforces JWT authentication via JwtStrategy.
 * Apply with @UseGuards(JwtAuthGuard). Missing, invalid, or expired tokens
 * automatically result in an HTTP 401 Unauthorized response.
 */
@Injectable()
export class JwtAuthGuard extends AuthGuard(JWT_STRATEGY_NAME) {}
