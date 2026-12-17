import {
  DestroyRef,
  Directive,
  ElementRef,
  OnInit,
  effect,
  inject,
  input,
  output,
  signal,
  untracked,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ViewportService } from '../../core/services/viewport.service';

/**
 * Se coloca en un elemento "centinela" al final de una lista y emite
 * `appInfiniteScroll` cada vez que está a la vista y la carga está habilitada.
 * Si tras una carga el centinela sigue visible, vuelve a emitir.
 */
@Directive({ selector: '[appInfiniteScroll]' })
export class InfiniteScrollDirective implements OnInit {
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly viewport = inject(ViewportService);
  private readonly destroyRef = inject(DestroyRef);

  readonly disabled = input(false, { alias: 'infiniteScrollDisabled' });
  readonly appInfiniteScroll = output<void>();

  private readonly inView = signal(false);

  constructor() {
    effect(() => {
      if (this.inView() && !this.disabled()) {
        untracked(() => this.appInfiniteScroll.emit());
      }
    });
  }

  ngOnInit(): void {
    this.viewport
      .observe(this.element.nativeElement, { rootMargin: '0px 0px 150px 0px' })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((entry) => this.inView.set(entry.isIntersecting));
  }
}
