import { IsOptional, IsString, IsBoolean } from 'class-validator';

export class CreateHeroImageDto {
  @IsOptional()
  @IsString()
  heading?: string;

  @IsOptional()
  @IsString()
  paragraph?: string;

  @IsOptional()
  @IsBoolean()
  showHeading?: boolean;

  @IsOptional()
  @IsBoolean()
  showParagraph?: boolean;

  @IsOptional()
  @IsBoolean()
  visible?: boolean;
}
