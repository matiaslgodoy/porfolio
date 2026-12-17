import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { CursorGlow } from './layout/cursor-glow/cursor-glow';
import { Navbar } from './layout/navbar/navbar';
import { ScrollProgress } from './layout/scroll-progress/scroll-progress';
import { SiteFooter } from './layout/site-footer/site-footer';
import { AboutSection } from './sections/about/about-section';
import { ContactSection } from './sections/contact/contact-section';
import { EducationSection } from './sections/education/education-section';
import { ExperienceSection } from './sections/experience/experience-section';
import { HeroSection } from './sections/hero/hero-section';
import { StackSection } from './sections/stack/stack-section';
import { TrackSectionDirective } from './shared/directives/track-section.directive';

@Component({
  selector: 'app-root',
  imports: [
    TranslocoPipe,
    ScrollProgress,
    CursorGlow,
    Navbar,
    SiteFooter,
    TrackSectionDirective,
    HeroSection,
    AboutSection,
    ExperienceSection,
    StackSection,
    EducationSection,
    ContactSection,
  ],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {}
