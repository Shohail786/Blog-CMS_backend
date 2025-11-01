import { Transform } from 'class-transformer';
import { IsString, IsBoolean, IsOptional, IsNumber } from 'class-validator';

const toNumber = ({ value }) => parseInt(value as string, 10);

export class CreateQuickLinkDto {
  @IsString()
  title: string;

  @IsString()
  link: string;

  @IsOptional()
  @IsBoolean()
  visible?: boolean;

  @IsOptional()
  @Transform(toNumber)
  @IsNumber()
  order?: number;
}
