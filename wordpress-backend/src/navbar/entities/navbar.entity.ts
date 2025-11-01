import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToMany,
  JoinTable,
  CreateDateColumn,
  UpdateDateColumn,
  // OneToMany,
} from 'typeorm';
import { Category } from 'src/category/category.entity';
import { MenuItem } from './menu-item.entity';
import { QuickLink } from './quick-link.entity';
// import { NavbarMenuItem } from './navbar-menu-item.entity';
// import { NavbarQuickLink } from './navbar-quick-link.entity';

@Entity('navbar')
export class Navbar {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ nullable: true })
  logoUrl: string;

  @Column({ nullable: true })
  logoTitle: string;

  @Column({ default: '#ffffff' })
  themeColor: string;

  @Column({ default: true })
  showLogo: boolean;

  @Column({ default: true })
  showCategories: boolean;

  @Column({ default: true })
  showPosts: boolean;

  @Column({ default: true })
  showQuickLinks?: boolean;

  @Column({ default: true })
  showMenuItems?: boolean;

  // ✅ Many-to-many with Category
  @ManyToMany(() => Category, { eager: true })
  @JoinTable({
    name: 'navbar_categories',
    joinColumn: { name: 'navbar_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'category_id', referencedColumnName: 'id' },
  })
  categories: Category[];

  // ✅ Many-to-many with MenuItem
  @ManyToMany(() => MenuItem, (menuItem) => menuItem.navbars, {
    cascade: true,
    eager: true,
  })
  @JoinTable({
    name: 'navbar_menu_items',
    joinColumn: { name: 'navbar_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'menu_item_id', referencedColumnName: 'id' },
  })
  menuItems: MenuItem[];

  // Add relation to join entity
  // @OneToMany(() => NavbarMenuItem, (nmi) => nmi.navbar)
  // navbarMenuItems: NavbarMenuItem[];

  // ✅ Many-to-many with QuickLink
  @ManyToMany(() => QuickLink, (quickLink) => quickLink.navbars, {
    cascade: true,
    eager: true,
  })
  @JoinTable({
    name: 'navbar_quick_links',
    joinColumn: { name: 'navbar_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'quick_link_id', referencedColumnName: 'id' },
  })
  quickLinks: QuickLink[];

  // @OneToMany(() => NavbarQuickLink, (nql) => nql.navbar)
  // navbarQuickLinks: NavbarQuickLink[];
  @Column('simple-array', { nullable: true })
  menuItemIds: string[];

  @Column('simple-array', { nullable: true })
  quickLinkIds: string[];

  @Column('simple-array', { nullable: true })
  categoryIds: string[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
