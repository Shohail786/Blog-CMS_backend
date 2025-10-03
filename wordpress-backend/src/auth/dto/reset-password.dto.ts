import { IsString, MinLength } from 'class-validator';

export class ResetPasswordDto {
  @IsString()
  token: string; // reset token
  @IsString()
  @MinLength(6)
  newPassword: string;
}
