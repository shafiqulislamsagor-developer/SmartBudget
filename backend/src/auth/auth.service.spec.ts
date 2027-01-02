import { ConflictException, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { getModelToken } from '@nestjs/mongoose';
import { Test } from '@nestjs/testing';
import * as bcrypt from 'bcrypt';
import { AuthService } from './auth.service';
import { User } from './schemas/user.schema';

describe('AuthService', () => {
  const userModel = { findOne: jest.fn(), create: jest.fn() };
  const jwtService = { sign: jest.fn() };
  let service: AuthService;

  beforeEach(async () => {
    jest.resetAllMocks();
    const module = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: getModelToken(User.name), useValue: userModel },
        { provide: JwtService, useValue: jwtService },
      ],
    }).compile();

    service = module.get(AuthService);
  });

  describe('register', () => {
    const dto = {
      name: 'Rahim',
      email: 'rahim@example.com',
      password: 'pass123',
    };

    it('stores a bcrypt hash instead of the plain password', async () => {
      userModel.findOne.mockResolvedValue(null);

      await service.register(dto);

      const [[saved]] = userModel.create.mock.calls as [[typeof dto]];
      expect(saved.password).not.toBe(dto.password);
      expect(await bcrypt.compare(dto.password, saved.password)).toBe(true);
    });

    it('rejects an email that is already registered', async () => {
      userModel.findOne.mockResolvedValue({ email: dto.email });

      await expect(service.register(dto)).rejects.toThrow(ConflictException);
      expect(userModel.create).not.toHaveBeenCalled();
    });
  });

  describe('login', () => {
    const email = 'rahim@example.com';

    it('returns a token for valid credentials', async () => {
      const password = await bcrypt.hash('pass123', 4);
      userModel.findOne.mockResolvedValue({ _id: 'user-1', email, password });
      jwtService.sign.mockReturnValue('signed-token');

      const result = await service.login({ email, password: 'pass123' });

      expect(result.access_token).toBe('signed-token');
      expect(jwtService.sign).toHaveBeenCalledWith({ sub: 'user-1', email });
    });

    it('rejects a wrong password', async () => {
      const password = await bcrypt.hash('pass123', 4);
      userModel.findOne.mockResolvedValue({ _id: 'user-1', email, password });

      await expect(
        service.login({ email, password: 'wrong-pass' }),
      ).rejects.toThrow(UnauthorizedException);
      expect(jwtService.sign).not.toHaveBeenCalled();
    });

    it('rejects an unknown email', async () => {
      userModel.findOne.mockResolvedValue(null);

      await expect(
        service.login({ email, password: 'pass123' }),
      ).rejects.toThrow(UnauthorizedException);
    });
  });
});
