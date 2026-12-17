import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { SkillCategory } from '../../../core/models/portfolio.models';

@Component({
  selector: 'app-skills-panel',
  template: `
    @for (category of categories(); track category.label) {
      <div class="category">
        <div class="category-label">{{ category.label }}</div>
        <div class="tags">
          @for (skill of category.skills; track skill.name) {
            <span class="chip" [class.featured]="skill.featured">{{ skill.name }}</span>
          }
        </div>
      </div>
    }
  `,
  styles: `
    :host {
      display: block;
    }
    .category {
      margin-bottom: 2rem;
    }
    .category-label {
      font-size: 0.65rem;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      color: var(--accent-3);
      margin-bottom: 0.75rem;
    }
    .tags {
      display: flex;
      flex-wrap: wrap;
      gap: 0.4rem;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SkillsPanel {
  readonly categories = input.required<readonly SkillCategory[]>();
}
