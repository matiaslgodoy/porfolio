import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { ThemeService } from '../../core/services/theme.service';

@Component({
  selector: 'app-theme-toggle',
  imports: [TranslocoPipe],
  template: `
    <span class="icon" aria-hidden="true">🌙</span>
    <button
      type="button"
      class="toggle-btn"
      [class.light]="theme.isLight()"
      [attr.aria-pressed]="theme.isLight()"
      [attr.aria-label]="'theme.toggle' | transloco"
      (click)="theme.toggle()"
    ></button>
    <span class="icon" aria-hidden="true">☀️</span>
  `,
  styles: `
    :host {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    .icon {
      font-size: 0.85rem;
      user-select: none;
    }
    @media (max-width: 420px) {
      .icon {
        display: none;
      }
    }
    .toggle-btn {
      width: 44px;
      height: 24px;
      border-radius: 12px;
      background: var(--surface);
      border: 1px solid var(--border);
      cursor: pointer;
      position: relative;
      flex-shrink: 0;
      transition: background var(--transition);

      &::after {
        content: '';
        position: absolute;
        top: 3px;
        left: 3px;
        width: 16px;
        height: 16px;
        border-radius: 50%;
        background: var(--accent);
        transition: transform var(--transition);
      }

      &.light::after {
        transform: translateX(20px);
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ThemeToggle {
  protected readonly theme = inject(ThemeService);
}
