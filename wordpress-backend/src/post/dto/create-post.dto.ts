// import { IsString } from 'class-validator';

// export class CreatePostDto {
//   @IsString()
//   title: string;

//   @IsString()
//   content: string;

//   @IsString()
//   authorId: string;
// }


// import { IsString, IsOptional, IsEnum, IsInt } from 'class-validator';

// export class CreatePostDto {
//   @IsString()
//   title: string;

//   @IsString()
//   url: string;

//   @IsString()
//   cover_image: string;

//   @IsString()
//   description: string;

//   @IsInt()
//   createdById: number;

//   @IsInt()
//   updatedById: number;

//   @IsOptional()
//   @IsEnum(['DRAFT', 'PUBLISHED'])
//   status?: 'DRAFT' | 'PUBLISHED';

//   // ... same for the rest if needed
// }




// import { IsString, IsNotEmpty, IsOptional, IsIn, IsObject, IsDateString } from 'class-validator';

// export class CreatePostDto {
//   @IsString()
//   @IsNotEmpty()
//   post_title: string;

//   @IsString()
//   @IsNotEmpty()
//   post_url: string;

//   @IsString()
//   @IsOptional()
//   post_cover_image?: string;

//   @IsString()
//   @IsNotEmpty()
//   description: string;

//   @IsString()
//   @IsOptional()
//   excerpt?: string;

//   @IsObject()
//   @IsOptional()
//   google_ads?: Record<string, any>;

//   @IsDateString()
//   @IsOptional()
//   publish_time?: string;

//   @IsIn(['draft', 'publish'])
//   @IsOptional()
//   status?: 'draft' | 'publish';

//   @IsObject()
//   @IsOptional()
//   seo?: Record<string, any>;
// }



import { IsString, IsOptional } from 'class-validator';

export class CreatePostDto {
  @IsString()
  post_title: string;

  @IsString()
  post_url: string;

  @IsOptional()
  @IsString()
  post_cover_image?: string; // will be set by uploaded file path

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  excerpt?: string;

  // add other fields as needed, e.g. seo fields, google_ads config, etc.
}
