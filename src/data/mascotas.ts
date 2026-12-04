/**
 * Datos de ejemplo para la sección "Mascotas cerca de ti".
 * Se reemplazarán por una consulta a Supabase (tabla `mascotas`).
 */
export type Especie = 'perro' | 'gato' | 'otro';

export interface Mascota {
  id: string;
  nombre: string;
  especie: Especie;
  edad: string;
  sexo: 'macho' | 'hembra';
  tamano: 'pequeño' | 'mediano' | 'grande';
  ciudad: string;
  distanciaKm: number;
  /** Ruta de la foto. Sin foto se muestra un marcador de posición. */
  foto?: string;
  rasgos: string[];
}

export const mascotasCerca: Mascota[] = [
  { id: '1', nombre: 'Luna', especie: 'perro', edad: '2 años', sexo: 'hembra', tamano: 'mediano', ciudad: 'Centro', distanciaKm: 1.2, rasgos: ['Vacunada', 'Esterilizada'] },
  { id: '2', nombre: 'Milo', especie: 'gato', edad: '8 meses', sexo: 'macho', tamano: 'pequeño', ciudad: 'Norte', distanciaKm: 2.8, rasgos: ['Vacunado', 'Juguetón'] },
  { id: '3', nombre: 'Canela', especie: 'perro', edad: '5 años', sexo: 'hembra', tamano: 'grande', ciudad: 'Sur', distanciaKm: 4.1, rasgos: ['Tranquila', 'Con niños'] },
  { id: '4', nombre: 'Tomás', especie: 'gato', edad: '3 años', sexo: 'macho', tamano: 'pequeño', ciudad: 'Oeste', distanciaKm: 5.6, rasgos: ['Esterilizado', 'Interior'] },
];
