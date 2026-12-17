import {
  EnvironmentProviders,
  inject,
  isDevMode,
  makeEnvironmentProviders,
  provideAppInitializer,
} from '@angular/core';
import { provideTransloco } from '@jsverse/transloco';
import { firstValueFrom } from 'rxjs';
import { AVAILABLE_LANGUAGES, DEFAULT_LANGUAGE } from './languages';
import { LanguageService } from './language.service';
import { TranslocoHttpLoader } from './transloco-http-loader';

/** Configura Transloco y carga el idioma inicial antes de mostrar la app. */
export function provideI18n(): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideTransloco({
      config: {
        availableLangs: AVAILABLE_LANGUAGES.map((language) => language.id),
        defaultLang: DEFAULT_LANGUAGE,
        fallbackLang: DEFAULT_LANGUAGE,
        // Vuelve a pintar las plantillas cuando cambia el idioma.
        reRenderOnLangChange: true,
        // En desarrollo avisa en consola si falta una clave.
        prodMode: !isDevMode(),
        missingHandler: { useFallbackTranslation: true },
      },
      loader: TranslocoHttpLoader,
    }),
    // Espera al diccionario del idioma elegido para no mostrar claves sin traducir.
    provideAppInitializer(() => firstValueFrom(inject(LanguageService).init())),
  ]);
}
