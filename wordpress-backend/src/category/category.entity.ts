import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToMany,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Post } from 'src/post/post.entity';

@Entity('categories')
export class Category {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'varchar', length: 100, unique: true })
  name: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  url: string;

  @Column({ type: 'varchar', length: 160, nullable: true })
  description?: string;

  // 🖼️ AWS S3 Image URL
  @Column({ type: 'text', nullable: true })
  image?: string;

  @Column({ type: 'varchar', length: 120, nullable: true })
  imageAlt?: string;

  @Column({ type: 'varchar', length: 160, nullable: true })
  imageCaption?: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @ManyToMany(() => Post, (post) => post.categories)
  posts?: Post[];
}
