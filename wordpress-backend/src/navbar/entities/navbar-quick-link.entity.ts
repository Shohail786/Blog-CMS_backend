// import {
//   Entity,
//   PrimaryGeneratedColumn,
//   ManyToOne,
//   Column,
//   Unique,
// } from 'typeorm';
// import { Navbar } from './navbar.entity';
// import { QuickLink } from './quick-link.entity';

// @Entity('navbar_quick_links')
// @Unique(['navbar', 'quickLink'])
// export class NavbarQuickLink {
//   @PrimaryGeneratedColumn('uuid')
//   id: string;

//   @ManyToOne(() => Navbar, (navbar) => navbar.navbarQuickLinks, {
//     onDelete: 'CASCADE',
//   })
//   navbar: Navbar;

//   @ManyToOne(() => QuickLink, (quickLink) => quickLink.navbarQuickLinks, {
//     eager: true,
//     onDelete: 'CASCADE',
//   })
//   quickLink: QuickLink;

//   @Column({ type: 'int', default: 0 })
//   order: number;
// }
