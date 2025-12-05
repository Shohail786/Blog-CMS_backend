import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { HeroSectionImage } from './hero-section-image.entity';

@Entity('hero_sections')
export class HeroSection {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ default: true })
  isVisible: boolean;

  @Column({ nullable: true })
  backgroundColor?: string;

  @Column({ default: 'center' })
  textAlignment: 'left' | 'center' | 'right';

  @Column({ default: true })
  showButton: boolean;

  @Column({ nullable: true })
  buttonText?: string;

  @Column({ nullable: true })
  buttonLink?: string;

  @OneToMany(() => HeroSectionImage, (hsi) => hsi.heroSection, {
    cascade: true,
    eager: true,
  })
  heroSectionImages: HeroSectionImage[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
