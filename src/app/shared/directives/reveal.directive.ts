import { DestroyRef, Directive, ElementRef, OnInit, inject, input, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { take, filter, delay } from 'rxjs';
import { ViewportService } from '../../core/services/viewport.service';

const STEP_MS = 80;

/** Agrega la clase `visible` la primera vez que el elemento entra en pantalla. */
@Directive({
  selector: '[appReveal]',
  host: { '[class.visible]': 'visible()' },
})
export class RevealDirective implements OnInit {
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly viewport = inject(ViewportService);
  private readonly destroyRef = inject(DestroyRef);

  /** Posición en la lista, para escalonar la animación. */
  readonly appReveal = input<number | ''>(0);

  protected readonly visible = signal(false);

  ngOnInit(): void {
    const index = Number(this.appReveal()) || 0;
    this.viewport
      .observe(this.element.nativeElement, { threshold: 0.1 })
      .pipe(
        filter((entry) => entry.isIntersecting),
        take(1),
        delay((index % 6) * STEP_MS),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(() => this.visible.set(true));
  }
}
