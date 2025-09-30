// import { Module } from '@nestjs/common';
// import { TypeOrmModule } from '@nestjs/typeorm';
// import { Post } from './post.entity';
// import { User } from '../user/user.entity';
// import { PostService } from './post.service';
// import { PostController } from './post.controller';

// @Module({
//   imports: [TypeOrmModule.forFeature([Post, User])], // 👈 this line is crucial
//   controllers: [PostController],
//   providers: [PostService],
//   exports: [PostService], // 👈 export if other modules need it
// })
// export class PostModule {}



// import { Module } from '@nestjs/common';
// import { TypeOrmModule } from '@nestjs/typeorm';
// import { Post } from './post.entity';
// import { User } from '../user/user.entity';
// import { PostService } from './post.service';
// import { PostController } from './post.controller';

// @Module({
//   imports: [TypeOrmModule.forFeature([Post, User])],
//   controllers: [PostController],
//   providers: [PostService],
//   exports: [PostService],
// })
// export class PostModule {}



import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PostService } from './post.service';
import { PostController } from './post.controller';
import { Post } from './post.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Post])],
  controllers: [PostController],
  providers: [PostService],
})
export class PostModule {}
