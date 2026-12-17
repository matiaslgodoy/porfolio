import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map, shareReplay } from 'rxjs';
import {
  Education,
  Experience,
  Language,
  Page,
  Profile,
  SkillCategory,
  StackItem,
} from '../models/portfolio.models';
import { PortfolioRepository } from './portfolio-repository';

const DATA_PATH = 'data';

/** Implementación que lee los datos desde los JSON de `public/data`. */
@Injectable()
export class JsonPortfolioRepository extends PortfolioRepository {
  private readonly http = inject(HttpClient);
  private readonly cache = new Map<string, Observable<unknown>>();

  getProfile(): Observable<Profile> {
    return this.load<Profile>('profile');
  }

  getSkills(): Observable<readonly SkillCategory[]> {
    return this.load<SkillCategory[]>('skills');
  }

  getExperience(offset: number, limit: number): Observable<Page<Experience>> {
    return this.load<Experience[]>('experience').pipe(
      map((all) => ({ items: all.slice(offset, offset + limit), total: all.length })),
    );
  }

  getStack(): Observable<readonly StackItem[]> {
    return this.load<StackItem[]>('stack');
  }

  getEducation(): Observable<readonly Education[]> {
    return this.load<Education[]>('education');
  }

  getLanguages(): Observable<readonly Language[]> {
    return this.load<Language[]>('languages');
  }

  private load<T>(resource: string): Observable<T> {
    let request = this.cache.get(resource);
    if (!request) {
      request = this.http.get<T>(`${DATA_PATH}/${resource}.json`).pipe(shareReplay(1));
      this.cache.set(resource, request);
    }
    return request as Observable<T>;
  }
}
