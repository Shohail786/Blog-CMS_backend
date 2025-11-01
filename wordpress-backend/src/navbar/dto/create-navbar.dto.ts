import { Transform } from 'class-transformer';
import {
  IsString,
  IsOptional,
  IsBoolean,
  IsArray,
  IsUUID,
} from 'class-validator';

const toBoolean = ({ value }) => value === 'true' || value === true;
const toArray = ({ value }) =>
  // eslint-disable-next-line @typescript-eslint/no-unsafe-return
  typeof value === 'string' ? value.split(',').map((v) => v.trim()) : value;

export class CreateNavbarDto {
  @IsOptional()
  @IsString()
  logoUrl?: string;

  @IsOptional()
  @IsString()
  logoTitle?: string;

  @IsOptional()
  @IsString()
  themeColor?: string;

  @IsOptional()
  @Transform(toBoolean)
  @IsBoolean()
  showLogo?: boolean;

  @IsOptional()
  @Transform(toBoolean)
  @IsBoolean()
  showQuickLinks?: boolean;

  @IsOptional()
  @Transform(toBoolean)
  @IsBoolean()
  showMenuItems?: boolean;

  @IsOptional()
  @Transform(toBoolean)
  @IsBoolean()
  showCategories?: boolean;

  @IsOptional()
  @Transform(toBoolean)
  @IsBoolean()
  showPosts?: boolean; // ✅ toggle to show/hide posts inside categories

  // 🟢 Category IDs referencing existing categories
  @IsOptional()
  @Transform(toArray)
  @IsArray()
  @IsUUID('all', { each: true })
  categoryIds?: string[];

  // 🟢 Menu items (embedded create DTOs)
  @IsOptional()
  @Transform(toArray)
  @IsArray()
  @IsUUID('all', { each: true })
  menuItemIds?: string[];

  @IsOptional()
  @Transform(toArray)
  @IsArray()
  @IsUUID('all', { each: true })
  quickLinkIds?: string[];
}
