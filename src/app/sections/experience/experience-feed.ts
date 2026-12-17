import { DestroyRef, Injectable, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { finalize } from 'rxjs';
import { PortfolioRepository } from '../../core/data/portfolio-repository';
import { Experience } from '../../core/models/portfolio.models';

export const EXPERIENCE_PAGE_SIZE = 3;

/**
 * Estado paginado de la experiencia: pide al repositorio el siguiente bloque
 * y lo acumula. El componente solo lo muestra y avisa cuándo cargar más.
 */
@Injectable()
export class ExperienceFeed {
  private readonly repository = inject(PortfolioRepository);
  private readonly destroyRef = inject(DestroyRef);

  private readonly total = signal<number | null>(null);

  readonly items = signal<readonly Experience[]>([]);
  readonly loading = signal(false);
  readonly hasMore = computed(() => {
    const total = this.total();
    return total === null || this.items().length < total;
  });

  loadNext(): void {
    if (this.loading() || !this.hasMore()) {
      return;
    }
    this.loading.set(true);
    this.repository
      .getExperience(this.items().length, EXPERIENCE_PAGE_SIZE)
      .pipe(
        finalize(() => this.loading.set(false)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((page) => {
        this.items.update((current) => [...current, ...page.items]);
        this.total.set(page.total);
      });
  }
}
