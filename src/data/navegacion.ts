export interface EnlaceNav {
  label: string;
  href: string;
}

/** Enlaces del navbar y del footer. Agrega o quita aquí. */
export const enlacesNav: EnlaceNav[] = [
  { label: 'Qué es Adopta', href: '/#que-es' },
  { label: 'Mascotas cerca', href: '/#mascotas' },
  { label: 'Preguntas', href: '/#faq' },
  { label: 'Donar', href: '/#donar' },
];
