import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToMany,
  CreateDateColumn,
  UpdateDateColumn,
  // OneToMany,
} from 'typeorm';
import { Navbar } from './navbar.entity';
// import { NavbarMenuItem } from './navbar-menu-item.entity';

@Entity('menu_items')
export class MenuItem {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column()
  link: string;

  @Column()
  type: string;

  @Column({ default: true })
  visible: boolean;

  @Column({ default: 0 })
  order: number; // ✅ added order column for sorting / reordering

  // ✅ Many-to-many back reference to Navbar
  @ManyToMany(() => Navbar, (navbar) => navbar.menuItems)
  navbars: Navbar[];

  // @OneToMany(() => NavbarMenuItem, (nmi) => nmi.menuItem)
  // navbarMenuItems: NavbarMenuItem[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
