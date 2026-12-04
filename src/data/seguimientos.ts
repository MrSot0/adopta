/** Seguimientos de adopción de ejemplo (luego: tabla `seguimientos` + `fotos_seguimiento` en Supabase). */
export type EstadoSeguimiento = 'al-dia' | 'pendiente' | 'vencido' | 'completado';

export interface FotoSeguimiento {
  dia: number;
  fecha: string;
  foto?: string;
  nota?: string;
}

export interface Seguimiento {
  id: string;
  mascotaId: string;
  adoptante: string;
  anterior: string;
  inicio: string;
  diaActual: number;
  totalDias: number;
  estado: EstadoSeguimiento;
  fotos: FotoSeguimiento[];
}

const img = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=400&h=400&q=70`;

export const seguimientos: Seguimiento[] = [
  {
    id: 'canela-2026', mascotaId: 'canela', adoptante: 'María G.', anterior: 'Lucía M.', inicio: '28 nov 2026',
    diaActual: 7, totalDias: 14, estado: 'pendiente',
    fotos: [
      { dia: 1, fecha: '28 nov', foto: img('1537151608828-ea2b11777ee8'), nota: 'Primer día en casa, ya exploró todo.' },
      { dia: 2, fecha: '29 nov', foto: img('1548199973-03cce0bbc87b'), nota: 'Paseo con su nuevo amigo del barrio.' },
      { dia: 3, fecha: '30 nov', foto: img('1587300003388-59208cc962cb') },
      { dia: 4, fecha: '1 dic', foto: img('1450778869180-41d0601e046e'), nota: 'Conoció al gato de la casa. Todo bien.' },
      { dia: 5, fecha: '2 dic', foto: img('1537151608828-ea2b11777ee8') },
      { dia: 6, fecha: '3 dic', foto: img('1548199973-03cce0bbc87b'), nota: 'Primera visita al veterinario: sana.' },
      { dia: 7, fecha: '4 dic' },
    ],
  },
  {
    id: 'toby-2026', mascotaId: 'toby', adoptante: 'Pedro L.', anterior: 'Lucía M.', inicio: '20 nov 2026',
    diaActual: 15, totalDias: 14, estado: 'completado',
    fotos: [],
  },
];

export const buscarSeguimiento = (id: string) => seguimientos.find((s) => s.id === id);
