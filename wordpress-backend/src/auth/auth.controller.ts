import { Controller, Get, Param, Body, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterUserEntity } from './auth.entity';
import { RegisterUserDto } from './dto/create-auth.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Get()
  getAllUser(): Promise<RegisterUserEntity[]> {
    return this.authService.findAll();
  }

  @Get(':email')
  getUserByEmail(
    @Param('email') email: string,
  ): Promise<RegisterUserEntity | null> {
    console.log('find by email Controller: ', email);
    return this.authService.findByEmail(email);
  }

  @Post()
  createUser(@Body() dto: RegisterUserDto): Promise<RegisterUserEntity> {
    return this.authService.create(dto);
  }
}
