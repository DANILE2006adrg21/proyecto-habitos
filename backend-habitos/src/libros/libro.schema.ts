import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type LibroDocument = Libro & Document;

@Schema()
export class Libro {
  @Prop() titulo: string;
  @Prop() autor: string;
  @Prop() fechaInicio: string;
  @Prop() fechaFin: string;
  @Prop() calificacion: number;
  @Prop() progreso: number;
  @Prop() recomendacion: string;
}

export const LibroSchema = SchemaFactory.createForClass(Libro);
