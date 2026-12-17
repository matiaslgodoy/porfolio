import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

/** Etiqueta y título de una sección. Un salto de línea (`\n`) en el título se respeta. */
@Component({
  selector: 'app-section-header',
  templateUrl: './section-header.html',
  styleUrl: './section-header.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.centered]': 'centered()' },
})
export class SectionHeader {
  readonly label = input.required<string>();
  readonly title = input<string>('');
  readonly centered = input(false);

  protected readonly titleLines = computed(() => this.title().split('\n'));
}
