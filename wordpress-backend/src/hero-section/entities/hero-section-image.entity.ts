import {
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Unique,
} from 'typeorm';
import { HeroSection } from './hero-section.entity';
import { HeroImage } from './hero-image.entity';

@Entity('hero_section_images')
@Unique(['heroSection', 'heroImage'])
export class HeroSectionImage {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => HeroSection, (section) => section.heroSectionImages, {
    onDelete: 'CASCADE',
  })
  heroSection: HeroSection;

  @ManyToOne(() => HeroImage, (image) => image.heroSectionImages, {
    onDelete: 'CASCADE',
    eager: true,
  })
  heroImage: HeroImage;

  // Custom order for each image in a specific section
  @Column({ type: 'int', default: 0 })
  order: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
