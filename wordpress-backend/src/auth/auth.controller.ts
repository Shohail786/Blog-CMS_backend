import {
  Controller,
  Get,
  Param,
  Body,
  Post,
  Put,
  Delete,
  Patch,
  UseGuards,
  Request,
} from '@nestjs/common';
import { JwtAuthGuard } from './jwt.guard';
import { AuthService } from './auth.service';
import { RegisterUserEntity } from './auth.entity';
import { RegisterUserDto } from './dto/create-auth.dto';
import { UpdateUserDto } from './dto/update-auth.dto';
import { UpdateStatusDto } from './dto/update-status-auth.dto';
import { UpdateRoleDto } from './dto/update-role-auth.dto';
import { RolesGuard } from './roles.guard';
import { UserRole } from './enums';
import { Roles } from './roles.decorator';
import { ForgotPasswordDto } from './dto/forget-password.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';
import { LoginDto } from './dto/login.dto';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Get('users')
  getAllUser(): Promise<RegisterUserEntity[]> {
    return this.authService.findAll();
  }

  @Get('users/:email')
  getUserByEmail(
    @Param('email') email: string,
  ): Promise<RegisterUserEntity | null> {
    // console.log('find by email Controller: ', email);
    return this.authService.findByEmail(email);
  }

  @Put('users/:id')
  editUser(
    @Param('id') id: string,
    @Body() dto: UpdateUserDto,
  ): Promise<string> {
    return this.authService.updateUser(id, dto);
  }

  @Patch('users/:id/status')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.REVIEWER)
  editStatus(
    @Param('id') id: string,
    @Body() dto: UpdateStatusDto,
  ): Promise<string> {
    return this.authService.updateStatus(id, dto.status);
  }

  @Patch('users/:id/role')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN, UserRole.REVIEWER)
  editRole(
    @Param('id') id: string,
    @Body() dto: UpdateRoleDto,
  ): Promise<string> {
    return this.authService.updateRole(id, dto.role);
  }

  @Delete('users/:id')
  removeUser(@Param('id') id: string): Promise<string> {
    return this.authService.deleteUser(id);
  }

  @Post()
  addUser(@Body() dto: RegisterUserDto): Promise<RegisterUserEntity> {
    // console.log('register', dto);
    return this.authService.createUser(dto);
  }

  @Post('login')
  async login(@Body() dto: LoginDto) {
    // console.log('login', dto);
    const user = await this.authService.validateUser(dto.email, dto.password);
    return this.authService.login(user);
  }

  @Post('logout')
  logout() {
    return this.authService.logout();
  }

  // Example of a protected route
  @UseGuards(JwtAuthGuard)
  @Get('profile')
  @ApiBearerAuth() // 👈 tells Swagger this needs a JWT token
  getProfile(@Request() req: { user: RegisterUserEntity }): RegisterUserEntity {
    // console.log('profile info');
    return req.user; // comes from JwtStrategy.validate()
  }

  @Post('forgot-password')
  forgotPassword(@Body() dto: ForgotPasswordDto) {
    return this.authService.forgotPassword(dto);
  }

  @Post('reset-password')
  resetPassword(@Body() dto: ResetPasswordDto) {
    return this.authService.resetPassword(dto);
  }
}
