# Porfolio

Porfolio personal de Matias Godoy construido con Angular.

## Desarrollo

```bash
npm install
npm start
```

Abrir `http://localhost:4200/`.

## Tests y build

```bash
npm test
npm run build
```

El resultado del build queda en `dist/porfolio/browser`.

## Estructura

```
public/data/es|en/    Contenido del porfolio en JSON, una carpeta por idioma
public/i18n/          Textos de la interfaz (Transloco), un archivo por idioma
src/app/
  core/
    models/           Interfaces de los datos
    data/             PortfolioRepository (abstracción) y su implementación con JSON
    i18n/             Configuración de Transloco y LanguageService
    services/         Tema, sección activa y observador de viewport
    navigation/       Secciones del menú
  shared/
    directives/       Revelado al entrar en pantalla, scroll infinito, seguimiento de secciones
    pipes/            Formato de fechas y duraciones
    ui/               Componentes reutilizables (encabezado de sección)
  layout/             Navegación, selector de idioma, cambio de tema, barra de progreso, footer
  sections/           Una carpeta por sección de la página
```

### Actualizar el contenido

El contenido está en `public/data/es/*.json` y `public/data/en/*.json`, con la misma estructura en
los dos idiomas. Para agregar un puesto nuevo basta con añadirlo al principio de `experience.json`
en ambas carpetas; la duración se calcula sola a partir de `start` y `end`
(`end: null` significa puesto actual).

### Carga progresiva

- Cada sección se descarga y se muestra recién cuando llega a la pantalla (`@defer (on viewport)`).
- La experiencia se carga de a 3 puestos a medida que se hace scroll (`ExperienceFeed` +
  directiva `appInfiniteScroll`).

### Idiomas (Transloco)

- **Textos de la interfaz** (menú, botones, títulos): `public/i18n/es.json` y `en.json`. En las
  plantillas se usan con el pipe: `{{ 'nav.about' | transloco }}`. Las claves deben existir en los
  dos archivos.
- **Contenido**: el repositorio lee `public/data/<idioma>/` y vuelve a emitir al cambiar de idioma,
  así que los componentes se actualizan solos.
- **`LanguageService`** es el único punto que habla con Transloco: elige el idioma inicial
  (guardado → navegador → español), lo guarda en `localStorage` y actualiza `<html lang>`.
- Para sumar un idioma: agregarlo en `core/i18n/languages.ts`, crear `public/i18n/<id>.json` y la
  carpeta `public/data/<id>/`.
