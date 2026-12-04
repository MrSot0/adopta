export interface EnlaceNav {
  label: string;
  href: string;
}

/** Enlaces del navbar y del footer. Agrega o quita aquí. */
export const enlacesNav: EnlaceNav[] = [
  { label: 'Mascotas', href: '/mascotas' },
  { label: 'Cómo funciona', href: '/#como-funciona' },
  { label: 'Seguimiento', href: '/#seguimiento' },
  { label: 'Preguntas', href: '/#faq' },
  { label: 'Donar', href: '/donar' },
];
