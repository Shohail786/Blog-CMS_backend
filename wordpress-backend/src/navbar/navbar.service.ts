import {
  Injectable,
  NotFoundException,
  // BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { Navbar } from './entities/navbar.entity';
import { MenuItem } from './entities/menu-item.entity';
import { QuickLink } from './entities/quick-link.entity';
import { Category } from 'src/category/category.entity';
import { CreateNavbarDto } from './dto/create-navbar.dto';
import { UpdateNavbarDto } from './dto/update-navbar.dto';
import { CreateMenuItemDto } from './dto/create-menu-item.dto';
import { CreateQuickLinkDto } from './dto/create-quick-link.dto';
// import { NavbarMenuItem } from './entities/navbar-menu-item.entity';
// import { NavbarQuickLink } from './entities/navbar-quick-link.entity';
@Injectable()
export class NavbarService {
  constructor(
    @InjectRepository(Navbar) private readonly navbarRepo: Repository<Navbar>,
    @InjectRepository(MenuItem)
    private readonly menuItemRepo: Repository<MenuItem>,
    @InjectRepository(QuickLink)
    private readonly quickLinkRepo: Repository<QuickLink>,
    @InjectRepository(Category)
    private readonly categoryRepo: Repository<Category>,
    // @InjectRepository(NavbarMenuItem)
    // private readonly navbarMenuItemRepo: Repository<NavbarMenuItem>,
    // @InjectRepository(NavbarQuickLink)
    // private readonly navbarQuickLinkRepo: Repository<NavbarQuickLink>,
  ) {}

  async getAllNavbars(): Promise<Navbar[]> {
    return this.navbarRepo.find({
      relations: ['menuItems', 'quickLinks', 'categories'],
    });
  }

  async getAllNavbarsWithPosts(): Promise<Navbar[]> {
    return this.navbarRepo.find({
      relations: ['menuItems', 'quickLinks', 'categories', 'categories.posts'],
    });
  }

  // ---------------------------
  // Navbar CRUD & fetch

  // ---------------------------
  // ✅ Get single navbar by ID (with deep relations)
  // ✅ Get single navbar by ID (with deep relations)
  // async getNavbarById(id: string): Promise<Navbar> {
  //   const navbar = await this.navbarRepo.findOne({
  //     where: { id },
  //     relations: ['menuItems', 'quickLinks', 'categories', 'categories.posts'],
  //   });

  //   if (!navbar) {
  //     throw new NotFoundException(`Navbar with id ${id} not found`);
  //   }

  //   return navbar;
  // }
  async getNavbarById(id: string): Promise<Navbar> {
    const navbar = await this.navbarRepo.findOne({
      where: { id },
      relations: ['menuItems', 'quickLinks', 'categories', 'categories.posts'],
    });

    if (!navbar) {
      throw new NotFoundException(`Navbar with id ${id} not found`);
    }

    // ✅ Reorder relations using stored ID arrays
    if (navbar.menuItems && navbar.menuItemIds?.length) {
      navbar.menuItems = navbar.menuItemIds
        .map((id) => navbar.menuItems.find((m) => m.id === id && m.visible))
        .filter((i): i is MenuItem => !!i);
    }

    if (navbar.quickLinks && navbar.quickLinkIds?.length) {
      navbar.quickLinks = navbar.quickLinkIds
        .map((id) => navbar.quickLinks.find((q) => q.id === id && q.visible))
        .filter((i): i is QuickLink => !!i);
    }

    if (navbar.categories && navbar.categoryIds?.length) {
      navbar.categories = navbar.categoryIds
        .map((id) => navbar.categories.find((c) => c.id === id))
        .filter((i): i is Category => !!i);
    }

    return navbar;
  }

  async createNavbar(dto: CreateNavbarDto): Promise<Navbar> {
    // console.log('create navbar dto: ', dto);
    const navbar = this.navbarRepo.create({
      logoUrl: dto.logoUrl ?? null,
      logoTitle: dto.logoTitle ?? null,
      themeColor: dto.themeColor ?? '#ffffff',
      showLogo: dto.showLogo ?? true,
      showCategories: dto.showCategories ?? true,
      showMenuItems: dto.showMenuItems ?? true,
      showQuickLinks: dto.showQuickLinks ?? true,
      showPosts: dto.showPosts ?? true,
    } as Partial<Navbar>);

    // 🔹 Link categories
    if (dto.categoryIds?.length) {
      navbar.categoryIds = dto.categoryIds;
      navbar.categories = await this.categoryRepo.findBy({
        id: In(dto.categoryIds),
      });
    }

    // 🔹 Link menu items
    if (dto.menuItemIds?.length) {
      navbar.menuItemIds = dto.menuItemIds;
      navbar.menuItems = await this.menuItemRepo.findBy({
        id: In(dto.menuItemIds),
      });
    }

    // 🔹 Link quick links
    if (dto.quickLinkIds?.length) {
      navbar.quickLinkIds = dto.quickLinkIds;
      navbar.quickLinks = await this.quickLinkRepo.findBy({
        id: In(dto.quickLinkIds),
      });
    }

    return this.navbarRepo.save(navbar);
  }

  async updateNavbar(id: string, dto: UpdateNavbarDto): Promise<Navbar> {
    // console.log('update navbar dto: ', dto);
    const navbar = await this.navbarRepo.findOne({ where: { id } });
    if (!navbar) throw new NotFoundException('Navbar not found');
    Object.assign(navbar, dto);

    // 🔹 Reassign menu items if IDs passed

    // if (dto.menuItemIds) {
    //   const menuItems = await this.menuItemRepo.findBy({
    //     id: In(dto.menuItemIds),
    //   });
    //   navbar.menuItems = menuItems;
    // }

    if (dto.menuItemIds?.length) {
      navbar.menuItemIds = dto.menuItemIds;
      const items = await this.menuItemRepo.findBy({ id: In(dto.menuItemIds) });
      // ✅ Reorder based on the incoming order
      navbar.menuItems = dto.menuItemIds
        .map((id) => items.find((i) => i.id === id))
        .filter((i): i is MenuItem => !!i);
    }

    // 🔹 Reassign quick links if IDs passed

    // if (dto.quickLinkIds) {
    //   const quickLinks = await this.quickLinkRepo.findBy({
    //     id: In(dto.quickLinkIds),
    //   });
    //   navbar.quickLinks = quickLinks;
    // }

    if (dto.quickLinkIds?.length) {
      navbar.quickLinkIds = dto.quickLinkIds;
      const items = await this.quickLinkRepo.findBy({
        id: In(dto.quickLinkIds),
      });
      navbar.quickLinks = dto.quickLinkIds
        .map((id) => items.find((i) => i.id === id))
        .filter((i): i is QuickLink => !!i);
    }

    // 🔹 Reassign categories if IDs passed
    // if (dto.categoryIds) {
    //   const categories = await this.categoryRepo.findBy({
    //     id: In(dto.categoryIds),
    //   });
    //   navbar.categories = categories;
    // }

    if (dto.categoryIds?.length) {
      navbar.categoryIds = dto.categoryIds;
      const items = await this.categoryRepo.findBy({ id: In(dto.categoryIds) });
      navbar.categories = dto.categoryIds
        .map((id) => items.find((i) => i.id === id))
        .filter((i): i is Category => !!i);
    }

    // console.log('updated navbar: ', navbar);

    return this.navbarRepo.save(navbar);
  }

  async deleteNavbar(id: string): Promise<void> {
    const navbar = await this.navbarRepo.findOne({ where: { id } });
    if (!navbar) throw new NotFoundException('Navbar not found');
    await this.navbarRepo.remove(navbar);
  }

  // ---------------------------
  // Menu Items
  // ---------------------------
  // --- MENU ITEMS ---
  async getAllMenuItems() {
    return this.menuItemRepo.find({
      order: { createdAt: 'DESC' },
    });
  }

  async getMenuItemById(id: string) {
    return this.menuItemRepo.findOne({
      where: { id },
      relations: ['navbars'],
    });
  }

  // async attachMenuItems(navbarId: string, menuItemIds: string[]) {
  //   const navbar = await this.navbarRepo.findOne({ where: { id: navbarId } });
  //   if (!navbar) throw new NotFoundException('Navbar not found');

  //   const menuItems = await this.menuItemRepo.findBy({ id: In(menuItemIds) });

  //   // Find current max order
  //   const current = await this.navbarMenuItemRepo.find({
  //     where: { navbar: { id: navbarId } },
  //     order: { order: 'DESC' },
  //   });
  //   let nextOrder = current.length ? current[0].order + 1 : 1;

  //   const newMappings = menuItems.map((menuItem) =>
  //     this.navbarMenuItemRepo.create({
  //       navbar,
  //       menuItem,
  //       order: nextOrder++,
  //     }),
  //   );

  //   await this.navbarMenuItemRepo.save(newMappings);
  //   return this.navbarRepo.findOne({
  //     where: { id: navbarId },
  //     relations: ['menuItems'],
  //   });
  // }

  async detachMenuItem(navbarId: string, menuItemId: string) {
    const navbar = await this.navbarRepo.findOne({
      where: { id: navbarId },
      relations: ['menuItems'],
    });
    if (!navbar) throw new NotFoundException('Navbar not found');
    navbar.menuItems = navbar.menuItems.filter((mi) => mi.id !== menuItemId);
    return this.navbarRepo.save(navbar);
  }

  async addMenuItem(dto: CreateMenuItemDto): Promise<MenuItem> {
    try {
      const maxOrderResult = await this.menuItemRepo
        .createQueryBuilder('menuItem')
        .select('MAX(menuItem.order)', 'max')
        .getRawOne<{ max: number }>(); // 👈 Correctly typed

      const nextOrder = (maxOrderResult?.max ?? 0) + 1;
      // console.log('dtoOrder: ', typeof dto.order);
      if (dto.order) {
        if (typeof dto.order === 'string') {
          dto.order = parseInt(dto.order);
        }
      }
      const menuItem = this.menuItemRepo.create({
        ...dto,
        order: dto.order ?? nextOrder,
      });

      return this.menuItemRepo.save(menuItem);
    } catch (e) {
      console.log(e);
      return this.menuItemRepo.save(this.menuItemRepo.create(dto));
    }
  }

  async updateMenuItem(
    id: string,
    dto: Partial<CreateMenuItemDto>,
  ): Promise<MenuItem> {
    const item = await this.menuItemRepo.findOne({ where: { id } });
    if (!item) throw new NotFoundException('Menu item not found');
    Object.assign(item, dto);
    return this.menuItemRepo.save(item);
  }

  async deleteMenuItem(id: string): Promise<void> {
    const item = await this.menuItemRepo.findOne({ where: { id } });
    if (!item) throw new NotFoundException('Menu item not found');
    await this.menuItemRepo.remove(item);
  }

  /**
   * Reorder menu items for a given navbar.
   * Accepts an array of ids in the new order: orderedIds = [id1, id2, id3...]
   */
  // async reorderMenuItems(navbarId: string, orderedIds: string[]) {
  //   if (!Array.isArray(orderedIds) || !orderedIds.length)
  //     throw new BadRequestException('orderedIds must be a non-empty array');

  //   const mappings = await this.navbarMenuItemRepo.find({
  //     where: { navbar: { id: navbarId } },
  //     relations: ['menuItem'],
  //   });

  //   const map = new Map(mappings.map((m) => [m.menuItem.id, m]));
  //   for (const [i, id] of orderedIds.entries()) {
  //     const m = map.get(id);
  //     if (m) m.order = i + 1;
  //   }

  //   return this.navbarMenuItemRepo.save([...map.values()]);
  // }

  async toggleMenuItemVisibility(menuItemId: string): Promise<MenuItem> {
    const item = await this.menuItemRepo.findOne({ where: { id: menuItemId } });
    if (!item) throw new NotFoundException('Menu item not found');
    item.visible = !item.visible;
    return this.menuItemRepo.save(item);
  }

  // ---------------------------
  // Quick Links
  // ---------------------------

  // --- QUICK LINKS ---
  async getAllQuickLinks() {
    return this.quickLinkRepo.find({
      order: { createdAt: 'DESC' },
    });
  }

  async getQuickLinkById(id: string) {
    return this.quickLinkRepo.findOne({
      where: { id },
      relations: ['navbars'],
    });
  }

  // async attachQuickLinks(navbarId: string, quickLinkIds: string[]) {
  //   const navbar = await this.navbarRepo.findOne({ where: { id: navbarId } });
  //   if (!navbar) throw new NotFoundException('Navbar not found');

  //   const quickLinks = await this.quickLinkRepo.findBy({
  //     id: In(quickLinkIds),
  //   });

  //   const existing = await this.navbarQuickLinkRepo.find({
  //     where: { navbar: { id: navbarId } },
  //     order: { order: 'DESC' },
  //   });
  //   let nextOrder = existing.length ? existing[0].order + 1 : 1;

  //   const newMappings = quickLinks.map((quickLink) =>
  //     this.navbarQuickLinkRepo.create({
  //       navbar,
  //       quickLink,
  //       order: nextOrder++,
  //     }),
  //   );

  //   await this.navbarQuickLinkRepo.save(newMappings);

  //   return this.navbarRepo.findOne({
  //     where: { id: navbarId },
  //     relations: ['quickLinks'],
  //   });
  // }

  async detachQuickLink(navbarId: string, quickLinkId: string) {
    const navbar = await this.navbarRepo.findOne({
      where: { id: navbarId },
      relations: ['quickLinks'],
    });
    if (!navbar) throw new NotFoundException('Navbar not found');
    navbar.quickLinks = navbar.quickLinks.filter((ql) => ql.id !== quickLinkId);
    return this.navbarRepo.save(navbar);
  }

  // async reorderQuickLinks(navbarId: string, orderedIds: string[]) {
  //   if (!Array.isArray(orderedIds) || !orderedIds.length)
  //     throw new BadRequestException('orderedIds must be a non-empty array');

  //   const mappings = await this.navbarQuickLinkRepo.find({
  //     where: { navbar: { id: navbarId } },
  //     relations: ['quickLink'],
  //   });

  //   const map = new Map(mappings.map((m) => [m.quickLink.id, m]));
  //   for (const [i, id] of orderedIds.entries()) {
  //     const m = map.get(id);
  //     if (m) m.order = i + 1;
  //   }

  //   return this.navbarQuickLinkRepo.save([...map.values()]);
  // }

  async addQuickLink(dto: CreateQuickLinkDto): Promise<QuickLink> {
    const maxOrderResult = await this.quickLinkRepo
      .createQueryBuilder('quickLink')
      .select('MAX(quickLink.order)', 'max')
      .getRawOne<{ max: number }>();

    const nextOrder = (maxOrderResult?.max ?? 0) + 1;

    const quickLink = this.quickLinkRepo.create({
      ...dto,
      order: dto.order ?? nextOrder, // ✅ auto-assign if not provided
    });

    return this.quickLinkRepo.save(quickLink);
  }

  async updateQuickLink(
    id: string,
    dto: Partial<CreateQuickLinkDto>,
  ): Promise<QuickLink> {
    const link = await this.quickLinkRepo.findOne({ where: { id } });
    if (!link) throw new NotFoundException('Quick link not found');
    Object.assign(link, dto);
    return this.quickLinkRepo.save(link);
  }

  async deleteQuickLink(id: string): Promise<void> {
    const link = await this.quickLinkRepo.findOne({ where: { id } });
    if (!link) throw new NotFoundException('Quick link not found');
    await this.quickLinkRepo.remove(link);
  }

  async toggleQuickLinkVisibility(linkId: string): Promise<QuickLink> {
    const link = await this.quickLinkRepo.findOne({ where: { id: linkId } });
    if (!link) throw new NotFoundException('Quick link not found');
    link.visible = !link.visible;
    return this.quickLinkRepo.save(link);
  }

  async togglePostsVisibility(id: string) {
    const navbar = await this.navbarRepo.findOne({ where: { id } });
    if (!navbar) throw new NotFoundException('Navbar not found');

    navbar.showPosts = !navbar.showPosts;
    return this.navbarRepo.save(navbar);
  }

  async toggleCategoriesVisibility(id: string) {
    const navbar = await this.navbarRepo.findOne({ where: { id } });
    if (!navbar) throw new NotFoundException('Navbar not found');

    navbar.showCategories = !navbar.showCategories;
    return this.navbarRepo.save(navbar);
  }
  async assignCategories(id: string, categoryIds: string[]) {
    const navbar = await this.navbarRepo.findOne({
      where: { id },
      relations: ['categories'],
    });
    if (!navbar) throw new NotFoundException('Navbar not found');

    const categories = await this.categoryRepo.findBy({ id: In(categoryIds) });
    navbar.categories = categories;

    return this.navbarRepo.save(navbar);
  }
}
