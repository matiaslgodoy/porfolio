import { DeferBlockBehavior, TestBed } from '@angular/core/testing';
import { FakePortfolioRepository } from '../testing/fake-portfolio-repository';
import { getTranslocoTestingModule } from '../testing/transloco-testing';
import { App } from './app';
import { PortfolioRepository } from './core/data/portfolio-repository';
import { LanguageService } from './core/i18n/language.service';

describe('App', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [App, getTranslocoTestingModule()],
      providers: [{ provide: PortfolioRepository, useClass: FakePortfolioRepository }],
      // Las secciones diferidas quedan en su placeholder: jsdom no tiene IntersectionObserver.
      deferBlockBehavior: DeferBlockBehavior.Manual,
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the name in the hero', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const heading = (fixture.nativeElement as HTMLElement).querySelector('h1')?.textContent;
    expect(heading).toContain('Matias');
    expect(heading).toContain('Godoy');
  });

  it('should keep every section anchor in the page', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const ids = [...(fixture.nativeElement as HTMLElement).querySelectorAll('main > section')].map(
      (s) => s.id,
    );
    expect(ids).toEqual(['hero', 'about', 'experience', 'stack', 'education', 'contact']);
  });

  it('should translate the menu when the language changes', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const firstLink = () =>
      (fixture.nativeElement as HTMLElement).querySelector('.nav-links a')?.textContent?.trim();
    expect(firstLink()).toBe('Inicio');

    TestBed.inject(LanguageService).use('en');
    await fixture.whenStable();

    expect(firstLink()).toBe('Home');
    expect(document.documentElement.lang).toBe('en');
  });
});
