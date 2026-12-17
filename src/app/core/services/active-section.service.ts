import { DestroyRef, Injectable, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ViewportService } from './viewport.service';

/** Considera activa la sección que cruza la franja central de la pantalla. */
const CENTER_BAND: IntersectionObserverInit = { rootMargin: '-45% 0px -50% 0px' };

/** Lleva la cuenta de qué sección de la página está a la vista. */
@Injectable({ providedIn: 'root' })
export class ActiveSectionService {
  private readonly viewport = inject(ViewportService);

  readonly activeId = signal<string>('');

  track(element: HTMLElement, destroyRef: DestroyRef): void {
    this.viewport
      .observe(element, CENTER_BAND)
      .pipe(takeUntilDestroyed(destroyRef))
      .subscribe((entry) => {
        if (entry.isIntersecting) {
          this.activeId.set(element.id);
        }
      });
  }
}
