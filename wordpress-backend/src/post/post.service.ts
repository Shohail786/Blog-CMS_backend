// import { Injectable } from '@nestjs/common';
// import { InjectRepository } from '@nestjs/typeorm';
// import { Repository } from 'typeorm';
// import { Post } from './post.entity';
// import { CreatePostDto } from './dto/create-post.dto';
// import { User } from '../user/user.entity';

// @Injectable()
// export class PostService {
//   constructor(
//     @InjectRepository(Post) private postRepo: Repository<Post>,
//     @InjectRepository(User) private userRepo: Repository<User>,
//   ) {}

//   async create(dto: CreatePostDto): Promise<Post> {
//     const author = await this.userRepo.findOne({
//       where: { id: +dto.authorId },
//     });
//     if (!author) {
//       throw new Error(`Author with id ${dto.authorId} not found`);
//     }

//     const post = this.postRepo.create({ ...dto, author });
//     return this.postRepo.save(post);
//   }

//   findAll(): Promise<Post[]> {
//     return this.postRepo.find({ relations: ['author'] });
//   }

//   findOne(id: number): Promise<Post> {
//     return this.postRepo.findOneOrFail({
//       where: { id },
//       relations: ['author'],
//     });
//   }
// }



import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Post } from './post.entity';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';

@Injectable()
export class PostService {
  constructor(
    @InjectRepository(Post)
    private postRepository: Repository<Post>,
  ) {}

  async create(createPostDto: CreatePostDto, userId: number): Promise<Post> {
    const post = this.postRepository.create({
      ...createPostDto,
      created_by: userId,
      updated_by: userId,
    });
    return this.postRepository.save(post);
  }

  findAll(): Promise<Post[]> {
    return this.postRepository.find();
  }

  async findOne(id: number): Promise<Post> {
    const post = await this.postRepository.findOneBy({ id });
    if (!post) {
      throw new NotFoundException(`Post with ID ${id} not found`);
    }
    return post;
  }

  async update(id: number, updatePostDto: UpdatePostDto, userId: number): Promise<Post> {
    const post = await this.findOne(id);
    Object.assign(post, updatePostDto);
    post.updated_by = userId;
    return this.postRepository.save(post);
  }

  async remove(id: number): Promise<void> {
    await this.postRepository.delete(id);
  }
}
