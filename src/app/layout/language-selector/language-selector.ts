import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  inject,
  signal,
} from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { LanguageService } from '../../core/i18n/language.service';
import { AVAILABLE_LANGUAGES, LanguageId } from '../../core/i18n/languages';

/** Desplegable para elegir el idioma de la página. */
@Component({
  selector: 'app-language-selector',
  imports: [TranslocoPipe],
  templateUrl: './language-selector.html',
  styleUrl: './language-selector.scss',
  host: {
    '(document:click)': 'closeIfOutside($event)',
    '(keydown.escape)': 'close()',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LanguageSelector {
  private readonly language = inject(LanguageService);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly languages = AVAILABLE_LANGUAGES;
  protected readonly open = signal(false);
  protected readonly current = computed(
    () => this.languages.find((l) => l.id === this.language.current()) ?? this.languages[0],
  );

  protected toggle(): void {
    this.open.update((open) => !open);
  }

  protected select(id: LanguageId): void {
    this.language.use(id);
    this.close();
  }

  protected close(): void {
    this.open.set(false);
  }

  protected closeIfOutside(event: Event): void {
    if (!this.host.nativeElement.contains(event.target as Node)) {
      this.close();
    }
  }
}
