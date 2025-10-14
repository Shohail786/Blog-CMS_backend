// auth.service.ts
import {
  Injectable,
  NotFoundException,
  InternalServerErrorException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { JwtService } from '@nestjs/jwt';
import { Repository } from 'typeorm';
import { RegisterUserEntity } from './auth.entity';
import { RegisterUserDto } from './dto/create-auth.dto';
import { UpdateUserDto } from './dto/update-auth.dto';
import * as bcrypt from 'bcrypt';
import { UserRole, UserStatus } from './enums';
import { ForgotPasswordDto } from './dto/forget-password.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';

interface JwtPayload {
  sub: string;
  email: string;
}

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(RegisterUserEntity)
    private readonly userRepo: Repository<RegisterUserEntity>,
    private readonly jwtService: JwtService,
  ) {}

  async findAll(): Promise<RegisterUserEntity[]> {
    // no need for manual promise handling
    return this.userRepo.find();
  }

  async findByEmail(email: string): Promise<RegisterUserEntity | null> {
    // console.log('find by email: ', email);
    return this.userRepo.findOne({ where: { email } });
  }

  async createUser(dto: RegisterUserDto): Promise<RegisterUserEntity> {
    const user = new RegisterUserEntity();
    user.name = dto.name;
    user.email = dto.email;
    user.mobile_number = dto.mobile_number;

    // hash password before saving

    const salt = await bcrypt.genSalt(); // default rounds = 10

    user.password = await bcrypt.hash(dto.password, salt);

    // console.log('user service saving: ', user);

    return this.userRepo.save(user);
  }

  async updateUser(id: string, dto: UpdateUserDto): Promise<string> {
    try {
      const user = await this.userRepo.findOne({ where: { id } });
      if (!user) {
        throw new Error('User not found');
      }

      user.name = dto.name;
      user.email = dto.email;
      user.mobile_number = dto.mobile_number;
      await this.userRepo.save(user);
      return `user updated successfully with name: ${user.name} and email: ${user.email}`;
    } catch (err) {
      return `Error updating user: ${err}`; // return the error message instead of the err;
    }
  }

  async updateStatus(id: string, status: UserStatus): Promise<string> {
    try {
      const user = await this.userRepo.findOne({ where: { id } });
      if (!user) {
        throw new NotFoundException(`User not found with id: ${id}`);
      }
      user.status = status;
      await this.userRepo.save(user);
      return `User with email ${user.email} status updated to ${status}`;
    } catch (error) {
      throw new InternalServerErrorException(
        `Error updating user status: ${error}`,
      );
    }
  }

  async updateRole(id: string, role: UserRole): Promise<string> {
    try {
      const user = await this.userRepo.findOne({ where: { id } });
      if (!user) {
        throw new NotFoundException(`User not found with id: ${id}`);
      }
      user.role = role;
      await this.userRepo.save(user);
      return `User with email ${user.email} role updated to ${role}`;
    } catch (error) {
      throw new InternalServerErrorException(
        `Error updating user role: ${error}`,
      );
    }
  }

  async deleteUser(id: string): Promise<string> {
    try {
      const result = await this.userRepo.delete(id);
      if (!result.affected || result.affected === 0) {
        throw new NotFoundException(`User not found with id: ${id}`);
      }
      return 'User deleted successfully';
    } catch (err) {
      throw new InternalServerErrorException(`Error deleting user: ${err}`);
    }
  }

  async validateUser(email: string, password: string) {
    const user = await this.userRepo.findOne({ where: { email } });
    if (!user) throw new UnauthorizedException('Invalid credentials');

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid)
      throw new UnauthorizedException('Invalid credentials');

    return user;
  }

  login(user: RegisterUserEntity) {
    const payload = { sub: user.id, email: user.email, role: user.role };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }

  logout() {
    // Typically, JWT logout is handled on the client side by deleting the token.
    // You could also implement a token blacklist if required.
    return { message: 'Logout successful (client must discard token)' };
  }

  // Generate reset token
  async forgotPassword(dto: ForgotPasswordDto) {
    const user = await this.userRepo.findOne({ where: { email: dto.email } });
    if (!user) throw new Error('User not found');

    // Generate short-lived token
    const payload = { sub: user.id, email: user.email };
    const token = this.jwtService.sign(payload, { expiresIn: '15m' });

    // TODO: send email with token link
    return { message: 'Reset token generated', token };
  }
  // Reset password
  async resetPassword(dto: ResetPasswordDto) {
    try {
      // eslint-disable-next-line @typescript-eslint/no-unnecessary-type-assertion
      const payload = this.jwtService.verify(dto.token) as JwtPayload;

      const user = await this.userRepo.findOne({ where: { id: payload.sub } });
      if (!user) throw new Error('Invalid token');

      const salt = await bcrypt.genSalt();
      user.password = await bcrypt.hash(dto.newPassword, salt);

      await this.userRepo.save(user);
      return { message: 'Password updated successfully' };
    } catch (err) {
      throw new Error(`Invalid or expired token ${err}`);
    }
  }
}
