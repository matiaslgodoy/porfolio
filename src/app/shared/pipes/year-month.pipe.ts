import { Pipe, PipeTransform } from '@angular/core';
import { YearMonth } from '../../core/models/portfolio.models';
import { formatYearMonth } from './year-month';

/** `2022-12` → `Dic 2022`; `null` → `Actualidad`. */
@Pipe({ name: 'yearMonth' })
export class YearMonthPipe implements PipeTransform {
  transform(value: YearMonth | null): string {
    return formatYearMonth(value);
  }
}
