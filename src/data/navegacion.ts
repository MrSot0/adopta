export interface EnlaceNav {
  label: string;
  href: string;
}

/** Enlaces del navbar. Agrega o quita aquí; el navbar se adapta solo al ancho. */
export const enlacesNav: EnlaceNav[] = [
  { label: 'Qué es Adopta', href: '#que-es' },
  { label: 'Mascotas cerca', href: '#mascotas' },
  { label: 'Preguntas', href: '#faq' },
  { label: 'Donar', href: '#donar' },
];
