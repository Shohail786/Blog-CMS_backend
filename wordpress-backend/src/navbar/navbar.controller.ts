import {
  Controller,
  Get,
  Post,
  Patch,
  Param,
  Body,
  UseInterceptors,
  UploadedFile,
  BadRequestException,
  NotFoundException,
  Delete,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiBody, ApiConsumes, ApiTags } from '@nestjs/swagger';
import { NavbarService } from './navbar.service';
import { FileUploadService } from 'src/utils/file-upload.service';
import { CreateNavbarDto } from './dto/create-navbar.dto';
import { UpdateNavbarDto } from './dto/update-navbar.dto';
import { CreateMenuItemDto } from './dto/create-menu-item.dto';
import { CategoryService } from '../category/category.service';
import { CreateQuickLinkDto } from './dto/create-quick-link.dto';
import { UpdateQuickLinkDto } from './dto/update-quick-link.dto';

@ApiTags('Navbar')
@Controller('header')
export class NavbarController {
  constructor(
    private readonly navbarService: NavbarService,
    private readonly categoryService: CategoryService,
    private readonly fileUploadService: FileUploadService,
  ) {}

  // ✅ 1️⃣ Get all navbars
  @Get('navbar')
  async getAllNavbars() {
    return await this.navbarService.getAllNavbars();
  }

  @Get('navbarWithPosts')
  async getAllNavbarsWithPosts() {
    return await this.navbarService.getAllNavbarsWithPosts();
  }

  /**
   * 🟢 Get full Navbar configuration (with menu items, categories, blogs, etc.)
   */
  // ✅ Fetch Navbar with nested categories + posts
  @Get('navbar/:id')
  async getNavbarById(@Param('id') id: string) {
    const navbar = await this.navbarService.getNavbarById(id);
    if (!navbar) throw new NotFoundException('Navbar not found');

    // Replace plain category references with full category + post data
    const categoriesWithPosts = await Promise.all(
      navbar.categories.map(async (category) => {
        const fullCategory = await this.categoryService.findOneWithPosts(
          category.id,
        );
        if (!navbar.showPosts && fullCategory) {
          fullCategory.posts = [];
        }
        return fullCategory;
      }),
    );

    return {
      ...navbar,
      categories: categoriesWithPosts,
    };
  }

