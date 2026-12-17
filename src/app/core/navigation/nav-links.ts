export interface NavLink {
  readonly id: string;
  /** Clave de traducción del texto del enlace. */
  readonly labelKey: string;
}

/** Secciones de la página, en orden. Fuente única para el menú y el layout. */
export const NAV_LINKS: readonly NavLink[] = [
  { id: 'hero', labelKey: 'nav.hero' },
  { id: 'about', labelKey: 'nav.about' },
  { id: 'experience', labelKey: 'nav.experience' },
  { id: 'stack', labelKey: 'nav.stack' },
  { id: 'education', labelKey: 'nav.education' },
  { id: 'contact', labelKey: 'nav.contact' },
];
