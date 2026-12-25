import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { UserRole } from '../../users/enums/user-role.enum';
import { ROLES_METADATA_KEY } from '../decorators/roles.decorator';
import type { AuthenticatedRequest } from '../interfaces/authenticated-request.interface';

/**
 * Route guard that enforces role-based access control (CLIENTE vs ANALISTA).
 * Must always run after JwtAuthGuard — e.g. @UseGuards(JwtAuthGuard, RolesGuard) —
 * because it relies on `request.user` populated by JwtStrategy.
 * Returning `false` makes NestJS respond with HTTP 403 Forbidden.
 */
@Injectable()
export class  RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(executionContext: ExecutionContext): boolean {
    // Reflector reads the @Roles(...) metadata attached to the route method or controller class
    const requiredRoles = this.reflector.getAllAndOverride<UserRole[]>(
      ROLES_METADATA_KEY,
      [executionContext.getHandler(), executionContext.getClass()],
    );

    // If no @Roles() decorator was declared on the route, any authenticated user can access it
    if (!requiredRoles || requiredRoles.length === 0) {
      return true;
    }

    const request = executionContext
      .switchToHttp()
      .getRequest<AuthenticatedRequest>();

    // Deny access if the route was misconfigured without JwtAuthGuard running first
    if (!request.user) {
      return false;
    }

    return requiredRoles.includes(request.user.role);
  }
}
