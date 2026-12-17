import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';

@Component({
  selector: 'app-site-footer',
  imports: [TranslocoPipe],
  template: `
    <footer>
      © {{ year }} Matias Luis Godoy Kosinski · {{ 'footer.builtWith' | transloco }}
      <span class="heart">❤</span> {{ 'footer.andAngular' | transloco }}
    </footer>
  `,
  styles: `
    footer {
      padding: 2rem;
      text-align: center;
      border-top: 1px solid var(--border);
      font-size: 0.72rem;
      color: var(--text-muted);
      position: relative;
      z-index: 1;
    }
    .heart {
      color: var(--accent);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiteFooter {
  protected readonly year = new Date().getFullYear();
}
