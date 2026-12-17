import { EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { JsonPortfolioRepository } from './json-portfolio-repository';
import { PortfolioRepository } from './portfolio-repository';

/** Registra la fuente de datos del porfolio. Cambiar de origen solo toca este archivo. */
export function providePortfolioData(): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: PortfolioRepository, useClass: JsonPortfolioRepository },
  ]);
}
