// import { Controller, Get, Post, Body, Param } from '@nestjs/common';
// import { PostService } from './post.service';
// import { CreatePostDto } from './dto/create-post.dto';
// import { Post as PostEntity } from './post.entity';

// @Controller('posts')
// export class PostController {
//   constructor(private readonly postService: PostService) {}

//   @Get()
//   getAll(): Promise<PostEntity[]> {
//     return this.postService.findAll();
//   }

//   @Get(':id')
//   getOne(@Param('id') id: number): Promise<PostEntity> {
//     return this.postService.findOne(+id);
//   }

//   @Post()
//   create(@Body() dto: CreatePostDto): Promise<PostEntity> {
//     return this.postService.create(dto);
//   }
// }




// import {
//   Controller,
//   Get,
//   Post,
//   Body,
//   Param,
//   Put,
//   ParseIntPipe,
// } from '@nestjs/common';
// import { PostService } from './post.service';
// import { CreatePostDto } from './dto/create-post.dto';
// import { UpdatePostDto } from './dto/update-post.dto';

// @Controller('api/posts')
// export class PostController {
//   constructor(private readonly postService: PostService) {}

//   // Mock user id for demo
//   private getUserId() {
//     return 101;
//   }

//   @Post()
//   create(@Body() createPostDto: CreatePostDto) {
//     const userId = this.getUserId();
//     return this.postService.create(createPostDto, userId);
//   }

//   @Get()
//   findAll() {
//     return this.postService.findAll();
//   }

//   @Get(':id')
//   findOne(@Param('id', ParseIntPipe) id: number) {
//     return this.postService.findOne(id);
//   }

//   @Put(':id')
//   update(
//     @Param('id', ParseIntPipe) id: number,
//     @Body() updatePostDto: UpdatePostDto,
//   ) {
//     const userId = this.getUserId();
//     return this.postService.update(id, updatePostDto, userId);
//   }
// }



// import {
//   Controller,
//   Get,
//   Post,
//   Body,
//   Param,
//   Put,
//   ParseIntPipe,
//   UploadedFile,
//   UseInterceptors,
// } from '@nestjs/common';
// import { FileInterceptor } from '@nestjs/platform-express';
// import { diskStorage } from 'multer';
// import { extname } from 'path';
// import type { Express } from 'express';

// import { PostService } from './post.service';
// import { CreatePostDto } from './dto/create-post.dto';
// import { UpdatePostDto } from './dto/update-post.dto';

// const storage = diskStorage({
//   destination: './uploads', // Make sure this folder exists
//   filename: (req, file, cb) => {
//     const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
//     const fileExtName = extname(file.originalname);
//     cb(null, `${uniqueSuffix}${fileExtName}`);
//   },
// });

// const imageFileFilter = (req: any, file: any, cb: any) => {
//   if (!file.mimetype.match(/^image\/(jpg|jpeg|png|gif)$/)) {
//     return cb(new Error('Only image files are allowed!'), false);
//   }
//   cb(null, true);
// };

// @Controller('api/posts')
// export class PostController {
//   constructor(private readonly postService: PostService) {}

//   // Mock user ID for now
//   private getUserId(): number {
//     return 101;
//   }

//   @Post()
//   @UseInterceptors(
//     FileInterceptor('post_cover_image', {
//       storage,
//       limits: { fileSize: 5 * 1024 * 1024 }, // Max file size: 5MB
//       fileFilter: imageFileFilter,
//     }),
//   )
//   async create(
//     @UploadedFile() file: Express.Multer.File

//     // @UploadedFile() file: Express.Multer.File,
//     @Body() createPostDto: CreatePostDto,
//   ) {
//     const userId = this.getUserId();

//     if (file) {
//       createPostDto.post_cover_image = `/uploads/${file.filename}`; // return accessible path
//     }

//     return this.postService.create(createPostDto, userId);
//   }

//   @Get()
//   findAll() {
//     return this.postService.findAll();
//   }

//   @Get(':id')
//   findOne(@Param('id', ParseIntPipe) id: number) {
//     return this.postService.findOne(id);
//   }

//   @Put(':id')
//   update(
//     @Param('id', ParseIntPipe) id: number,
//     @Body() updatePostDto: UpdatePostDto,
//   ) {
//     const userId = this.getUserId();
//     return this.postService.update(id, updatePostDto, userId);
//   }
// }




import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  ParseIntPipe,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import type { Express } from 'express'; // ✅ correct import

import { PostService } from './post.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';

const storage = diskStorage({
  destination: './uploads', // Make sure this folder exists
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const fileExtName = extname(file.originalname);
    cb(null, `${uniqueSuffix}${fileExtName}`);
  },
});

const imageFileFilter = (req: any, file: any, cb: any) => {
  if (!file.mimetype.match(/^image\/(jpg|jpeg|png|gif)$/)) {
    return cb(new Error('Only image files are allowed!'), false);
  }
  cb(null, true);
};

@Controller('api/posts')
export class PostController {
  constructor(private readonly postService: PostService) {}

  // Mock user ID for now
  private getUserId(): number {
    return 101;
  }

  @Post()
  @UseInterceptors(
    FileInterceptor('post_cover_image', {
      storage,
      limits: { fileSize: 5 * 1024 * 1024 }, // Max file size: 5MB
      fileFilter: imageFileFilter,
    }),
  )
  async create(
    @UploadedFile() file: Express.Multer.File, // ✅ add comma here
    @Body() createPostDto: CreatePostDto,
  ) {
    const userId = this.getUserId();

    if (file) {
      createPostDto.post_cover_image = `/uploads/${file.filename}`; // accessible path
    }

    return this.postService.create(createPostDto, userId);
  }

  @Get()
  findAll() {
    return this.postService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.postService.findOne(id);
  }

  @Put(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updatePostDto: UpdatePostDto,
  ) {
    const userId = this.getUserId();
    return this.postService.update(id, updatePostDto, userId);
  }
}
