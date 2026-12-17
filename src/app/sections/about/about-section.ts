import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { TranslocoPipe } from '@jsverse/transloco';
import { PortfolioRepository } from '../../core/data/portfolio-repository';
import { SectionHeader } from '../../shared/ui/section-header/section-header';
import { SkillsPanel } from './skills-panel/skills-panel';

@Component({
  selector: 'app-about-section',
  imports: [TranslocoPipe, SectionHeader, SkillsPanel],
  templateUrl: './about-section.html',
  styleUrl: './about-section.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutSection {
  private readonly repository = inject(PortfolioRepository);

  protected readonly profile = toSignal(this.repository.getProfile());
  protected readonly skills = toSignal(this.repository.getSkills(), { initialValue: [] });
}
