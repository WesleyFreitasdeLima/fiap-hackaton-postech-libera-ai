import { beforeEach, describe, expect, it, jest } from '@jest/globals';
import { UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { User } from '../../users/entities/user.entity';
import { UserRole } from '../../users/enums/user-role.enum';
import { JwtStrategy } from './jwt.strategy';

const MOCK_JWT_SECRET = 'test-jwt-secret-key';
const MOCK_USER_ID = '550e8400-e29b-41d4-a716-446655440000';
const VALID_CPF_CLEAN = '52998224725';
const VALID_CPF_MASKED_LGPD = '***.982.247-**';

describe('JwtStrategy', () => {
  let jwtStrategy: JwtStrategy;
  let usersRepositoryMock: {
    findOne: jest.Mock<(...parameters: unknown[]) => Promise<unknown>>;
  };

  beforeEach(async () => {
    usersRepositoryMock = {
      findOne: jest.fn(),
    };

    // Mock ConfigService so PassportStrategy can initialize without reading a real .env file
    const configServiceMock = {
      getOrThrow: jest.fn().mockReturnValue(MOCK_JWT_SECRET),
    };

    const testingModule: TestingModule = await Test.createTestingModule({
      providers: [
        JwtStrategy,
        {
          provide: ConfigService,
          useValue: configServiceMock,
        },
        {
          provide: getRepositoryToken(User),
          useValue: usersRepositoryMock,
        },
      ],
    }).compile();

    jwtStrategy = testingModule.get<JwtStrategy>(JwtStrategy);
  });

  it('should return the authenticated user with LGPD masked CPF when user exists', async () => {
    usersRepositoryMock.findOne.mockResolvedValue({
      id: MOCK_USER_ID,
      name: 'Maria Silva',
      email: 'maria@example.com',
      cpf: VALID_CPF_CLEAN,
      role: UserRole.CLIENTE,
    });

    const authenticatedUser = await jwtStrategy.validate({
      sub: MOCK_USER_ID,
      email: 'maria@example.com',
      role: UserRole.CLIENTE,
    });

    expect(usersRepositoryMock.findOne).toHaveBeenCalledWith({
      where: { id: MOCK_USER_ID },
    });
    expect(authenticatedUser).toEqual({
      id: MOCK_USER_ID,
      name: 'Maria Silva',
      email: 'maria@example.com',
      cpf: VALID_CPF_MASKED_LGPD,
      role: UserRole.CLIENTE,
    });
  });

  it('should throw UnauthorizedException when the token user no longer exists', async () => {
    usersRepositoryMock.findOne.mockResolvedValue(null);

    await expect(
      jwtStrategy.validate({
        sub: MOCK_USER_ID,
        email: 'deleted@example.com',
        role: UserRole.CLIENTE,
      }),
    ).rejects.toThrow(UnauthorizedException);
  });
});
