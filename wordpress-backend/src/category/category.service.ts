import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from './category.entity';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

@Injectable()
export class CategoryService {
  constructor(
    @InjectRepository(Category)
    private readonly repo: Repository<Category>,
  ) {}

  async create(dto: CreateCategoryDto): Promise<Category> {
    const exists = await this.repo.findOne({ where: { name: dto.name } });
    if (exists) throw new BadRequestException('Category already exists');

    const category = this.repo.create(dto);
    return this.repo.save(category);
  }

  async findAll(): Promise<Category[]> {
    return this.repo.find({ order: { createdAt: 'DESC' } });
  }

  async findAllLite() {
    const rows = await this.repo.find({
      select: ['id', 'name', 'image'],
      order: { name: 'ASC' },
    });
    return rows.map((r) => ({
      value: r.id,
      label: r.name,
      image: r.image,
    }));
  }

  async findOne(id: string) {
    const category = await this.repo.findOne({ where: { id } });
    if (!category) throw new NotFoundException('Category not found');
    return category;
  }

  async update(id: string, dto: UpdateCategoryDto): Promise<Category> {
    const category = await this.findOne(id);
    Object.assign(category, dto);
    return this.repo.save(category);
  }

  async remove(id: string) {
    const cat = await this.findOne(id);
    await this.repo.remove(cat);
  }

  async findOneWithPosts(id: string) {
    return this.repo.findOne({
      where: { id },
      relations: ['posts'], // eager-load posts from Post module
    });
  }
}
