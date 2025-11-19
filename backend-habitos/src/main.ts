import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // CORS: permite peticiones desde cualquier lado (local, Netlify, etc.)
  app.enableCors({
    origin: '*',
    methods: 'GET,POST,PUT,DELETE',
    allowedHeaders: 'Content-Type',
  });

  // En Render usa process.env.PORT, en local 3000
  await app.listen(process.env.PORT || 3000);
}
bootstrap();
