import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import type { AuthenticatedUser } from '../interfaces/auth-response.interface';
import type { AuthenticatedRequest } from '../interfaces/authenticated-request.interface';

/**
 * Parameter decorator that extracts `request.user` directly inside controller methods.
 * Example: getProfile(@CurrentUser() user: AuthenticatedUser)
 * Must be used on routes protected by JwtAuthGuard so `request.user` is populated.
 */
export const CurrentUser = createParamDecorator(
  (
    _metadata: unknown,
    executionContext: ExecutionContext,
  ): AuthenticatedUser => {
    const request = executionContext
      .switchToHttp()
      .getRequest<AuthenticatedRequest>();

    return request.user;
  },
);
