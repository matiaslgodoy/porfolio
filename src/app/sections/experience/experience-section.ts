import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { InfiniteScrollDirective } from '../../shared/directives/infinite-scroll.directive';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { SectionHeader } from '../../shared/ui/section-header/section-header';
import { ExperienceFeed } from './experience-feed';
import { ExperienceItem } from './experience-item/experience-item';

@Component({
  selector: 'app-experience-section',
  imports: [TranslocoPipe, SectionHeader, ExperienceItem, RevealDirective, InfiniteScrollDirective],
  providers: [ExperienceFeed],
  templateUrl: './experience-section.html',
  styleUrl: './experience-section.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExperienceSection {
  protected readonly feed = inject(ExperienceFeed);
}
