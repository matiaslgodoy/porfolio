import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Experience } from '../../../core/models/portfolio.models';
import { DurationPipe } from '../../../shared/pipes/duration.pipe';
import { YearMonthPipe } from '../../../shared/pipes/year-month.pipe';

@Component({
  selector: 'app-experience-item',
  imports: [YearMonthPipe, DurationPipe],
  templateUrl: './experience-item.html',
  styleUrl: './experience-item.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExperienceItem {
  readonly experience = input.required<Experience>();
}
