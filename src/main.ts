import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module.js';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
  });

  app.setGlobalPrefix("/api/v1");

  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    transform: true
  }))

  const config = new DocumentBuilder()
  .addBearerAuth()
  .setTitle("CRM APIs")
  .setVersion("1.0")
  .build();

  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, documentFactory)

  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
