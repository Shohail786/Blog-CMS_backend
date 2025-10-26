import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateCategoryDto {
  @ApiProperty({ example: 'Technology', maxLength: 100 })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name: string;

  @ApiProperty({ example: 'future-of-ai-in-healthcare' })
  @IsString()
  @IsOptional()
  url: string;

  @ApiPropertyOptional({ example: 'Articles about tech trends' })
  @IsOptional()
  @IsString()
  @MaxLength(160)
  description?: string;

  @ApiPropertyOptional({
    type: 'string',
    format: 'binary',
    description: 'Optional featured image upload',
  })
  @IsOptional()
  image?: string;

  @ApiPropertyOptional({ example: 'Tech gadgets on desk' })
  @IsOptional()
  @IsString()
  @MaxLength(120)
  imageAlt?: string;

  @ApiPropertyOptional({ example: 'Modern tech workspace' })
  @IsOptional()
  @IsString()
  @MaxLength(160)
  imageCaption?: string;
}
