export interface NavLink {
  readonly id: string;
  readonly label: string;
}

/** Secciones de la página, en orden. Fuente única para el menú y el layout. */
export const NAV_LINKS: readonly NavLink[] = [
  { id: 'hero', label: 'Inicio' },
  { id: 'about', label: 'Sobre mí' },
  { id: 'experience', label: 'Experiencia' },
  { id: 'stack', label: 'Stack' },
  { id: 'education', label: 'Formación' },
  { id: 'contact', label: 'Contacto' },
];
