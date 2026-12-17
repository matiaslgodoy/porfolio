import { Pipe, PipeTransform } from '@angular/core';
import { YearMonth } from '../../core/models/portfolio.models';
import { formatDuration, monthsBetween } from './year-month';

function currentYearMonth(): YearMonth {
  const now = new Date();
  return `${now.getFullYear()}-${now.getMonth() + 1}`;
}

/** Duración entre dos meses: `3 años 5 meses`. Sin fin, calcula hasta hoy. */
@Pipe({ name: 'duration' })
export class DurationPipe implements PipeTransform {
  transform(start: YearMonth, end: YearMonth | null): string {
    return formatDuration(monthsBetween(start, end ?? currentYearMonth()));
  }
}
