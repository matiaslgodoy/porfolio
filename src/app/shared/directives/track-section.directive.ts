import { DestroyRef, Directive, ElementRef, OnInit, inject } from '@angular/core';
import { ActiveSectionService } from '../../core/services/active-section.service';

/** Registra la sección (por su `id`) para resaltar el enlace activo del menú. */
@Directive({ selector: '[appTrackSection]' })
export class TrackSectionDirective implements OnInit {
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly activeSection = inject(ActiveSectionService);
  private readonly destroyRef = inject(DestroyRef);

  ngOnInit(): void {
    this.activeSection.track(this.element.nativeElement, this.destroyRef);
  }
}
