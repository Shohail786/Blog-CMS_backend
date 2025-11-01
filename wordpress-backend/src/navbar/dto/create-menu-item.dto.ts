import { Transform } from 'class-transformer';
import { IsString, IsBoolean, IsOptional, IsNumber } from 'class-validator';

const toNumber = ({ value }) => parseInt(value as string, 10);

export class CreateMenuItemDto {
  @IsString()
  title: string;

  @IsOptional()
  @IsString()
  link?: string;

  @IsOptional()
  @IsString()
  type?: string;

  @IsOptional()
  @IsBoolean()
  visible?: boolean;

  @IsOptional()
  @Transform(toNumber)
  @IsNumber()
  order?: number;
}
