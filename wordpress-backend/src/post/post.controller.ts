import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Request,
  UseGuards,
  UseInterceptors,
  UploadedFile,
  ParseUUIDPipe,
  BadRequestException,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { PostService } from './post.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { imageFileFilter } from '../utils/file-upload.utils';
import { FileUploadService } from '../utils/file-upload.service';
import { JwtAuthGuard } from 'src/auth/jwt.guard';
import { RegisterUserEntity } from 'src/auth/auth.entity';
import {
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';

// ✅ Blog Post controller
@ApiTags('Posts')
@ApiBearerAuth() // 🔑 Adds "Authorize" button in Swagger
@Controller('api/posts')
export class PostController {
  constructor(
    private readonly postService: PostService,
    private readonly fileUploadService: FileUploadService,
  ) {}

  // ✅ Create post (only logged-in user can create)
  @UseGuards(JwtAuthGuard)
  @Post('blog')
  @ApiOperation({ summary: 'Create a new blog post' })
  @ApiConsumes('multipart/form-data') // 👈 Important for file upload
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        title: { type: 'string', example: 'The Future of AI in Healthcare' },
        url: { type: 'string', example: 'future-of-ai-in-healthcare' },
        content: {
          type: 'string',
          example: 'Artificial Intelligence is transforming healthcare...',
        },
        excerpt: {
          type: 'string',
          example: 'AI is changing the future of healthcare...',
        },
        categories: {
          type: 'string',
          example:
            '[{"id":"3c8538b8-2857-4039-9d97-5a325dc9aeb9","name":"Technology"},{"id":"6a9ee505-4969-44c6-b5b7-7455ea3be084","name":"Techn"}]',
        },
        tags: {
          type: 'array',
          items: { type: 'string' },
          example: ['ai', 'healthcare', 'technology'],
        },
        publishDate: {
          type: 'string',
          format: 'date-time',
          example: '2025-10-10T12:00:00Z',
        },
        status: {
          type: 'string',
          enum: ['Draft', 'Published'],
          example: 'Draft',
        },
        metaTitle: { type: 'string', example: 'AI in Healthcare' },
        metaDescription: {
          type: 'string',
          example: 'Explore how AI is revolutionizing healthcare',
        },
        keywords: {
          type: 'array',
          items: { type: 'string' },
          example: ['AI', 'Healthcare', 'Future'],
        },
        featuredImage: {
          type: 'string',
          format: 'binary',
          description: 'Upload blog cover image',
        },
        featuredImageAlt: {
          type: 'string',
          example: 'An illustrative image showing AI in healthcare',
        },
        featuredImageCaption: {
          type: 'string',
          example: 'AI transforming patient care',
        },
        viewCount: { type: 'integer', example: 0 },
        readingTime: { type: 'integer', example: 5 },
        isFeatured: { type: 'boolean', example: false },
      },
      required: ['title', 'url', 'content'],
    },
  })
  @UseInterceptors(
    FileInterceptor('featuredImage', {
      limits: { fileSize: 5 * 1024 * 1024 },
      fileFilter: imageFileFilter,
    }),
  )
  async create(
    @UploadedFile() file: Express.Multer.File,
    @Body() createPostDto: CreatePostDto,
    @Request() req: { user: RegisterUserEntity },
  ) {
    console.log('createPostDto in controller: ', createPostDto);
    if (file) {
      const s3Url = await this.fileUploadService.uploadToS3(file);
      createPostDto.featuredImage = s3Url;
    }

    return this.postService.create(createPostDto, req.user);
  }

  // @UseInterceptors(
  //   FileInterceptor('featuredImage', {
  //     storage,
  //     limits: { fileSize: 5 * 1024 * 1024 },
  //     fileFilter: imageFileFilter,
  //   }),
  // )
  // async create(
  //   @UploadedFile() file: Express.Multer.File,
  //   @Body() createPostDto: CreatePostDto,
  //   @Request() req: { user: RegisterUserEntity }, // ✅ logged-in user from JWT
  // ) {
  //   if (file) {
  //     createPostDto.featuredImage = `/uploads/${file.filename}`;
  //   }
  //   return this.postService.create(createPostDto, req.user);
  // }

  // ✅ Public - fetch all posts
  @Get('blog')
  findAll() {
    return this.postService.findAll();
  }

  // ✅ Public - fetch single post
  @Get('blog/:id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    // console.log('id of blog: ', id);
    return this.postService.findOne(id);
  }

  // ✅ Update post (only if logged-in user is the author)
  @UseGuards(JwtAuthGuard)
  @Put('blog/:id')
  @UseInterceptors(FileInterceptor('featuredImage'))
  async updateBlog(
    @Param('id') id: string,
    @UploadedFile() file: Express.Multer.File,
    @Body() body: any,
    @Request() req: { user: RegisterUserEntity },
  ) {
    try {
      let updatePostDto: UpdatePostDto;
      console.log('raw body in put controller: ', body);

      // ✅ 1️⃣ Handle FormData (multipart/form-data)
      if (typeof body === 'object' && !(body instanceof Buffer)) {
        updatePostDto = body as UpdatePostDto;
      }
      // ✅ 2️⃣ Handle JSON (application/json)
      else if (typeof body === 'string') {
        updatePostDto = JSON.parse(body) as UpdatePostDto;
      } else {
        throw new BadRequestException('Invalid request body');
      }

      // ✅ 3️⃣ Handle optional image file (upload to S3 if exists)
      if (file) {
        const imageUrl = await this.fileUploadService.uploadToS3(file);
        updatePostDto.featuredImage = imageUrl;
      }
      // console.log('body: ', body);
      // console.log('controller formContent: ', updatePostDto);
      return this.postService.update(id, updatePostDto, req.user);
    } catch (err) {
      console.error('Update blog error:', err);
      throw new BadRequestException('Failed to update blog');
    }
  }

  // @UseGuards(JwtAuthGuard)
  // @Put('blog/:id')
  // update(
  //   @Param('id', ParseUUIDPipe) id: string,
  //   @Body() updatePostDto: UpdatePostDto,
  //   @Request() req: { user: RegisterUserEntity },
  // ) {
  //   console.log('blog to update: ', id);
  //   console.log('controller formContent: ', updatePostDto);
  //   return this.postService.update(id, updatePostDto, req.user);
  // }

  // ✅ Delete post (only if logged-in user is the author)
  @UseGuards(JwtAuthGuard)
  @Delete('blog/:id')
  remove(
    @Param('id', ParseUUIDPipe) id: string,
    @Request() req: { user: RegisterUserEntity },
  ) {
    return this.postService.remove(id, req.user);
  }

  @UseGuards(JwtAuthGuard)
  @Get('my')
  @ApiBearerAuth()
  async getMyPosts(@Request() req: { user: RegisterUserEntity }) {
    const userId = req.user.id;
    return this.postService.getPostsByUser(userId);
  }

  @Post('upload-image')
  @UseInterceptors(FileInterceptor('file')) // 'file' is the FormData key from CKEditor
  async uploadEditorImage(@UploadedFile() file: Express.Multer.File) {
    try {
      if (!file) {
        throw new BadRequestException('No file uploaded');
      }
      // console.log('Received file:', file);

      // Upload the file to S3 using your existing service
      const imageUrl = await this.fileUploadService.uploadToS3(file);
      // console.log('Image uploaded to S3:', imageUrl);

      // Return the URL in CKEditor format
      return { url: imageUrl };
    } catch (err) {
      console.error('Editor image upload failed:', err);
      throw new BadRequestException('Failed to upload image');
    }
  }
}
