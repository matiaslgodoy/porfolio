import { Pipe, PipeTransform } from '@angular/core';
import { LanguageId } from '../../core/i18n/languages';
import { YearMonth } from '../../core/models/portfolio.models';
import { formatYearMonth } from './year-month';

/**
 * `2022-12` → `Dic 2022` / `Dec 2022`; `null` → `Actualidad` / `Present`.
 * Recibe el idioma como argumento: así el pipe sigue siendo puro y Angular
 * solo lo recalcula cuando cambia la fecha o el idioma.
 */
@Pipe({ name: 'yearMonth' })
export class YearMonthPipe implements PipeTransform {
  transform(value: YearMonth | null, lang: LanguageId): string {
    return formatYearMonth(value, lang);
  }
}
