import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { HeroSectionImage } from './hero-section-image.entity';

@Entity('hero_images')
export class HeroImage {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  imageUrl: string;

  @Column({ nullable: true })
  heading?: string;

  @Column({ nullable: true, type: 'text' })
  paragraph?: string;

  @Column({ default: true })
  showHeading: boolean;

  @Column({ default: true })
  showParagraph: boolean;

  @Column({ default: true })
  visible: boolean;

  @OneToMany(() => HeroSectionImage, (hsi) => hsi.heroImage)
  heroSectionImages: HeroSectionImage[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
