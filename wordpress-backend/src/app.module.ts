// import { Module } from '@nestjs/common';
// import { PostModule } from './post/post.module';
// import { UserModule } from './user/user.module';
// import { TypeOrmModule } from '@nestjs/typeorm';
// import { AuthModule } from './auth/auth.module';

// // @Module({
// //   imports: [PostModule, UserModule],
// //   controllers: [AppController],
// //   providers: [AppService],
// // })

// @Module({
//   imports: [
//     TypeOrmModule.forRoot({
//       type: 'postgres',
//       host: 'localhost',
//       port: 5432,
//       username: 'postgres', // your DB username
//       password: 'admin', // your DB password
//       database: 'wordpress_db', // DB name
//       autoLoadEntities: true,
//       synchronize: true, // auto-create tables (dev only)
//     }),

//     PostModule,
//     UserModule,
//     AuthModule,
//   ],
// })
// export class AppModule {}

// -----------------------------------------------------------------------------------

// my app.js

import { Module } from '@nestjs/common';
import { PostModule } from './post/post.module';
import { UserModule } from './user/user.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { ConfigModule } from '@nestjs/config';
import { CategoryModule } from './category/category.module';
import { NavbarModule } from './navbar/navbar.module';
import { HeroSectionModule } from './hero-section/hero-section.module';

// @Module({
//   imports: [PostModule, UserModule],
//   controllers: [AppController],
//   providers: [AppService],
// })

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, // ✅ allows ConfigService globally
      envFilePath: '.env', // optional, if you use .env
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: `${process.env.DB_HOST}`,
      port: parseInt(`${process.env.DB_PORT}`),
      username: `${process.env.DB_USERNAME}`, // your DB username
      password: `${process.env.DB_PASSWORD}`, // your DB password
      database: `${process.env.DB_NAME}`, // DB name
      autoLoadEntities: true,
      synchronize: true, // auto-create tables (dev only)
    }),

    // TypeOrmModule.forRoot({
    //   type: 'postgres',
    //   host: 'localhost',
    //   port: 5432,
    //   username: 'postgres', // your DB username
    //   password: 'admin', // your DB password
    //   database: 'wordpress_db', // DB name
    //   autoLoadEntities: true,
    //   synchronize: true, // auto-create tables (dev only)
    // }),

    // TypeOrmModule.forRoot({
    //   type: 'postgres',
    //   host: 'localhost',
    //   port: 5432,
    //   username: 'postgres',
    //   password: 'Amnesh@5454', // <== 🔴 This is the value that's likely incorrect
    //   database: 'wordpress_db',
    //   autoLoadEntities: true,
    //   synchronize: true,
    // }),
    PostModule,
    UserModule,
    AuthModule,
    CategoryModule,
    NavbarModule,
    HeroSectionModule,
  ],
})
export class AppModule {}
