import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { LanguageService } from '../../../core/i18n/language.service';
import { Experience } from '../../../core/models/portfolio.models';
import { DurationPipe } from '../../../shared/pipes/duration.pipe';
import { YearMonthPipe } from '../../../shared/pipes/year-month.pipe';

@Component({
  selector: 'app-experience-item',
  imports: [YearMonthPipe, DurationPipe, TranslocoPipe],
  templateUrl: './experience-item.html',
  styleUrl: './experience-item.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExperienceItem {
  protected readonly language = inject(LanguageService);

  readonly experience = input.required<Experience>();
}
