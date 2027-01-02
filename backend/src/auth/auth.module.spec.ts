import { JwtService } from '@nestjs/jwt';
import { getModelToken } from '@nestjs/mongoose';
import { Test } from '@nestjs/testing';
import { AuthModule } from './auth.module';
import { User } from './schemas/user.schema';

describe('AuthModule', () => {
  const original = process.env.JWT_SECRET;

  afterEach(() => {
    if (original === undefined) delete process.env.JWT_SECRET;
    else process.env.JWT_SECRET = original;
  });

  it('uses a JWT_SECRET that is set after the module is imported', async () => {
    process.env.JWT_SECRET = 'unit-test-only';
    const module = await Test.createTestingModule({ imports: [AuthModule] })
      .overrideProvider(getModelToken(User.name))
      .useValue({})
      .compile();
    const jwt = module.get(JwtService, { strict: false });

    const token = jwt.sign({ sub: 'user-1' });

    expect(jwt.verify<{ sub: string }>(token).sub).toBe('user-1');
  });
});
