import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/mongoose';
import * as bcrypt from 'bcrypt';
import { Model } from 'mongoose';
import { LogInDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { User, UserDocument } from './schemas/user.schema';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User.name) private UserModel: Model<UserDocument>,
    private jwtService: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    const existingUser = await this.UserModel.findOne({ email: dto.email });
    if (existingUser) throw new ConflictException('Email already in use');
    const hashedPassword = await bcrypt.hash(dto.password, 10);

    await this.UserModel.create({
      name: dto.name,
      password: hashedPassword,
      email: dto.email,
    });

    return {
      message: 'User registered successfully',
      status: 201,
    };
  }
  async login(dto: LogInDto) {
    const user = await this.UserModel.findOne({ email: dto.email });
    if (!user) throw new UnauthorizedException('Invalid email');
    const isPasswordValid = await bcrypt.compare(dto.password, user.password);

    if (!isPasswordValid) throw new UnauthorizedException('Invalid password');

    const payload = { sub: user._id, email: user.email };
    const token = this.jwtService.sign(payload);

    return {
      access_token: token,
      message: 'Login successful',
      status: 200,
    };
  }
}
