import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
} from '@nestjs/common';
import { LibrosService } from './libros.service';
import { Libro } from './libro.schema';

@Controller('libros')
export class LibrosController {
  constructor(private readonly librosService: LibrosService) {}

  // Crear un nuevo libro
  @Post()
  create(@Body() data: Libro) {
    return this.librosService.create(data);
  }

  // Consultar todos los libros
  @Get()
  findAll() {
    return this.librosService.findAll();
  }

  // Actualizar un libro por ID
  @Put(':id')
  update(@Param('id') id: string, @Body() data: Partial<Libro>) {
    return this.librosService.update(id, data);
  }

  //  Eliminar un libro por ID
  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.librosService.delete(id);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.librosService.findOne(id);
  }
}
