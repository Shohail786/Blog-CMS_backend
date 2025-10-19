import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsEnum,
  IsArray,
  IsBoolean,
  IsInt,
  IsDateString,
} from 'class-validator';
import { Transform } from 'class-transformer';

export class CreatePostDto {
  @ApiProperty({ example: 'The Future of AI in Healthcare' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({ example: 'future-of-ai-in-healthcare' })
  @IsString()
  @IsNotEmpty()
  url: string;

  @ApiPropertyOptional({
    type: 'string',
    format: 'binary',
    description: 'Optional featured image upload',
  })
  @IsOptional()
  featuredImage?: string;

  @ApiProperty({
    example: 'AI is transforming diagnostics, patient care, and research...',
  })
  @IsString()
  @IsNotEmpty()
  content: string;

  @ApiPropertyOptional({
    example: 'AI is changing healthcare forever...',
  })
  @IsOptional()
  @IsString()
  excerpt?: string;

  @ApiPropertyOptional({ example: 'Image Alt' })
  @IsString()
  @IsOptional()
  featuredImageAlt?: string;

  @ApiPropertyOptional({ example: 'Image Caption' })
  @IsString()
  @IsOptional()
  featuredImageCaption?: string;

  @ApiProperty({ enum: ['Published', 'Draft'], default: 'Draft' })
  @IsOptional()
  @IsEnum(['Published', 'Draft'])
  status?: 'Published' | 'Draft';

  @ApiProperty({
    example: ['ai', 'healthcare', 'technology'],
    type: [String],
  })
  @IsArray()
  @IsString({ each: true })
  @Transform(({ value }: { value: any }): string[] =>
    typeof value === 'string'
      ? value.split(',').map((v: string) => v.trim())
      : (value as string[]),
  )
  tags: string[];

  @ApiPropertyOptional({ example: 'HealthTech' })
  @IsOptional()
  @IsString()
  category?: string;

  @ApiPropertyOptional({ example: 'ai-healthcare' })
  @IsOptional()
  @IsString()
  slug?: string;

  @ApiPropertyOptional({ example: 'AI in Healthcare' })
  @IsOptional()
  @IsString()
  metaTitle?: string;

  @ApiPropertyOptional({
    example: 'Explore how AI is revolutionizing healthcare',
  })
  @IsOptional()
  @IsString()
  metaDescription?: string;

  @ApiPropertyOptional({
    example: ['AI', 'Healthcare', 'Future'],
    type: [String],
  })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  @Transform(({ value }: { value: any }): string[] =>
    typeof value === 'string'
      ? value.split(',').map((v: string) => v.trim())
      : (value as string[]),
  )
  keywords?: string[];

  @ApiPropertyOptional({ example: 5 })
  @IsOptional()
  @Transform(({ value }) => parseInt(String(value), 10))
  @IsInt()
  readingTime?: number;

  @ApiPropertyOptional({ example: true })
  @IsOptional()
  @Transform(({ value }) => value === 'true' || value === true)
  @IsBoolean()
  isFeatured?: boolean;

  @ApiPropertyOptional({
    example: '2025-10-10T12:00:00Z',
    description: 'Scheduled publish date',
  })
  @IsOptional()
  @IsDateString()
  publishDate?: Date;
}
