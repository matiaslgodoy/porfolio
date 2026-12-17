import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { TranslocoPipe } from '@jsverse/transloco';
import { PortfolioRepository } from '../../core/data/portfolio-repository';
import { SectionHeader } from '../../shared/ui/section-header/section-header';
import { LanguageList } from './language-list/language-list';

@Component({
  selector: 'app-education-section',
  imports: [TranslocoPipe, SectionHeader, LanguageList],
  templateUrl: './education-section.html',
  styleUrl: './education-section.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EducationSection {
  private readonly repository = inject(PortfolioRepository);

  protected readonly education = toSignal(this.repository.getEducation(), { initialValue: [] });
  protected readonly languages = toSignal(this.repository.getLanguages(), { initialValue: [] });
}
