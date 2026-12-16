import type { Request } from 'express';
import type { AuthenticatedUser } from './auth-response.interface';

/**
 * Extends the default Express Request type.
 * After JwtStrategy validates a token, Passport attaches the returned user
 * to `request.user`. This interface tells TypeScript that `request.user` exists.
 */
export interface AuthenticatedRequest extends Request {
  user: AuthenticatedUser;
}
