import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule } from '@nestjs/config';

import { AppController } from './app.controller';
import { AppService } from './app.service';
import { LibrosModule } from './libros/libros.module';

@Module({
  imports: [
    // Carga variables de entorno (.env) y las vuelve globales
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    // Usa la variable MONGO_URL del .env o de Render
    MongooseModule.forRoot(process.env.MONGO_URL as string),

    LibrosModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
