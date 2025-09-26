import { Module } from '@nestjs/common';
import { PostModule } from './post/post.module';
import { UserModule } from './user/user.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';

// @Module({
//   imports: [PostModule, UserModule],
//   controllers: [AppController],
//   providers: [AppService],
// })

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres', // your DB username
      password: 'admin', // your DB password
      database: 'wordpress_db', // DB name
      autoLoadEntities: true,
      synchronize: true, // auto-create tables (dev only)
    }),
    PostModule,
    UserModule,
    AuthModule,
  ],
})
export class AppModule {}
