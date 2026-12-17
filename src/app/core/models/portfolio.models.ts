/** Mes en formato ISO `YYYY-MM`. */
export type YearMonth = `${number}-${number}`;

export interface Stat {
  readonly value: string;
  readonly label: string;
}

export interface ContactLink {
  readonly kind: 'linkedin' | 'email' | 'github';
  readonly label: string;
  readonly url: string;
}

export interface Profile {
  readonly firstName: string;
  readonly lastName: string;
  readonly fullName: string;
  readonly headline: string;
  readonly highlight: string;
  readonly experienceYears: string;
  readonly location: string;
  readonly availability: string;
  readonly summary: string;
  readonly stats: readonly Stat[];
  readonly about: {
    readonly title: string;
    readonly paragraphs: readonly string[];
    readonly interests: readonly string[];
  };
  readonly contact: {
    readonly message: string;
    readonly links: readonly ContactLink[];
  };
}

export interface Skill {
  readonly name: string;
  readonly featured?: boolean;
}

export interface SkillCategory {
  readonly label: string;
  readonly skills: readonly Skill[];
}

export interface Experience {
  readonly id: string;
  readonly company: string;
  readonly role: string;
  readonly start: YearMonth;
  /** `null` cuando el puesto sigue vigente. */
  readonly end: YearMonth | null;
  readonly location: string;
  readonly clients: readonly string[];
  readonly highlights: readonly string[];
  readonly skills: readonly string[];
}

export interface StackItem {
  readonly name: string;
  readonly icon: string;
  readonly since: number;
}

export interface Education {
  readonly title: string;
  readonly institution: string;
  readonly period: string;
  readonly note?: string;
}

export interface Language {
  readonly name: string;
  readonly level: string;
  readonly flag: string;
}

export interface Page<T> {
  readonly items: readonly T[];
  readonly total: number;
}
