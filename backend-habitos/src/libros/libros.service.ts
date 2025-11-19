import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Libro, LibroDocument } from './libro.schema';
import { Model } from 'mongoose';

@Injectable()
export class LibrosService {
  constructor(
    @InjectModel(Libro.name) private libroModel: Model<LibroDocument>,
  ) {}

  // Crear un nuevo libro
  async create(data: Libro): Promise<Libro> {
    // Genera recomendación automática
    data.recomendacion =
      data.calificacion >= 8 ? ' Recomendado por el lector' : ' No recomendado';

    return this.libroModel.create(data);
  }

  // Consultar todos los libros
  async findAll(): Promise<Libro[]> {
    return this.libroModel.find().exec();
  }

  // Actualizar un libro por ID
  async update(id: string, data: Partial<Libro>): Promise<Libro | null> {
    return this.libroModel.findByIdAndUpdate(id, data, { new: true }).exec();
  }

  // Eliminar un libro por ID
  async delete(id: string): Promise<Libro | null> {
    return this.libroModel.findByIdAndDelete(id).exec();
  }

  // Buscar libro por ID (necesario para EDITAR)
  async findOne(id: string): Promise<Libro | null> {
    return this.libroModel.findById(id).exec();
  }
}
