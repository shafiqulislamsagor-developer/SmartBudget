import { Test } from '@nestjs/testing';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

describe('AuthController', () => {
  const authService = { register: jest.fn(), login: jest.fn() };
  let controller: AuthController;

  beforeEach(async () => {
    jest.resetAllMocks();
    const module = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [{ provide: AuthService, useValue: authService }],
    }).compile();

    controller = module.get(AuthController);
  });

  it('passes login credentials to the service and returns its result', async () => {
    const dto = { email: 'rahim@example.com', password: 'pass123' };
    authService.login.mockResolvedValue({ access_token: 'signed-token' });

    await expect(controller.login(dto)).resolves.toEqual({
      access_token: 'signed-token',
    });
    expect(authService.login).toHaveBeenCalledWith(dto);
  });
});
