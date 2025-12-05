import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { HeroSection } from './entities/hero-section.entity';
import { HeroImage } from './entities/hero-image.entity';
import { HeroSectionImage } from './entities/hero-section-image.entity';
import { CreateHeroSectionDto } from './dto/create-hero-section.dto';
import { UpdateHeroSectionDto } from './dto/update-hero-section.dto';
import { CreateHeroImageDto } from './dto/create-hero-image.dto';
import { UpdateHeroImageDto } from './dto/update-hero-image.dto';

@Injectable()
export class HeroSectionService {
  constructor(
    @InjectRepository(HeroSection)
    private readonly heroSectionRepo: Repository<HeroSection>,

    @InjectRepository(HeroImage)
    private readonly heroImageRepo: Repository<HeroImage>,

    @InjectRepository(HeroSectionImage)
    private readonly heroSectionImageRepo: Repository<HeroSectionImage>,
  ) {}

  // -------------------------
  // HERO SECTION METHODS
  // -------------------------
  async createHeroSection(dto: CreateHeroSectionDto) {
    const section = this.heroSectionRepo.create({
      isVisible: dto.isVisible,
      backgroundColor: dto.backgroundColor,
      textAlignment: dto.textAlignment,
      showButton: dto.showButton,
      buttonText: dto.buttonText,
      buttonLink: dto.buttonLink,
    });

    const savedSection = await this.heroSectionRepo.save(section);

    if (dto.images && dto.images.length > 0) {
      for (const img of dto.images) {
        await this.heroSectionImageRepo.save({
          heroSection: savedSection,
          heroImage: { id: img.imageId },
          order: img.order,
        });
      }
    }

    return savedSection;
  }

  async findAllHeroSections() {
    return this.heroSectionRepo.find({
      relations: ['heroSectionImages', 'heroSectionImages.heroImage'],
      order: { heroSectionImages: { order: 'ASC' } },
    });
  }

  async findOneHeroSection(id: string) {
    const section = await this.heroSectionRepo.findOne({
      where: { id },
      relations: ['heroSectionImages', 'heroSectionImages.heroImage'],
    });
    if (!section) throw new NotFoundException('Hero section not found');
    return section;
  }

  async updateHeroSection(id: string, dto: UpdateHeroSectionDto) {
    const section = await this.findOneHeroSection(id);
    Object.assign(section, dto);

    const updated = await this.heroSectionRepo.save(section);

    if (dto.images) {
      await this.heroSectionImageRepo.delete({ heroSection: { id } });
      for (const img of dto.images) {
        await this.heroSectionImageRepo.save({
          heroSection: updated,
          heroImage: { id: img.imageId },
          order: img.order,
        });
      }
    }

    return updated;
  }

  async removeHeroSection(id: string) {
    await this.findOneHeroSection(id);
    await this.heroSectionRepo.delete(id);
    return { message: 'Hero section deleted successfully.' };
  }

  // -------------------------
  // HERO IMAGE METHODS (Single Image Only)
  // -------------------------
  async createHeroImage(dto: CreateHeroImageDto, s3Url: string) {
    const image = this.heroImageRepo.create({
      imageUrl: s3Url,
      heading: dto.heading,
      paragraph: dto.paragraph,
      showHeading: dto.showHeading ?? true,
      showParagraph: dto.showParagraph ?? true,
      visible: dto.visible ?? true,
    });

    return this.heroImageRepo.save(image);
  }

  async getHeroImage(id: string) {
    const image = await this.heroImageRepo.findOne({ where: { id } });
    if (!image) throw new NotFoundException('Hero image not found');
    return image;
  }

  async updateHeroImage(id: string, dto: UpdateHeroImageDto) {
    const image = await this.getHeroImage(id);
    Object.assign(image, dto);
    return this.heroImageRepo.save(image);
  }

  async removeHeroImage(id: string) {
    await this.getHeroImage(id);
    await this.heroImageRepo.delete(id);
    return { message: 'Hero image deleted successfully.' };
  }
}
