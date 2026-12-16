import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  jest,
} from '@jest/globals';
import { ConfigService } from '@nestjs/config';
import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { User } from '../../modules/users/entities/user.entity';
import { UserRole } from '../../modules/users/enums/user-role.enum';
import { DefaultUsersSeed } from './default-users.seed';

const SEED_PASSWORD = 'Password123';
const EXPECTED_SEEDED_USERS_COUNT = 2;

describe('DefaultUsersSeed', () => {
  let defaultUsersSeed: DefaultUsersSeed;
  let configServiceMock: {
    get: jest.Mock<(...parameters: unknown[]) => unknown>;
  };
  let usersRepositoryMock: {
    exists: jest.Mock<(...parameters: unknown[]) => Promise<boolean>>;
    save: jest.Mock<(...parameters: unknown[]) => Promise<unknown>>;
  };
  const originalNodeEnv = process.env.NODE_ENV;

  beforeEach(async () => {
    configServiceMock = {
      get: jest.fn(),
    };

    usersRepositoryMock = {
      exists: jest.fn(),
      save: jest.fn(),
    };

    const testingModule: TestingModule = await Test.createTestingModule({
      providers: [
        DefaultUsersSeed,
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

    defaultUsersSeed = testingModule.get<DefaultUsersSeed>(DefaultUsersSeed);
  });

  afterEach(() => {
    // Restore NODE_ENV so other test suites are not affected
    process.env.NODE_ENV = originalNodeEnv;
  });

  it('should skip seeding when running in test environment', async () => {
    process.env.NODE_ENV = 'test';

    await defaultUsersSeed.onApplicationBootstrap();

    expect(configServiceMock.get).not.toHaveBeenCalled();
    expect(usersRepositoryMock.save).not.toHaveBeenCalled();
  });

  it('should skip seeding when SEED_DEFAULT_PASSWORD is not configured', async () => {
    process.env.NODE_ENV = 'development';
    configServiceMock.get.mockReturnValue(undefined);

    await defaultUsersSeed.onApplicationBootstrap();

    expect(usersRepositoryMock.exists).not.toHaveBeenCalled();
    expect(usersRepositoryMock.save).not.toHaveBeenCalled();
  });

  it('should create ANALISTA and CLIENTE users with hashed passwords when they do not exist', async () => {
    process.env.NODE_ENV = 'development';
    configServiceMock.get.mockReturnValue(SEED_PASSWORD);
    usersRepositoryMock.exists.mockResolvedValue(false);

    const savedUsers: Array<Partial<User>> = [];
    usersRepositoryMock.save.mockImplementation(async (userToSave) => {
      savedUsers.push(userToSave as Partial<User>);
      return userToSave;
    });

    await defaultUsersSeed.onApplicationBootstrap();

    expect(usersRepositoryMock.save).toHaveBeenCalledTimes(
      EXPECTED_SEEDED_USERS_COUNT,
    );
    expect(savedUsers.map((user) => user.role)).toEqual([
      UserRole.ANALISTA,
      UserRole.CLIENTE,
    ]);

    for (const savedUser of savedUsers) {
      expect(savedUser.passwordHash).toBeDefined();
      expect(savedUser.passwordHash).not.toBe(SEED_PASSWORD);

      const doesHashMatch = await bcrypt.compare(
        SEED_PASSWORD,
        savedUser.passwordHash ?? '',
      );
      expect(doesHashMatch).toBe(true);
    }
  });

  it('should skip users that already exist in the database', async () => {
    process.env.NODE_ENV = 'development';
    configServiceMock.get.mockReturnValue(SEED_PASSWORD);
    usersRepositoryMock.exists.mockResolvedValue(true);

    await defaultUsersSeed.onApplicationBootstrap();

    expect(usersRepositoryMock.save).not.toHaveBeenCalled();
  });
});
