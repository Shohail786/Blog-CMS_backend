import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HeroSectionService } from './hero-section.service';
import { HeroSectionController } from './hero-section.controller';
import { HeroSection } from './entities/hero-section.entity';
import { HeroImage } from './entities/hero-image.entity';
import { HeroSectionImage } from './entities/hero-section-image.entity';
import { FileUploadService } from 'src/utils/file-upload.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([HeroSection, HeroImage, HeroSectionImage]),
  ],
  controllers: [HeroSectionController],
  providers: [HeroSectionService, FileUploadService],
  exports: [HeroSectionService],
})
export class HeroSectionModule {}
