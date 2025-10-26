import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  ManyToMany,
  JoinTable,
  CreateDateColumn,
  UpdateDateColumn,
  JoinColumn,
} from 'typeorm';

import { RegisterUserEntity } from 'src/auth/auth.entity';
import { Category } from 'src/category/category.entity';

@Entity('posts')
export class Post {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 255 })
  title: string;

  @Column({ type: 'varchar', length: 255, unique: true })
  url: string;

  @Column({ type: 'text', nullable: true })
  featuredImage?: string;

  // 🆕 Add new image metadata fields
  @Column({ type: 'varchar', length: 255, nullable: true })
  featuredImageAlt?: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  featuredImageCaption?: string;

  @Column({ type: 'text' })
  content: string;

  @Column({ type: 'text', nullable: true })
  excerpt?: string;

  @ManyToOne(() => RegisterUserEntity, (user) => user.posts, {
    eager: true,
    onDelete: 'SET NULL',
  })
  @JoinColumn({ name: 'user_id' })
  author: RegisterUserEntity;

  @Column({ type: 'varchar', length: 50, default: 'Draft' })
  status: 'Published' | 'Draft';

  @Column('text', { array: true, default: [] })
  tags: string[];

  // @Column({ type: 'varchar', length: 100, nullable: true })
  // category?: string;
  // ✅ Many-to-many relationship with categories

  @ManyToMany(() => Category, (category) => category.posts, {
    cascade: true,
    eager: true,
  })
  @JoinTable({
    name: 'post_categories',
    joinColumn: { name: 'post_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'category_id', referencedColumnName: 'id' },
  })
  categories: Category[];

  @Column({ type: 'varchar', length: 255, nullable: true })
  slug?: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  metaTitle?: string;

  @Column({ type: 'varchar', length: 160, nullable: true })
  metaDescription?: string;

  @Column('text', { array: true, default: [] })
  keywords?: string[];

  @Column({ type: 'int', default: 0 })
  readingTime?: number;

  @Column({ type: 'boolean', default: false })
  isFeatured?: boolean;

  @Column({ type: 'timestamp', nullable: true })
  publishDate?: Date;

  @UpdateDateColumn()
  lastUpdated: Date;

  @CreateDateColumn()
  createdAt: Date;

  @Column({ type: 'int', default: 0 })
  viewCount: number;
}
