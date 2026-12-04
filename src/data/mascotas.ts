/**
 * Datos de ejemplo. Se reemplazarán por consultas a Supabase (tabla `mascotas`).
 */
export type Especie = 'perro' | 'gato';
export type EstadoMascota = 'disponible' | 'en-proceso' | 'adoptada';

export interface Mascota {
  id: string;
  nombre: string;
  especie: Especie;
  edad: string;
  sexo: 'macho' | 'hembra';
  tamano: 'pequeño' | 'mediano' | 'grande';
  zona: string;
  distanciaKm: number;
  descripcion: string;
  personalidad: string;
  foto: string;
  rasgos: string[];
  salud: { vacunas: boolean; esterilizado: boolean; desparasitado: boolean; notas?: string };
  convive: { ninos: boolean; perros: boolean; gatos: boolean };
  estado: EstadoMascota;
  publicadoPor: { nombre: string; verificado: boolean; desde: string };
}

const foto = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&q=80`;

export const mascotas: Mascota[] = [
  {
    id: 'luna', nombre: 'Luna', especie: 'perro', edad: '2 años', sexo: 'hembra', tamano: 'mediano', zona: 'Centro', distanciaKm: 1.2,
    descripcion: 'Amorosa y tranquila. Ideal para espacios familiares.',
    personalidad: 'Luna es dulce, le encanta pasear y dormir cerca de las personas. Aprende rápido y ya sabe sentarse y dar la pata.',
    foto: foto('1543466835-00a7907e9de1'), rasgos: ['Cariñosa', 'Paseadora'],
    salud: { vacunas: true, esterilizado: true, desparasitado: true },
    convive: { ninos: true, perros: true, gatos: false }, estado: 'disponible',
    publicadoPor: { nombre: 'Carlos R.', verificado: true, desde: 'marzo 2026' },
  },
  {
    id: 'milo', nombre: 'Milo', especie: 'gato', edad: '8 meses', sexo: 'macho', tamano: 'pequeño', zona: 'Norte', distanciaKm: 2.8,
    descripcion: 'Curioso y juguetón. Busca un hogar con espacio para explorar.',
    personalidad: 'Milo es pura energía: persigue todo lo que se mueve y después se duerme en tu regazo. Usa su arenero sin problema.',
    foto: foto('1514888286974-6c03e2ca1dba'), rasgos: ['Juguetón', 'Interior'],
    salud: { vacunas: true, esterilizado: false, desparasitado: true, notas: 'Esterilización programada para enero.' },
    convive: { ninos: true, perros: false, gatos: true }, estado: 'disponible',
    publicadoPor: { nombre: 'Ana P.', verificado: true, desde: 'junio 2026' },
  },
  {
    id: 'canela', nombre: 'Canela', especie: 'perro', edad: '5 años', sexo: 'hembra', tamano: 'mediano', zona: 'Sur', distanciaKm: 4.1,
    descripcion: 'Leal y obediente. Convive muy bien con niños y otros perros.',
    personalidad: 'Canela es una compañera tranquila. Le gustan las caminatas cortas y las siestas al sol.',
    foto: foto('1537151608828-ea2b11777ee8'), rasgos: ['Tranquila', 'Con niños'],
    salud: { vacunas: true, esterilizado: true, desparasitado: true },
    convive: { ninos: true, perros: true, gatos: true }, estado: 'en-proceso',
    publicadoPor: { nombre: 'Lucía M.', verificado: true, desde: 'enero 2026' },
  },
  {
    id: 'rocco', nombre: 'Rocco', especie: 'perro', edad: '3 años', sexo: 'macho', tamano: 'pequeño', zona: 'Oeste', distanciaKm: 3.5,
    descripcion: 'Simpático y glotón. Perfecto para apartamento.',
    personalidad: 'Rocco ronca, saluda a todo el mundo y pide caricias sin descanso. No necesita mucho ejercicio.',
    foto: foto('1517849845537-4d257902454a'), rasgos: ['Apartamento', 'Sociable'],
    salud: { vacunas: true, esterilizado: true, desparasitado: true, notas: 'Evitar ejercicio intenso con calor (raza braquicéfala).' },
    convive: { ninos: true, perros: true, gatos: true }, estado: 'disponible',
    publicadoPor: { nombre: 'Jorge T.', verificado: false, desde: 'noviembre 2026' },
  },
  {
    id: 'nala', nombre: 'Nala', especie: 'gato', edad: '2 años', sexo: 'hembra', tamano: 'pequeño', zona: 'Centro', distanciaKm: 0.9,
    descripcion: 'Independiente y cariñosa a su manera. Necesita un hogar paciente.',
    personalidad: 'Nala observa antes de confiar. Cuando te conoce, se queda a tu lado mientras trabajas.',
    foto: foto('1574158622682-e40e69881006'), rasgos: ['Independiente', 'Tranquila'],
    salud: { vacunas: true, esterilizado: true, desparasitado: true },
    convive: { ninos: false, perros: false, gatos: true }, estado: 'disponible',
    publicadoPor: { nombre: 'Ana P.', verificado: true, desde: 'junio 2026' },
  },
  {
    id: 'pipo', nombre: 'Pipo', especie: 'perro', edad: '1 año', sexo: 'macho', tamano: 'pequeño', zona: 'Este', distanciaKm: 6.2,
    descripcion: 'Alegre y muy apegado. Busca familia con tiempo para jugar.',
    personalidad: 'Pipo te sigue a todas partes. Está aprendiendo a quedarse solo por ratos cortos.',
    foto: foto('1583511655857-d19b40a7a54e'), rasgos: ['Apegado', 'Juguetón'],
    salud: { vacunas: true, esterilizado: false, desparasitado: true },
    convive: { ninos: true, perros: true, gatos: false }, estado: 'disponible',
    publicadoPor: { nombre: 'Valeria S.', verificado: true, desde: 'agosto 2026' },
  },
  {
    id: 'mia', nombre: 'Mía', especie: 'gato', edad: '4 meses', sexo: 'hembra', tamano: 'pequeño', zona: 'Norte', distanciaKm: 2.1,
    descripcion: 'Una bolita de energía. Rescatada junto a sus hermanos.',
    personalidad: 'Mía trepa, salta y juega con todo. Ideal para un hogar con mallas en las ventanas.',
    foto: foto('1592194996308-7b43878e84a6'), rasgos: ['Cachorra', 'Activa'],
    salud: { vacunas: false, esterilizado: false, desparasitado: true, notas: 'Primera vacuna aplicada; falta el refuerzo.' },
    convive: { ninos: true, perros: false, gatos: true }, estado: 'disponible',
    publicadoPor: { nombre: 'Carlos R.', verificado: true, desde: 'marzo 2026' },
  },
  {
    id: 'toby', nombre: 'Toby', especie: 'perro', edad: '6 años', sexo: 'macho', tamano: 'mediano', zona: 'Sur', distanciaKm: 5.0,
    descripcion: 'Noble y protector. Ideal para casa con patio.',
    personalidad: 'Toby es un perro adulto, calmado y muy leal. Sabe caminar con correa sin tirar.',
    foto: foto('1561037404-61cd46aa615b'), rasgos: ['Adulto', 'Guardián'],
    salud: { vacunas: true, esterilizado: true, desparasitado: true },
    convive: { ninos: true, perros: false, gatos: false }, estado: 'adoptada',
    publicadoPor: { nombre: 'Lucía M.', verificado: true, desde: 'enero 2026' },
  },
];

/** Las primeras disponibles, para la home. */
export const mascotasCerca = mascotas.filter((m) => m.estado === 'disponible').slice(0, 3);
export const buscarMascota = (id: string) => mascotas.find((m) => m.id === id);
