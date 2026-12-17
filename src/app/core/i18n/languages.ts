export const AVAILABLE_LANGUAGES = [
  { id: 'es', label: 'Español', short: 'ES' },
  { id: 'en', label: 'English', short: 'EN' },
] as const;

export type LanguageId = (typeof AVAILABLE_LANGUAGES)[number]['id'];

export const DEFAULT_LANGUAGE: LanguageId = 'es';

export function isLanguageId(value: unknown): value is LanguageId {
  return AVAILABLE_LANGUAGES.some((language) => language.id === value);
}
