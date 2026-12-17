import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { TranslocoPipe } from '@jsverse/transloco';
import { PortfolioRepository } from '../../core/data/portfolio-repository';
import { SectionHeader } from '../../shared/ui/section-header/section-header';
import { ContactIcon } from './contact-icon/contact-icon';

@Component({
  selector: 'app-contact-section',
  imports: [TranslocoPipe, SectionHeader, ContactIcon],
  templateUrl: './contact-section.html',
  styleUrl: './contact-section.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactSection {
  protected readonly profile = toSignal(inject(PortfolioRepository).getProfile());
}
