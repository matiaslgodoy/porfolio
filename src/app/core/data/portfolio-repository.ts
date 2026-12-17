import { Observable } from 'rxjs';
import {
  Education,
  Experience,
  Language,
  Page,
  Profile,
  SkillCategory,
  StackItem,
} from '../models/portfolio.models';

/**
 * Contrato de acceso a los datos del porfolio.
 * Los componentes dependen de esta abstracción y no de la fuente concreta
 * (JSON estático hoy, una API o un CMS mañana).
 */
export abstract class PortfolioRepository {
  abstract getProfile(): Observable<Profile>;
  abstract getSkills(): Observable<readonly SkillCategory[]>;
  abstract getExperience(offset: number, limit: number): Observable<Page<Experience>>;
  abstract getStack(): Observable<readonly StackItem[]>;
  abstract getEducation(): Observable<readonly Education[]>;
  abstract getLanguages(): Observable<readonly Language[]>;
}
