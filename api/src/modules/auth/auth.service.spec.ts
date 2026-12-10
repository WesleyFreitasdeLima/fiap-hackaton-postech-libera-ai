import { beforeEach, describe, expect, it, jest } from '@jest/globals';
import { ConflictException, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { User } from '../users/entities/user.entity';
import { UserRole } from '../users/enums/user-role.enum';
import { AuthService } from './auth.service';

const BCRYPT_SALT_ROUNDS = 10;
const MOCK_USER_ID = '550e8400-e29b-41d4-a716-446655440000';
const MOCK_ACCESS_TOKEN = 'signed-jwt-token';
const VALID_PASSWORD = 'Password123';
const WRONG_PASSWORD = 'WrongPassword';
const VALID_CPF_FORMATTED = '529.982.247-25';
const VALID_CPF_CLEAN = '52998224725';
const VALID_CPF_MASKED_LGPD = '***.982.247-**';

describe('AuthService', () => {
  let authService: AuthService;
  let usersRepositoryMock: {
    exists: jest.Mock<(...parameters: unknown[]) => Promise<boolean>>;
    save: jest.Mock<(...parameters: unknown[]) => Promise<unknown>>;
    findOne: jest.Mock<(...parameters: unknown[]) => Promise<unknown>>;
  };
  let jwtServiceMock: {
    signAsync: jest.Mock<(...parameters: unknown[]) => Promise<string>>;
  };

  beforeEach(async () => {
    usersRepositoryMock = {
      exists: jest.fn(),
      save: jest.fn(),
      findOne: jest.fn(),
    };

    jwtServiceMock = {
      signAsync: jest
        .fn<(...parameters: unknown[]) => Promise<string>>()
        .mockResolvedValue(MOCK_ACCESS_TOKEN),
    };

    // Build an isolated NestJS testing module replacing database and JWT dependencies with mocks
    const testingModule: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: getRepositoryToken(User),
          useValue: usersRepositoryMock,
        },
        {
          provide: JwtService,
          useValue: jwtServiceMock,
        },
      ],
    }).compile();

    authService = testingModule.get<AuthService>(AuthService);
  });

  describe('register', () => {
    it('should register a new CLIENTE user, hash the password, and return masked CPF without passwordHash', async () => {
      let capturedUserToSave: Partial<User> | undefined;

      usersRepositoryMock.exists.mockResolvedValue(false);
      usersRepositoryMock.save.mockImplementation(async (userToSave) => {
        capturedUserToSave = userToSave as Partial<User>;
        return {
          id: MOCK_USER_ID,
          ...capturedUserToSave,
        };
      });

      const response = await authService.register({
        name: ' Maria Silva ',
        email: ' MARIA@Example.com ',
        cpf: VALID_CPF_FORMATTED,
        password: VALID_PASSWORD,
      });

      // Verify data normalization, default CLIENTE role, and real bcrypt hashing
      expect(capturedUserToSave?.name).toBe('Maria Silva');
      expect(capturedUserToSave?.email).toBe('maria@example.com');
      expect(capturedUserToSave?.cpf).toBe(VALID_CPF_CLEAN);
      expect(capturedUserToSave?.role).toBe(UserRole.CLIENTE);
      expect(capturedUserToSave?.passwordHash).toBeDefined();
      expect(capturedUserToSave?.passwordHash).not.toBe(VALID_PASSWORD);

      const doesHashMatchPassword = await bcrypt.compare(
        VALID_PASSWORD,
        capturedUserToSave?.passwordHash ?? '',
      );
      expect(doesHashMatchPassword).toBe(true);

      // Verify JWT payload and public user response with LGPD masked CPF and no passwordHash
      expect(jwtServiceMock.signAsync).toHaveBeenCalledWith({
        sub: MOCK_USER_ID,
        email: 'maria@example.com',
        role: UserRole.CLIENTE,
      });
      expect(response).toEqual({
        accessToken: MOCK_ACCESS_TOKEN,
        user: {
          id: MOCK_USER_ID,
          name: 'Maria Silva',
          email: 'maria@example.com',
          cpf: VALID_CPF_MASKED_LGPD,
          role: UserRole.CLIENTE,
        },
      });
    });

    it('should throw ConflictException when email or CPF is already registered', async () => {
      usersRepositoryMock.exists.mockResolvedValue(true);

      await expect(
        authService.register({
          name: 'Maria Silva',
          email: 'maria@example.com',
          cpf: VALID_CPF_FORMATTED,
          password: VALID_PASSWORD,
        }),
      ).rejects.toThrow(ConflictException);

      expect(usersRepositoryMock.save).not.toHaveBeenCalled();
    });
  });

  describe('login', () => {
    it('should authenticate a valid user and return an access token with masked CPF', async () => {
      const passwordHash = await bcrypt.hash(
        VALID_PASSWORD,
        BCRYPT_SALT_ROUNDS,
      );

      usersRepositoryMock.findOne.mockResolvedValue({
        id: MOCK_USER_ID,
        name: 'Maria Silva',
        email: 'maria@example.com',
        cpf: VALID_CPF_CLEAN,
        passwordHash,
        role: UserRole.CLIENTE,
      });

      const response = await authService.login({
        email: ' MARIA@Example.com ',
        password: VALID_PASSWORD,
      });

      expect(response).toEqual({
        accessToken: MOCK_ACCESS_TOKEN,
        user: {
          id: MOCK_USER_ID,
          name: 'Maria Silva',
          email: 'maria@example.com',
          cpf: VALID_CPF_MASKED_LGPD,
          role: UserRole.CLIENTE,
        },
      });
    });

    it('should throw UnauthorizedException when user is not found', async () => {
      usersRepositoryMock.findOne.mockResolvedValue(null);

      await expect(
        authService.login({
          email: 'unknown@example.com',
          password: VALID_PASSWORD,
        }),
      ).rejects.toThrow(UnauthorizedException);
    });

    it('should throw UnauthorizedException when password does not match', async () => {
      const passwordHash = await bcrypt.hash(
        VALID_PASSWORD,
        BCRYPT_SALT_ROUNDS,
      );

      usersRepositoryMock.findOne.mockResolvedValue({
        id: MOCK_USER_ID,
        name: 'Maria Silva',
        email: 'maria@example.com',
        cpf: VALID_CPF_CLEAN,
        passwordHash,
        role: UserRole.CLIENTE,
      });

      await expect(
        authService.login({
          email: 'maria@example.com',
          password: WRONG_PASSWORD,
        }),
      ).rejects.toThrow(UnauthorizedException);
    });
  });
});
