import {
  ConflictException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { Post } from './post.entity';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { RegisterUserEntity } from 'src/auth/auth.entity';
import { Category } from 'src/category/category.entity';

@Injectable()
export class PostService {
  constructor(
    @InjectRepository(Post)
    private readonly postRepository: Repository<Post>,

    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>,
  ) {}

  async create(
    createPostDto: CreatePostDto,
    user: RegisterUserEntity,
  ): Promise<Post> {
    // console.log('createPostDto: ', createPostDto);
    const { tags, keywords, categories, ...rest } = createPostDto;
    // Convert comma-separated string into array
    const tagsArray =
      typeof tags === 'string'
        ? (tags as string).split(',').map((t) => t.trim())
        : tags;
    const keywordsArray =
      typeof keywords === 'string'
        ? (keywords as string).split(',').map((k) => k.trim())
        : keywords;
    // Normalize categories (accepts either IDs or objects)
    let categoryEntities: Category[] = [];
    console.log('categories: ', categories);
    if (Array.isArray(categories) && categories.length > 0) {
      const categoryIds = categories.map((cat) =>
        typeof cat === 'string' ? cat : cat.id,
      );

      categoryEntities = await this.categoryRepository.findBy({
        id: In(categoryIds),
      });
    }

    const post = this.postRepository.create({
      ...rest,
      tags: tagsArray || [],
      keywords: keywordsArray || [],
      author: user, // ✅ link post to logged-in user
      categories: categoryEntities,
    });

    // const post = this.postRepository.create({
    //   ...createPostDto,
    //   author: user, // ✅ link post to logged-in user
    // });
    try {
      return await this.postRepository.save(post);
    } catch (err) {
      const error = err as { code?: string };
      if (error.code === '23505') {
        throw new ConflictException('Post URL already exists');
      }
      throw err;
    }
  }

  findAll(): Promise<Post[]> {
    // author is auto-loaded because eager: true
    return this.postRepository.find();
  }

  async findOne(id: string): Promise<Post> {
    const post = await this.postRepository.findOne({ where: { id } });
    if (!post) {
      throw new NotFoundException(`Post with ID ${id} not found`);
    }
    console.log('found post: ', post);
    return post;
  }

  async update(
    id: string,
    updatePostDto: UpdatePostDto,
    user: RegisterUserEntity,
  ): Promise<Post> {
    const post = await this.findOne(id);
    // console.log('post to update: ', post);
    // console.log(' updating the post: ', updatePostDto);
    if (post.author.id !== user.id) {
      throw new UnauthorizedException('You can only update your own posts');
    }
    const { tags, categories, ...rest } = updatePostDto;
    console.log('categories in update service: ', categories);
    console.log('type of categories: ', typeof categories);

    // Convert comma-separated string into array
    const tagsArray =
      typeof tags === 'string'
        ? (tags as string).split(',').map((t) => t.trim())
        : tags;

    let categoryEntities: Category[] = [];
    let categoryArray: Category[] = [];

    if (typeof categories === 'string') {
      try {
        categoryArray = JSON.parse(categories) as Category[];
      } catch {
        categoryArray = [];
      }
    } else if (Array.isArray(categories)) {
      categoryArray = categories;
    }

    if (categoryArray.length > 0) {
      const categoryIds = categoryArray.map((cat) =>
        typeof cat === 'string' ? cat : cat.id,
      );

      categoryEntities = await this.categoryRepository.findBy({
        id: In(categoryIds),
      });
    }
    post.categories = categoryEntities;

    // Then save
    post.tags = tagsArray || [];

    Object.assign(post, rest);
    return this.postRepository.save(post);
  }

  async remove(id: string, user: RegisterUserEntity): Promise<void> {
    const post = await this.findOne(id);
    if (post.author.id !== user.id) {
      throw new UnauthorizedException('You can only delete your own posts');
    }
    await this.postRepository.delete(id);
  }

  async getPostsByUser(userId: string) {
    return await this.postRepository.find({
      where: { author: { id: userId } },
      relations: ['author'],
      order: { createdAt: 'DESC' },
    });
  }
}
