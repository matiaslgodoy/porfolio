import { TestBed } from '@angular/core/testing';
import { BehaviorSubject, Observable, map } from 'rxjs';
import {
  FakePortfolioRepository,
  experienceStub,
} from '../../../testing/fake-portfolio-repository';
import { PortfolioRepository } from '../../core/data/portfolio-repository';
import { Experience, Page } from '../../core/models/portfolio.models';
import { EXPERIENCE_PAGE_SIZE, ExperienceFeed } from './experience-feed';

/** Repositorio que reemite al "cambiar de idioma", como el real. */
class SwitchingLanguageRepository extends FakePortfolioRepository {
  readonly lang$ = new BehaviorSubject<'es' | 'en'>('es');

  override getExperience(offset: number, limit: number): Observable<Page<Experience>> {
    return this.lang$.pipe(
      map((lang) => {
        const all = experienceStub(7).map((job) => ({ ...job, role: `${job.role} (${lang})` }));
        return { items: all.slice(offset, offset + limit), total: all.length };
      }),
    );
  }
}

describe('ExperienceFeed', () => {
  let feed: ExperienceFeed;
  let repository: SwitchingLanguageRepository;

  beforeEach(() => {
    repository = new SwitchingLanguageRepository();
    TestBed.configureTestingModule({
      providers: [ExperienceFeed, { provide: PortfolioRepository, useValue: repository }],
    });
    feed = TestBed.inject(ExperienceFeed);
    TestBed.tick();
  });

  it('starts with the first page', () => {
    expect(feed.items().length).toBe(EXPERIENCE_PAGE_SIZE);
    expect(feed.hasMore()).toBe(true);
    expect(feed.loading()).toBe(false);
  });

  it('loads one more page each time', () => {
    feed.loadNext();
    TestBed.tick();
    expect(feed.items().length).toBe(EXPERIENCE_PAGE_SIZE * 2);
  });

  it('stops when every item is loaded', () => {
    for (let i = 0; i < 10; i++) {
      feed.loadNext();
      TestBed.tick();
    }
    expect(feed.items().length).toBe(7);
    expect(feed.hasMore()).toBe(false);
  });

  it('keeps the loaded items when the language changes', () => {
    feed.loadNext();
    TestBed.tick();
    repository.lang$.next('en');

    expect(feed.items().length).toBe(EXPERIENCE_PAGE_SIZE * 2);
    expect(feed.items()[0].role).toContain('(en)');
  });
});
