import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PostService } from './post.service';
import { PostController } from './post.controller';
import { Post } from './post.entity';
import { User } from 'src/user/user.entity';
import { FileUploadService } from '../utils/file-upload.service';
import { Category } from 'src/category/category.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Post, User, Category])],
  controllers: [PostController],
  providers: [PostService, FileUploadService],
  exports: [PostService], // useful if another module needs PostService
})
export class PostModule {}
