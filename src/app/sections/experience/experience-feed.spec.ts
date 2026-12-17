import { TestBed } from '@angular/core/testing';
import { FakePortfolioRepository } from '../../../testing/fake-portfolio-repository';
import { PortfolioRepository } from '../../core/data/portfolio-repository';
import { EXPERIENCE_PAGE_SIZE, ExperienceFeed } from './experience-feed';

describe('ExperienceFeed', () => {
  let feed: ExperienceFeed;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [ExperienceFeed, { provide: PortfolioRepository, useClass: FakePortfolioRepository }],
    });
    feed = TestBed.inject(ExperienceFeed);
  });

  it('loads one page at a time', () => {
    feed.loadNext();
    expect(feed.items().length).toBe(EXPERIENCE_PAGE_SIZE);
    expect(feed.hasMore()).toBe(true);
  });

  it('stops when every item is loaded', () => {
    for (let i = 0; i < 10; i++) {
      feed.loadNext();
    }
    expect(feed.items().length).toBe(7);
    expect(feed.hasMore()).toBe(false);
  });
});
