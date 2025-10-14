import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy, StrategyOptions } from 'passport-jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RegisterUserEntity } from './auth.entity';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    private readonly configService: ConfigService,

    @InjectRepository(RegisterUserEntity)
    private readonly userRepository: Repository<RegisterUserEntity>,
  ) {
    // console.log('jwt strategy');
    // console.log(configService.get<string>('JWT_SECRET'));
    const options: StrategyOptions = {
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey:
        configService.get<string>('JWT_SECRET') || 'super-secret-key',
    };

    super(options); // ✅ properly typed, no eslint unsafe assignment
  }

  async validate(payload: { sub: string; email: string; role: string }) {
    // console.log('email jwt: ', payload.email);
    const user = await this.userRepository.findOne({
      where: { id: payload.sub },
    });
    if (!user) {
      throw new UnauthorizedException();
    }
    return user; // will be attached to req.user
  }
}
