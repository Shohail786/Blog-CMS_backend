import { Type } from 'class-transformer';
import {
  IsArray,
  IsBoolean,
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';

class HeroSectionImageDto {
  @IsString()
  imageId: string; // references an existing HeroImage

  @IsOptional()
  @IsNumber()
  order?: number;
}

export class CreateHeroSectionDto {
  @IsOptional()
  @IsBoolean()
  isVisible?: boolean;

  @IsOptional()
  @IsString()
  backgroundColor?: string;

  @IsOptional()
  @IsEnum(['left', 'center', 'right'])
  textAlignment?: 'left' | 'center' | 'right';

  @IsOptional()
  @IsBoolean()
  showButton?: boolean;

  @IsOptional()
  @IsString()
  buttonText?: string;

  @IsOptional()
  @IsString()
  buttonLink?: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => HeroSectionImageDto)
  images: HeroSectionImageDto[];
}