  /**
   * 🟢 Create Navbar — supports optional logo image upload
   */
  @Post('navbar')
  @UseInterceptors(FileInterceptor('logo'))
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        logo: {
          type: 'string',
          format: 'binary',
          description: 'Logo image file (optional)',
        },
        logoTitle: {
          type: 'string',
          example: 'Ernes.ai',
          description: 'Alt text or title for the logo',
        },
        themeColor: {
          type: 'string',
          example: '#FF4E00',
          description: 'Theme color used across navbar',
        },
        showLogo: { type: 'boolean', example: true },
        showQuickLinks: { type: 'boolean', example: true },
        showMenuItems: { type: 'boolean', example: true },
        showCategories: { type: 'boolean', example: true },
        showPosts: {
          type: 'boolean',
          example: true,
          description: 'Toggle to show or hide posts within categories',
        },
        categoryIds: {
          type: 'array',
          items: { type: 'string', format: 'uuid' },
          example: ['c1f5b567-49a0-4b5d-b24f-7647bdbb39f1'],
          description: 'Existing category IDs to attach',
        },
        menuItemIds: {
          type: 'array',
          items: { type: 'string', format: 'uuid' },
          example: ['d2a5f567-49a0-4b5d-b24f-7647bdbb12a3'],
          description: 'Existing menu item IDs to link',
        },
        quickLinkIds: {
          type: 'array',
          items: { type: 'string', format: 'uuid' },
          example: ['e3a5f567-49a0-4b5d-b24f-7647bdbb67c9'],
          description: 'Existing quick link IDs to link',
        },
      },
    },
  })
  async createNavbar(
    @UploadedFile() file: Express.Multer.File,
    @Body() dto: CreateNavbarDto,
  ) {
    try {
      if (file) {
        const s3Url = await this.fileUploadService.uploadToS3(file);
        dto.logoUrl = s3Url;
      }
      return this.navbarService.createNavbar(dto);
    } catch (err) {
      throw new BadRequestException('Failed to create navbar: ' + err);
    }
  }

  /**
   * 🟡 Update Navbar — can replace logo if new file provided
   */
  @Patch('navbar/:id')
  @UseInterceptors(FileInterceptor('logo'))
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        logo: {
          type: 'string',
          format: 'binary',
          description: 'Logo image file (optional)',
        },
        logoTitle: {
          type: 'string',
          example: 'Ernes.ai',
          description: 'Alt text or title for the logo',
        },
        themeColor: {
          type: 'string',
          example: '#FF4E00',
          description: 'Theme color used across navbar',
        },
        showLogo: { type: 'boolean', example: true },
        showQuickLinks: { type: 'boolean', example: true },
        showMenuItems: { type: 'boolean', example: true },
        showCategories: { type: 'boolean', example: true },
        showPosts: {
          type: 'boolean',
          example: true,
          description: 'Toggle to show or hide posts within categories',
        },
        categoryIds: {
          type: 'array',
          items: { type: 'string', format: 'uuid' },
          example: ['c1f5b567-49a0-4b5d-b24f-7647bdbb39f1'],
          description: 'Existing category IDs to attach',
        },
        menuItemIds: {
          type: 'array',
          items: { type: 'string', format: 'uuid' },
          example: ['d2a5f567-49a0-4b5d-b24f-7647bdbb12a3'],
          description: 'Existing menu item IDs to link',
        },
        quickLinkIds: {
          type: 'array',
          items: { type: 'string', format: 'uuid' },
          example: ['e3a5f567-49a0-4b5d-b24f-7647bdbb67c9'],
          description: 'Existing quick link IDs to link',
        },
      },
    },
  })
  async updateNavbar(
    @Param('id') id: string,
    @UploadedFile() file: Express.Multer.File,
    @Body() dto: UpdateNavbarDto,
  ) {
    try {
      if (file) {
        const s3Url = await this.fileUploadService.uploadToS3(file);
        dto.logoUrl = s3Url;
      }
      return this.navbarService.updateNavbar(id, dto);
    } catch (err) {
      throw new BadRequestException('Failed to update navbar: ' + err);
    }
  }

  @Get('menu-items')
  async getAllMenuItems() {
    return this.navbarService.getAllMenuItems();
  }

  @Get('menu-items/:id')
  async getMenuItemById(@Param('id') id: string) {
    const menuItem = await this.navbarService.getMenuItemById(id);
    if (!menuItem)
      throw new NotFoundException(`Menu item with ID ${id} not found`);
    return menuItem;
  }

  /**
   * 🟣 Add Menu Item to Navbar
   */
  @Post('menu-items')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        title: { type: 'string', example: 'Home' },
        link: { type: 'string', example: '/home' },
        type: { type: 'string', example: 'internal' },
        visible: { type: 'boolean', example: true },
        order: { type: 'number', example: 1 },
      },
      required: ['title'],
    },
  })
  addMenuItem(@Body() dto: CreateMenuItemDto) {
    return this.navbarService.addMenuItem(dto);
  }

  /**
   * 🟣 Update Menu Item
   */
  @Patch('menu-items/:menuItemId')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        title: { type: 'string', example: 'Home' },
        link: { type: 'string', example: '/home' },
        type: { type: 'string', example: 'internal' },
        visible: { type: 'boolean', example: true },
        order: { type: 'number', example: 1 },
      },
      required: ['title'],
    },
  })
  updateMenuItem(
    @Param('menuItemId') menuItemId: string,
    @Body() dto: Partial<CreateMenuItemDto>,
  ) {
    return this.navbarService.updateMenuItem(menuItemId, dto);
  }

  // --- Quick Links CRUD ---
  @Get('quick-links')
  async getAllQuickLinks() {
    return this.navbarService.getAllQuickLinks();
  }

  @Get('quick-links/:id')
  async getQuickLinkById(@Param('id') id: string) {
    const quickLink = await this.navbarService.getQuickLinkById(id);
    if (!quickLink)
      throw new NotFoundException(`Quick link with ID ${id} not found`);
    return quickLink;
  }

  @Post('quick-links')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        title: { type: 'string', example: 'Privacy Policy' },
        link: { type: 'string', example: '/privacy-policy' },
        visible: { type: 'boolean', example: true },
        order: { type: 'number', example: 2 },
      },
      required: ['title', 'link'],
    },
  })
  addQuickLink(@Body() dto: CreateQuickLinkDto) {
    return this.navbarService.addQuickLink(dto);
  }

  @Patch('quick-links/:linkId')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        title: { type: 'string', example: 'Privacy Policy' },
        link: { type: 'string', example: '/privacy-policy' },
        visible: { type: 'boolean', example: true },
        order: { type: 'number', example: 2 },
      },
      required: ['title', 'link'],
    },
  })
  updateQuickLink(
    @Param('linkId') linkId: string,
    @Body() dto: UpdateQuickLinkDto,
  ) {
    return this.navbarService.updateQuickLink(linkId, dto);
  }

  // @Patch('menu-item/:id/menu-items/reorder')
  // reorderMenuItems(
  //   @Param('id') id: string,
  //   @Body() body: { orderedIds: string[] },
  // ) {
  //   return this.navbarService.reorderMenuItems(id, body.orderedIds);
  // }

  // --- Deletions ---
  @Delete('navbar/:id')
  deleteNavbar(@Param('id') id: string) {
    return this.navbarService.deleteNavbar(id);
  }

  @Delete('menu-items/:id')
  deleteMenuItem(@Param('id') id: string) {
    return this.navbarService.deleteMenuItem(id);
  }

  @Patch('menu-items/:menuItemId/toggle-visibility')
  toggleMenuItemVisibility(@Param('menuItemId') menuItemId: string) {
    return this.navbarService.toggleMenuItemVisibility(menuItemId);
  }

  @Patch('quick-links/:linkId/toggle-visibility')
  toggleQuickLinkVisibility(@Param('linkId') linkId: string) {
    return this.navbarService.toggleQuickLinkVisibility(linkId);
  }

  @Delete('quick-links/:id')
  deleteQuickLink(@Param('id') id: string) {
    return this.navbarService.deleteQuickLink(id);
  }

  @Patch('post/:id/toggle-posts')
  async togglePostsVisibility(@Param('id') id: string) {
    return this.navbarService.togglePostsVisibility(id);
  }
  @Patch('category/:id/toggle-categories')
  async toggleCategoriesVisibility(@Param('id') id: string) {
    return this.navbarService.toggleCategoriesVisibility(id);
  }

  @Post('category/:id/categories')
  async assignCategories(
    @Param('id') id: string,
    @Body() body: { categoryIds: string[] },
  ) {
    return this.navbarService.assignCategories(id, body.categoryIds);
  }
}
