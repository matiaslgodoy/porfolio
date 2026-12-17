import { TestBed } from '@angular/core/testing';
import { FakePortfolioRepository } from '../testing/fake-portfolio-repository';
import { App } from './app';
import { PortfolioRepository } from './core/data/portfolio-repository';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [{ provide: PortfolioRepository, useClass: FakePortfolioRepository }],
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
    const ids = [...(fixture.nativeElement as HTMLElement).querySelectorAll('main > section')].map((s) => s.id);
    expect(ids).toEqual(['hero', 'about', 'experience', 'stack', 'education', 'contact']);
  });
});
