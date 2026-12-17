import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-site-footer',
  template: `
    <footer>
      © {{ year }} Matias Luis Godoy Kosinski · Construido con
      <span class="heart">❤</span> y mucho Angular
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
