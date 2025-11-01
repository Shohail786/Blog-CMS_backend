import { PartialType } from '@nestjs/mapped-types';
import { CreateNavbarDto } from './create-navbar.dto';
import { IsOptional, IsArray, IsUUID } from 'class-validator';
import { Type } from 'class-transformer';

export class UpdateNavbarDto extends PartialType(CreateNavbarDto) {
  // 🟡 Allow partial update for categories
  @IsOptional()
  @IsArray()
  @Type(() => String)
  @IsUUID('all', { each: true })
  categoryIds?: string[];
}
