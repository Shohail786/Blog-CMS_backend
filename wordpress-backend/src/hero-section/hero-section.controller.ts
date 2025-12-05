import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  UploadedFile,
  UseInterceptors,
  BadRequestException,
  ParseUUIDPipe,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { HeroSectionService } from './hero-section.service';
import { CreateHeroSectionDto } from './dto/create-hero-section.dto';
import { UpdateHeroSectionDto } from './dto/update-hero-section.dto';
import { CreateHeroImageDto } from './dto/create-hero-image.dto';
import { UpdateHeroImageDto } from './dto/update-hero-image.dto';
import { imageFileFilter } from '../utils/file-upload.utils';
import { FileUploadService } from '../utils/file-upload.service';
@Controller('hero-section')
export class HeroSectionController {
  constructor(
    private readonly heroSectionService: HeroSectionService,
    private readonly fileUploadService: FileUploadService,
  ) {}

  // -------------------------
  // HERO SECTION CRUD
  // -------------------------
  @Post()
  async createHeroSection(@Body() dto: CreateHeroSectionDto) {
    return this.heroSectionService.createHeroSection(dto);
  }

  @Get()
  async findAllHeroSections() {
    return this.heroSectionService.findAllHeroSections();
  }

  @Get(':id')
  async findOneHeroSection(@Param('id', ParseUUIDPipe) id: string) {
    return this.heroSectionService.findOneHeroSection(id);
  }

  @Put(':id')
  async updateHeroSection(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateHeroSectionDto,
  ) {
    return this.heroSectionService.updateHeroSection(id, dto);
  }

  @Delete(':id')
  async removeHeroSection(@Param('id', ParseUUIDPipe) id: string) {
    return this.heroSectionService.removeHeroSection(id);
  }

  // -------------------------
  // HERO IMAGE CRUD (Single Image per Record)
  // -------------------------
  @Post('/hero-image')
  @UseInterceptors(
    FileInterceptor('image', {
      limits: { fileSize: 10 * 1024 * 1024 }, // 10 MB
      fileFilter: imageFileFilter,
    }),
  )
  async createHeroImage(
    @UploadedFile() file: Express.Multer.File,
    @Body() dto: CreateHeroImageDto,
  ) {
    if (!file) throw new BadRequestException('Image file is required.');

    const s3Url = await this.fileUploadService.uploadToS3(file);
    return this.heroSectionService.createHeroImage(dto, s3Url);
  }

  @Get('/hero-image/:id')
  async getHeroImage(@Param('id', ParseUUIDPipe) id: string) {
    return this.heroSectionService.getHeroImage(id);
  }

  @Put('/hero-image/:id')
  async updateHeroImage(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateHeroImageDto,
  ) {
    return this.heroSectionService.updateHeroImage(id, dto);
  }

  @Delete('/hero-image/:id')
  async removeHeroImage(@Param('id', ParseUUIDPipe) id: string) {
    return this.heroSectionService.removeHeroImage(id);
  }
}
