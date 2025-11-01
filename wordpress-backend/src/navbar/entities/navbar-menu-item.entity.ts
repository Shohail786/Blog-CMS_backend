// import {
//   Entity,
//   PrimaryGeneratedColumn,
//   ManyToOne,
//   Column,
//   Unique,
// } from 'typeorm';
// import { Navbar } from './navbar.entity';
// import { MenuItem } from './menu-item.entity';

// @Entity('navbar_menu_items')
// @Unique(['navbar', 'menuItem'])
// export class NavbarMenuItem {
//   @PrimaryGeneratedColumn('uuid')
//   id: string;

//   @ManyToOne(() => Navbar, (navbar) => navbar.navbarMenuItems, {
//     onDelete: 'CASCADE',
//   })
//   navbar: Navbar;

//   @ManyToOne(() => MenuItem, (menuItem) => menuItem.navbarMenuItems, {
//     eager: true,
//     onDelete: 'CASCADE',
//   })
//   menuItem: MenuItem;

//   @Column({ type: 'int', default: 0 })
//   order: number;
// }
