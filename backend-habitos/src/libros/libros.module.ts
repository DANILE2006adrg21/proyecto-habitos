import { Module } from '@nestjs/common';
import { LibrosController } from './libros.controller';
import { LibrosService } from './libros.service';
import { MongooseModule } from '@nestjs/mongoose';
import { Libro, LibroSchema } from './libro.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Libro.name, schema: LibroSchema }]),
  ],
  controllers: [LibrosController],
  providers: [LibrosService],
})
export class LibrosModule {}
