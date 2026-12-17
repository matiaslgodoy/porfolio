import { Observable, of } from 'rxjs';
import { PortfolioRepository } from '../app/core/data/portfolio-repository';
import {
  Education,
  Experience,
  Language,
  Page,
  Profile,
  SkillCategory,
  StackItem,
} from '../app/core/models/portfolio.models';

export const PROFILE_STUB: Profile = {
  firstName: 'Matias',
  lastName: 'Godoy',
  fullName: 'Matias Luis Godoy Kosinski',
  headline: 'Frontend Tech Lead',
  highlight: 'Angular & .NET',
  experienceYears: '+10 años',
  location: 'Málaga',
  availability: 'Disponible',
  summary: 'Resumen',
  stats: [{ value: '10+', label: 'Años' }],
  about: { title: 'Sobre mí', paragraphs: [], interests: [] },
  contact: { message: 'Hola', links: [] },
};

export function experienceStub(count: number): Experience[] {
  return Array.from({ length: count }, (_, i) => ({
    id: `job-${i}`,
    company: `Empresa ${i}`,
    role: 'Developer',
    start: '2020-01',
    end: '2020-12',
    location: 'Remoto',
    clients: [],
    highlights: [],
    skills: [],
  }));
}

/** Repositorio en memoria para tests: no hace peticiones HTTP. */
export class FakePortfolioRepository extends PortfolioRepository {
  experience = experienceStub(7);

  getProfile(): Observable<Profile> {
    return of(PROFILE_STUB);
  }
  getSkills(): Observable<readonly SkillCategory[]> {
    return of([]);
  }
  getExperience(offset: number, limit: number): Observable<Page<Experience>> {
    return of({
      items: this.experience.slice(offset, offset + limit),
      total: this.experience.length,
    });
  }
  getStack(): Observable<readonly StackItem[]> {
    return of([]);
  }
  getEducation(): Observable<readonly Education[]> {
    return of([]);
  }
  getLanguages(): Observable<readonly Language[]> {
    return of([]);
  }
}
