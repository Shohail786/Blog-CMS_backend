import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { PostService } from './post.service';
import { CreatePostDto } from './dto/create-post.dto';
import { Post as PostEntity } from './post.entity';

@Controller('posts')
export class PostController {
  constructor(private readonly postService: PostService) {}

  @Get()
  getAll(): Promise<PostEntity[]> {
    return this.postService.findAll();
  }

  @Get(':id')
  getOne(@Param('id') id: number): Promise<PostEntity> {
    return this.postService.findOne(+id);
  }

  @Post()
  create(@Body() dto: CreatePostDto): Promise<PostEntity> {
    return this.postService.create(dto);
  }
}
