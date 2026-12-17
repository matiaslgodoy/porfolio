import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Language } from '../../../core/models/portfolio.models';

@Component({
  selector: 'app-language-list',
  template: `
    @for (language of languages(); track language.name) {
      <div class="lang-card">
        <span class="lang-flag" aria-hidden="true">{{ language.flag }}</span>
        <div class="lang-name">{{ language.name }}</div>
        <div class="lang-level">{{ language.level }}</div>
      </div>
    }
  `,
  styles: `
    :host {
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
    }
    .lang-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 8px;
      padding: 1.25rem 2rem;
      text-align: center;
      min-width: 120px;
    }
    .lang-flag {
      font-size: 1.5rem;
      display: block;
      margin-bottom: 0.5rem;
    }
    .lang-name {
      font-family: 'Syne', sans-serif;
      font-weight: 700;
      margin-bottom: 0.35rem;
    }
    .lang-level {
      font-size: 0.7rem;
      color: var(--text-muted);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LanguageList {
  readonly languages = input.required<readonly Language[]>();
}
