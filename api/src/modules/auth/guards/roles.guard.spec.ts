import { beforeEach, describe, expect, it, jest } from '@jest/globals';
import type { ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { UserRole } from '../../users/enums/user-role.enum';
import type { AuthenticatedUser } from '../interfaces/auth-response.interface';
import { RolesGuard } from './roles.guard';

const MOCK_USER_ID = '550e8400-e29b-41d4-a716-446655440000';
const VALID_CPF_MASKED_LGPD = '***.982.247-**';

// Helper to simulate the NestJS ExecutionContext passed into every Guard
function createExecutionContextMock(
  user?: AuthenticatedUser,
): ExecutionContext {
  return {
    getHandler: jest.fn(),
    getClass: jest.fn(),
    switchToHttp: () => ({
      getRequest: () => ({ user }),
    }),
  } as unknown as ExecutionContext;
}

describe('RolesGuard', () => {
  let rolesGuard: RolesGuard;
  let reflectorMock: {
    getAllAndOverride: jest.Mock<(...parameters: unknown[]) => unknown>;
  };

  beforeEach(() => {
    reflectorMock = {
      getAllAndOverride: jest.fn(),
    };

    rolesGuard = new RolesGuard(reflectorMock as unknown as Reflector);
  });

  it('should allow access when the route has no @Roles() restriction', () => {
    reflectorMock.getAllAndOverride.mockReturnValue(undefined);
    const executionContext = createExecutionContextMock();

    expect(rolesGuard.canActivate(executionContext)).toBe(true);
  });

  it('should allow access when the user has the required role', () => {
    reflectorMock.getAllAndOverride.mockReturnValue([UserRole.ANALISTA]);
    const analystUser: AuthenticatedUser = {
      id: MOCK_USER_ID,
      name: 'Carlos Analista',
      email: 'carlos@credlink.com',
      cpf: VALID_CPF_MASKED_LGPD,
      role: UserRole.ANALISTA,
    };
    const executionContext = createExecutionContextMock(analystUser);

    expect(rolesGuard.canActivate(executionContext)).toBe(true);
  });

  it('should deny access when the user does not have the required role', () => {
    reflectorMock.getAllAndOverride.mockReturnValue([UserRole.ANALISTA]);
    const clientUser: AuthenticatedUser = {
      id: MOCK_USER_ID,
      name: 'Maria Cliente',
      email: 'maria@example.com',
      cpf: VALID_CPF_MASKED_LGPD,
      role: UserRole.CLIENTE,
    };
    const executionContext = createExecutionContextMock(clientUser);

    expect(rolesGuard.canActivate(executionContext)).toBe(false);
  });

  it('should deny access when request.user is missing on a role-restricted route', () => {
    reflectorMock.getAllAndOverride.mockReturnValue([UserRole.ANALISTA]);
    const executionContext = createExecutionContextMock(undefined);

    expect(rolesGuard.canActivate(executionContext)).toBe(false);
  });
});
