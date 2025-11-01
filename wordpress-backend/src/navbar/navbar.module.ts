import { Module, forwardRef } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NavbarService } from './navbar.service';
import { NavbarController } from './navbar.controller';
import { FileUploadService } from 'src/utils/file-upload.service';

// Navbar Entities
import { Navbar } from './entities/navbar.entity';
import { MenuItem } from './entities/menu-item.entity';
import { QuickLink } from './entities/quick-link.entity';

// External Modules
import { CategoryModule } from 'src/category/category.module';
import { PostModule } from 'src/post/post.module';
// import { NavbarMenuItem } from './entities/navbar-menu-item.entity';
// import { NavbarQuickLink } from './entities/navbar-quick-link.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Navbar,
      MenuItem,
      QuickLink,
      // NavbarMenuItem,
      // NavbarQuickLink,
    ]),
    forwardRef(() => CategoryModule),
    forwardRef(() => PostModule),
  ],
  providers: [NavbarService, FileUploadService],
  controllers: [NavbarController],
  exports: [NavbarService],
})
export class NavbarModule {}
