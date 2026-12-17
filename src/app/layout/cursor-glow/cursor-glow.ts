import { ChangeDetectionStrategy, Component, ElementRef, inject } from '@angular/core';

/** Halo de luz que sigue al puntero. Mueve el elemento sin pasar por la detección de cambios. */
@Component({
  selector: 'app-cursor-glow',
  template: '',
  styles: `
    :host {
      width: 300px;
      height: 300px;
      border-radius: 50%;
      background: radial-gradient(circle, var(--glow) 0%, transparent 70%);
      position: fixed;
      top: 0;
      left: 0;
      pointer-events: none;
      z-index: 0;
      transform: translate(-50%, -50%);
      transition: opacity 0.3s;
    }
    @media (hover: none) {
      :host {
        display: none;
      }
    }
  `,
  host: {
    'aria-hidden': 'true',
    '(document:mousemove)': 'follow($event)',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CursorGlow {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  protected follow(event: MouseEvent): void {
    this.host.style.left = `${event.clientX}px`;
    this.host.style.top = `${event.clientY}px`;
  }
}
