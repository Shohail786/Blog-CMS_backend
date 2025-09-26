// auth.service.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RegisterUserEntity } from './auth.entity';
import { RegisterUserDto } from './dto/create-auth.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(RegisterUserEntity)
    private readonly userRepo: Repository<RegisterUserEntity>,
  ) {}

  async findAll(): Promise<RegisterUserEntity[]> {
    // no need for manual promise handling
    return this.userRepo.find();
  }

  async findByEmail(email: string): Promise<RegisterUserEntity | null> {
    console.log('find by email: ', email);
    return this.userRepo.findOne({ where: { email } });
  }

  async create(dto: RegisterUserDto): Promise<RegisterUserEntity> {
    const user = new RegisterUserEntity();
    user.name = dto.name;
    user.email = dto.email;
    user.mobile_number = dto.mobile_number;

    // hash password before saving
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
    const salt = await bcrypt.genSalt(); // default rounds = 10
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
    user.password = await bcrypt.hash(dto.password, salt);

    return this.userRepo.save(user);
  }
}
