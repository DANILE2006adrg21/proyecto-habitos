import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { LibrosModule } from './libros/libros.module';

@Module({
  imports: [
    MongooseModule.forRoot(
      'mongodb+srv://admin:Habitos123@cluster0.avauhze.mongodb.net/?appName=Cluster0',
    ),
    LibrosModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
