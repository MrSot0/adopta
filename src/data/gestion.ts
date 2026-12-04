/** Datos de ejemplo para los paneles de soporte y administración. */
export type Rol = 'usuario' | 'soporte' | 'administrador';

export interface Usuario {
  id: string;
  nombre: string;
  email: string;
  telefono: string;
  rol: Rol;
  verificado: boolean;
  mascotas: number;
  alta: string;
}

export const usuarios: Usuario[] = [
  { id: 'u1', nombre: 'Carlos Rojas', email: 'carlos@ejemplo.com', telefono: '+58 412 000 0001', rol: 'usuario', verificado: true, mascotas: 2, alta: '12 mar 2026' },
  { id: 'u2', nombre: 'Ana Pérez', email: 'ana@ejemplo.com', telefono: '+58 414 000 0002', rol: 'usuario', verificado: true, mascotas: 2, alta: '3 jun 2026' },
  { id: 'u3', nombre: 'Jorge Torres', email: 'jorge@ejemplo.com', telefono: '+58 424 000 0003', rol: 'usuario', verificado: false, mascotas: 1, alta: '30 nov 2026' },
  { id: 'u4', nombre: 'Sofía Díaz', email: 'sofia@ejemplo.com', telefono: '+58 416 000 0004', rol: 'soporte', verificado: true, mascotas: 0, alta: '1 feb 2026' },
  { id: 'u5', nombre: 'Daniel Vera', email: 'daniel@ejemplo.com', telefono: '+58 412 000 0005', rol: 'administrador', verificado: true, mascotas: 0, alta: '10 ene 2026' },
];

export type Prioridad = 'alta' | 'media' | 'baja';
export type EstadoTicket = 'abierto' | 'en-curso' | 'resuelto';

export interface Ticket {
  id: string;
  asunto: string;
  categoria: string;
  usuario: string;
  prioridad: Prioridad;
  estado: EstadoTicket;
  actualizado: string;
  asignado?: string;
}

export const tickets: Ticket[] = [
  { id: 'T-1042', asunto: 'Denuncia: posible descuido de Canela', categoria: 'Maltrato', usuario: 'Lucía M.', prioridad: 'alta', estado: 'abierto', actualizado: 'hace 20 min' },
  { id: 'T-1041', asunto: 'Seguimiento sin foto hace 2 días', categoria: 'Seguimiento', usuario: 'Sistema', prioridad: 'alta', estado: 'en-curso', actualizado: 'hace 1 h', asignado: 'Sofía D.' },
  { id: 'T-1039', asunto: 'No puedo subir fotos de mi mascota', categoria: 'Cuenta', usuario: 'Jorge T.', prioridad: 'media', estado: 'en-curso', actualizado: 'hace 3 h', asignado: 'Sofía D.' },
  { id: 'T-1035', asunto: 'Cambiar el teléfono de mi cuenta', categoria: 'Cuenta', usuario: 'Ana P.', prioridad: 'baja', estado: 'abierto', actualizado: 'ayer' },
  { id: 'T-1030', asunto: 'Publicación con datos falsos', categoria: 'Moderación', usuario: 'Carlos R.', prioridad: 'media', estado: 'resuelto', actualizado: 'hace 3 días', asignado: 'Sofía D.' },
];
