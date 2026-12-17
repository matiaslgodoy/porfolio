import { Injectable, computed, inject, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { switchMap } from 'rxjs';
import { PortfolioRepository } from '../../core/data/portfolio-repository';

export const EXPERIENCE_PAGE_SIZE = 3;

/**
 * Estado paginado de la experiencia. Guarda cuántos puestos hay que mostrar y
 * le pide al repositorio esa cantidad. Como el repositorio vuelve a emitir al
 * cambiar de idioma, los puestos ya cargados se reemplazan por su traducción
 * sin perder la posición del scroll.
 */
@Injectable()
export class ExperienceFeed {
  private readonly repository = inject(PortfolioRepository);

  private readonly limit = signal(EXPERIENCE_PAGE_SIZE);
  private readonly page = toSignal(
    toObservable(this.limit).pipe(switchMap((limit) => this.repository.getExperience(0, limit))),
  );

  readonly items = computed(() => this.page()?.items ?? []);
  readonly hasMore = computed(() => {
    const page = this.page();
    return !page || page.items.length < page.total;
  });
  readonly loading = computed(() => {
    const page = this.page();
    return !page || page.items.length < Math.min(this.limit(), page.total);
  });

  loadNext(): void {
    if (!this.loading() && this.hasMore()) {
      this.limit.update((limit) => limit + EXPERIENCE_PAGE_SIZE);
    }
  }
}
