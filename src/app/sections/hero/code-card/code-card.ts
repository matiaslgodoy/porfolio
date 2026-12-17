import { ChangeDetectionStrategy, Component } from '@angular/core';

/** Tarjeta decorativa con un "componente" de código. Puramente visual. */
@Component({
  selector: 'app-code-card',
  templateUrl: './code-card.html',
  styleUrl: './code-card.scss',
  host: { 'aria-hidden': 'true' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CodeCard {
  protected readonly stack = ['Angular 17+', 'TypeScript', '.NET Core', 'Azure DevOps'];
}
