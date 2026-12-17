import { DOCUMENT, Injectable, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Title } from '@angular/platform-browser';
import { TranslocoService, getBrowserLang } from '@jsverse/transloco';
import { Observable, map, take } from 'rxjs';
import { DEFAULT_LANGUAGE, LanguageId, isLanguageId } from './languages';

const STORAGE_KEY = 'lang';

/**
 * Punto único para leer y cambiar el idioma de la app.
 * Envuelve a Transloco para que el resto del código no dependa de la librería.
 */
@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly transloco = inject(TranslocoService);
  private readonly document = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly storage = this.document.defaultView?.localStorage;

  /** Idioma activo como Observable: emite al suscribirse y en cada cambio. */
  readonly changes$: Observable<LanguageId> = this.transloco.langChanges$.pipe(
    map((lang) => (isLanguageId(lang) ? lang : DEFAULT_LANGUAGE)),
  );

  /** Idioma activo como signal, cómodo para las plantillas. */
  readonly current = toSignal(this.changes$, { initialValue: DEFAULT_LANGUAGE });

  /** Elige el idioma inicial y descarga su diccionario. */
  init(): Observable<unknown> {
    const lang = this.initialLanguage();
    this.apply(lang);
    return this.transloco.load(lang);
  }

  use(lang: LanguageId): void {
    if (lang === this.current()) {
      return;
    }
    this.storage?.setItem(STORAGE_KEY, lang);
    this.apply(lang);
  }

  private apply(lang: LanguageId): void {
    this.transloco.setActiveLang(lang);
    this.document.documentElement.lang = lang;
    this.transloco
      .selectTranslate('meta.title', {}, lang)
      .pipe(take(1))
      .subscribe((text) => this.title.setTitle(text));
  }

  /** Prioridad: elección guardada → idioma del navegador → español. */
  private initialLanguage(): LanguageId {
    const stored = this.storage?.getItem(STORAGE_KEY);
    if (isLanguageId(stored)) {
      return stored;
    }
    const browser = getBrowserLang();
    return isLanguageId(browser) ? browser : DEFAULT_LANGUAGE;
  }
}
