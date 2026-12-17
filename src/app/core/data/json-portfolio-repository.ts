import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map, shareReplay, switchMap } from 'rxjs';
import { LanguageService } from '../i18n/language.service';
import { LanguageId } from '../i18n/languages';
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

/** Implementación que lee los datos desde los JSON de `public/data/<idioma>`. */
@Injectable()
export class JsonPortfolioRepository extends PortfolioRepository {
  private readonly http = inject(HttpClient);
  private readonly language = inject(LanguageService);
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

  /**
   * Devuelve el recurso en el idioma activo y vuelve a emitir cuando el idioma cambia.
   * `switchMap` descarta la petición anterior si el usuario cambia de idioma a mitad de carga.
   */
  private load<T>(resource: string): Observable<T> {
    return this.language.changes$.pipe(switchMap((lang) => this.fetch<T>(lang, resource)));
  }

  /** Cada archivo se descarga una sola vez por idioma. */
  private fetch<T>(lang: LanguageId, resource: string): Observable<T> {
    const key = `${lang}/${resource}`;
    let request = this.cache.get(key);
    if (!request) {
      request = this.http.get<T>(`${DATA_PATH}/${key}.json`).pipe(shareReplay(1));
      this.cache.set(key, request);
    }
    return request as Observable<T>;
  }
}
