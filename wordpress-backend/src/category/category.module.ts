import { Module } from '@nestjs/common';
import { Category } from './category.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CategoryService } from './category.service';
import { CategoryController } from './category.controller';
import { Post } from 'src/post/post.entity';
import { FileUploadService } from '../utils/file-upload.service';

@Module({
  imports: [TypeOrmModule.forFeature([Category, Post])],
  providers: [CategoryService, FileUploadService],
  controllers: [CategoryController],
  exports: [CategoryService, TypeOrmModule],
})
export class CategoryModule {}
