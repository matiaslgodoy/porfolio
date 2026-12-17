import { ChangeDetectionStrategy, Component, DOCUMENT, inject, signal } from '@angular/core';

/** Barra superior que indica cuánto se recorrió de la página. */
@Component({
  selector: 'app-scroll-progress',
  template: '',
  styles: `
    :host {
      position: fixed;
      top: 0;
      left: 0;
      height: 2px;
      background: var(--gradient);
      z-index: 200;
      transition: width 0.1s;
    }
  `,
  host: {
    '[style.width.%]': 'progress()',
    '(window:scroll)': 'update()',
    '(window:resize)': 'update()',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ScrollProgress {
  private readonly document = inject(DOCUMENT);
  protected readonly progress = signal(0);

  protected update(): void {
    const root = this.document.documentElement;
    const max = root.scrollHeight - root.clientHeight;
    this.progress.set(max > 0 ? (root.scrollTop / max) * 100 : 0);
  }
}
