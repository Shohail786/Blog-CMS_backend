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
// import { NavbarQuickLink } from './navbar-quick-link.entity';

@Entity('quick_links')
export class QuickLink {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  title: string;

  @Column()
  link: string;

  @Column({ default: true })
  visible: boolean;

  @Column({ default: 0 })
  order: number;

  // ✅ Many-to-many back reference to Navbar
  @ManyToMany(() => Navbar, (navbar) => navbar.quickLinks)
  navbars: Navbar[];

  // @OneToMany(() => NavbarQuickLink, (nql) => nql.quickLink)
  // navbarQuickLinks: NavbarQuickLink[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
