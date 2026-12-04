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
  descripcion: string;
  /** Ruta de la foto. Sin foto se muestra un marcador de posición. */
  foto?: string;
  rasgos: string[];
}

export const mascotasCerca: Mascota[] = [
  {
    id: '1', nombre: 'Luna', especie: 'perro', edad: '2 años', sexo: 'hembra', tamano: 'mediano', ciudad: 'Centro', distanciaKm: 1.2,
    descripcion: 'Amorosa y tranquila. Ideal para espacios familiares.',
    foto: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=600&q=80',
    rasgos: ['Vacunada', 'Esterilizada'],
  },
  {
    id: '2', nombre: 'Milo', especie: 'gato', edad: '8 meses', sexo: 'macho', tamano: 'pequeño', ciudad: 'Norte', distanciaKm: 2.8,
    descripcion: 'Curioso y juguetón. Busca un hogar con espacio para explorar.',
    foto: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=600&q=80',
    rasgos: ['Vacunado', 'Desparasitado'],
  },
  {
    id: '3', nombre: 'Canela', especie: 'perro', edad: '5 años', sexo: 'hembra', tamano: 'grande', ciudad: 'Sur', distanciaKm: 4.1,
    descripcion: 'Leal y obediente. Convive muy bien con niños y otros perros.',
    foto: 'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&w=600&q=80',
    rasgos: ['Tranquila', 'Con niños'],
  },
];
