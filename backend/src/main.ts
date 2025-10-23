// src/main.ts
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import * as dotenv from 'dotenv';
import { AppModule } from './app.module';

async function bootstrap() {
  dotenv.config();
  const app = await NestFactory.create(AppModule);

  // Global validation pipes (class-validator)
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // strip unknown props
      forbidNonWhitelisted: false,
      transform: true, // transform payloads to DTO instances
    }),
  );

  // Swagger config
  const config = new DocumentBuilder()
    .setTitle('BudgetBuddy API')
    .setDescription('Personal finance tracker API')
    .setVersion('1.0')
    .addBearerAuth() // optional if you use JWT later
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document); // swagger at /api

  const port = parseInt(process.env.PORT || '3000', 10);
  await app.listen(port);
  console.log(`Server running on http://localhost:${port}`);
  console.log(`Swagger available on http://localhost:${port}/api`);
}

bootstrap();
