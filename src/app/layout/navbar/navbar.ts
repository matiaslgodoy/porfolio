import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { NAV_LINKS } from '../../core/navigation/nav-links';
import { ActiveSectionService } from '../../core/services/active-section.service';
import { LanguageSelector } from '../language-selector/language-selector';
import { ThemeToggle } from '../theme-toggle/theme-toggle';

@Component({
  selector: 'app-navbar',
  imports: [TranslocoPipe, LanguageSelector, ThemeToggle],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Navbar {
  protected readonly links = NAV_LINKS;
  protected readonly activeId = inject(ActiveSectionService).activeId;
  protected readonly menuOpen = signal(false);

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }
}
