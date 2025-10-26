import { ValidationPipe, ClassSerializerInterceptor } from '@nestjs/common';
import { NestFactory, Reflector } from '@nestjs/core';
import { AppModule } from './app.module';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const FRONTEND_URL = process.env.FRONTEND_URL;
  const BACKEND_URL = process.env.Backend_URL;
  // console.log('FRONTEND_URL: ', FRONTEND_URL);
  // Load .env variables
  app.enableCors({
    origin: ['http://localhost:3001', 'http://localhost:3000', FRONTEND_URL],
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    credentials: true,
  });
  app.useGlobalPipes(new ValidationPipe({ whitelist: true }));
  app.useGlobalInterceptors(new ClassSerializerInterceptor(app.get(Reflector)));
  const config = new DocumentBuilder()
    .setTitle('My API')
    .setDescription('API documentation')
    .setVersion('1.0')
    .addBearerAuth() // JWT auth in Swagger
    .addServer(BACKEND_URL || 'http://localhost:3000', 'Local Development')
    .addServer(
      'http://l0go4ko848skk40sk48s8s8g.91.99.133.237.sslip.io',
      'Staging Server',
    )
    // .addServer(configService.get('SWAGGER_SERVER_PROD'), 'Production API')
    // .addServer('http://l0go4ko848skk40sk48s8s8g.91.99.133.237.sslip.io')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api-docs', app, document);

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
