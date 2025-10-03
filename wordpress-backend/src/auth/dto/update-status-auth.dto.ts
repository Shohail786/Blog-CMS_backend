// update-status.dto.ts
import { IsEnum } from 'class-validator';
import { UserStatus } from '../enums';

export class UpdateStatusDto {
  @IsEnum(UserStatus, { message: 'status must be ACTIVE or INACTIVE' })
  status: UserStatus;
}
