import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { TranslocoPipe } from '@jsverse/transloco';
import { PortfolioRepository } from '../../core/data/portfolio-repository';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { SectionHeader } from '../../shared/ui/section-header/section-header';

@Component({
  selector: 'app-stack-section',
  imports: [TranslocoPipe, SectionHeader, RevealDirective],
  templateUrl: './stack-section.html',
  styleUrl: './stack-section.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StackSection {
  protected readonly stack = toSignal(inject(PortfolioRepository).getStack(), { initialValue: [] });
}
