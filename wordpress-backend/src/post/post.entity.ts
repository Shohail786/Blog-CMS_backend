// import {
//   Entity,
//   PrimaryGeneratedColumn,
//   Column,
//   ManyToOne,
//   CreateDateColumn,
//   UpdateDateColumn,
// } from 'typeorm';
// import { User } from '../user/user.entity';

// @Entity()
// export class Post {
//   @PrimaryGeneratedColumn()
//   id: number;

//   @Column()
//   title: string;

//   @Column({ unique: true })
//   url: string;

//   @Column()
//   cover_image: string;

//   @Column('text')
//   description: string;

//   @Column({ nullable: true })
//   excerpt?: string;

//   @Column({ nullable: true })
//   google_ads_config?: string;

//   @Column({
//     type: 'enum',
//     enum: ['DRAFT', 'PUBLISHED'],
//     default: 'DRAFT',
//   })
//   status: 'DRAFT' | 'PUBLISHED';

//   @CreateDateColumn()
//   created_at: Date;

//   @UpdateDateColumn()
//   updated_at: Date;

//   @Column({ nullable: true })
//   publish_time?: Date;

//   @ManyToOne(() => User)
//   created_by: User;

//   @ManyToOne(() => User)
//   updated_by: User;

//   // SEO Fields
//   @Column({ nullable: true })
//   page_title?: string;

//   @Column({ nullable: true })
//   page_description?: string;

//   @Column({ nullable: true })
//   page_canonical_url?: string;

//   @Column({ nullable: true })
//   keywords?: string;

//   @Column({ nullable: true })
//   page_og_title?: string;

//   @Column({ nullable: true })
//   page_og_description?: string;

//   @Column({ nullable: true })
//   page_og_url?: string;

//   @Column({ nullable: true })
//   twitter_title?: string;

//   @Column({ nullable: true })
//   twitter_description?: string;

//   @Column({ nullable: true })
//   twitter_image?: string;

//   @Column({ nullable: true })
//   twitter_image_alt?: string;

//   @Column({ type: 'timestamp', nullable: true })
//   article_modified_time?: Date;

//   @Column({ type: 'timestamp', nullable: true })
//   article_published_time?: Date;
// }





// import {
//   Entity,
//   PrimaryGeneratedColumn,
//   Column,
//   CreateDateColumn,
//   UpdateDateColumn,
// } from 'typeorm';

// @Entity()
// export class Post {
//   @PrimaryGeneratedColumn()
//   id: number;

//   @Column()
//   post_title: string;

//   @Column({ unique: true })
//   post_url: string;

//   @Column({ nullable: true })
//   post_cover_image: string;

//   @Column('text')
//   description: string;

//   @Column({ nullable: true })
//   excerpt: string;

//   @Column('jsonb', { nullable: true })
//   google_ads: Record<string, any>;

//   @Column()
//   created_by: number;

//   @Column()
//   updated_by: number;

//   @Column({ type: 'timestamp', nullable: true })
//   publish_time: Date;

//   @Column({ default: 'draft' })
//   status: 'draft' | 'publish';

//   @Column('jsonb', { nullable: true })
//   seo: Record<string, any>;

//   @CreateDateColumn()
//   created_at: Date;

//   @UpdateDateColumn()
//   updated_at: Date;
// }



import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
} from 'typeorm';
import { User } from '../user/user.entity';

@Entity()
export class Post {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  post_title: string;

  @Column({ unique: true })
  post_url: string;

  @Column({ nullable: true })
  post_cover_image: string;

  @Column('text')
  description: string;

  @Column({ nullable: true })
  excerpt: string;

  @Column('jsonb', { nullable: true })
  google_ads: Record<string, any>;

  @Column()
  created_by: number;

  @Column()
  updated_by: number;

  @Column({ type: 'timestamp', nullable: true })
  publish_time: Date;

  @Column({ default: 'draft' })
  status: 'draft' | 'publish';

  @Column('jsonb', { nullable: true })
  seo: Record<string, any>;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  // ✅ Add relation to User
  @ManyToOne(() => User, (user) => user.posts)
  author: User;
}
