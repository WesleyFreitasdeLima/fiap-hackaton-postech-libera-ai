import { SetMetadata } from '@nestjs/common';
import { UserRole } from '../../users/enums/user-role.enum';

export const ROLES_METADATA_KEY = 'roles';

/**
 * Custom decorator used on controllers or route handlers, e.g. @Roles(UserRole.ANALISTA).
 * It does not block access by itself; it only attaches a metadata label to the route
 * so RolesGuard can read it later and decide whether the user is allowed.
 */
export const Roles = (...allowedRoles: UserRole[]) =>
  SetMetadata(ROLES_METADATA_KEY, allowedRoles);
