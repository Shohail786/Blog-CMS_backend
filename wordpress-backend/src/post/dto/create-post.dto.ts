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
import { Category } from 'src/category/category.entity';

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

  // @ApiPropertyOptional({ example: 'HealthTech' })
  // @IsOptional()
  // @IsString()
  // category?: string;

  @ApiPropertyOptional({
    example:
      '[{"id":"3c8538b8-2857-4039-9d97-5a325dc9aeb9","name":"Tech"},{"id":"6a9ee505-4969-44c6-b5b7-7455ea3be084","name":"AI"}]',
    type: 'string',
    description: 'Categories JSON string (Swagger limitation)',
  })
  @IsOptional()
  @IsArray()
  @Transform(({ value }: { value: any }) => {
    try {
      console.log('raw2 categories value in DTO: ', value);
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      const parsed = typeof value === 'string' ? JSON.parse(value) : value;
      console.log('parsed categories in DTO: ', parsed);
      console.log(
        'is array: ',
        Array.isArray(parsed),
        // eslint-disable-next-line @typescript-eslint/no-unsafe-return, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
        parsed.map((v) => Object.assign(new Category(), v)),
      );
      // eslint-disable-next-line @typescript-eslint/no-unsafe-return
      return Array.isArray(parsed)
        ? // eslint-disable-next-line @typescript-eslint/no-unsafe-return
          parsed.map((v) => Object.assign(new Category(), v))
        : [];
    } catch {
      return [];
    }
  })
  categories?: Category[];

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
