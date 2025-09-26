import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Post } from './post.entity';
import { User } from '../user/user.entity';
import { PostService } from './post.service';
import { PostController } from './post.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Post, User])], // 👈 this line is crucial
  controllers: [PostController],
  providers: [PostService],
  exports: [PostService], // 👈 export if other modules need it
})
export class PostModule {}
