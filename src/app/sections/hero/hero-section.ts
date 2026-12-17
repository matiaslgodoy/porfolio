import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { PortfolioRepository } from '../../core/data/portfolio-repository';
import { CodeCard } from './code-card/code-card';

@Component({
  selector: 'app-hero-section',
  imports: [CodeCard],
  templateUrl: './hero-section.html',
  styleUrl: './hero-section.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroSection {
  protected readonly profile = toSignal(inject(PortfolioRepository).getProfile());
}
