// update-role.dto.ts
import { IsEnum } from 'class-validator';
import { UserRole } from '../enums';

export class UpdateRoleDto {
  @IsEnum(UserRole, {
    message: 'role must be ADMIN, USER, REVIEWER, CONTENT_WRITER',
  })
  role: UserRole;
}
