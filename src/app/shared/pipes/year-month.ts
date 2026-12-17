import { LanguageId } from '../../core/i18n/languages';
import { YearMonth } from '../../core/models/portfolio.models';

interface DateTexts {
  readonly months: readonly string[];
  readonly present: string;
  readonly year: [singular: string, plural: string];
  readonly month: [singular: string, plural: string];
}

const TEXTS: Record<LanguageId, DateTexts> = {
  es: {
    months: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
    present: 'Actualidad',
    year: ['año', 'años'],
    month: ['mes', 'meses'],
  },
  en: {
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    present: 'Present',
    year: ['year', 'years'],
    month: ['month', 'months'],
  },
};

export function parseYearMonth(value: YearMonth): { year: number; month: number } {
  const [year, month] = value.split('-').map(Number);
  return { year, month };
}

export function formatYearMonth(value: YearMonth | null, lang: LanguageId = 'es'): string {
  const texts = TEXTS[lang];
  if (!value) {
    return texts.present;
  }
  const { year, month } = parseYearMonth(value);
  return `${texts.months[month - 1]} ${year}`;
}

/** Meses transcurridos, contando ambos extremos (igual que LinkedIn). */
export function monthsBetween(start: YearMonth, end: YearMonth): number {
  const a = parseYearMonth(start);
  const b = parseYearMonth(end);
  return (b.year - a.year) * 12 + (b.month - a.month) + 1;
}

export function formatDuration(totalMonths: number, lang: LanguageId = 'es'): string {
  const { year, month } = TEXTS[lang];
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const parts: string[] = [];
  if (years) parts.push(`${years} ${years === 1 ? year[0] : year[1]}`);
  if (months) parts.push(`${months} ${months === 1 ? month[0] : month[1]}`);
  return parts.join(' ') || `1 ${month[0]}`;
}
