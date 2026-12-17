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
public/data/          Contenido del porfolio en JSON (perfil, experiencia, stack, formación...)
src/app/
  core/
    models/           Interfaces de los datos
    data/             PortfolioRepository (abstracción) y su implementación con JSON
    services/         Tema, sección activa y observador de viewport
    navigation/       Secciones del menú
  shared/
    directives/       Revelado al entrar en pantalla, scroll infinito, seguimiento de secciones
    pipes/            Formato de fechas y duraciones
    ui/               Componentes reutilizables (encabezado de sección)
  layout/             Navegación, cambio de tema, barra de progreso, footer
  sections/           Una carpeta por sección de la página
```

### Actualizar el contenido

Todo el texto está en `public/data/*.json`. Para agregar un puesto nuevo basta con añadirlo al
principio de `experience.json`; la duración se calcula sola a partir de `start` y `end`
(`end: null` significa puesto actual).

### Carga progresiva

- Cada sección se descarga y se muestra recién cuando llega a la pantalla (`@defer (on viewport)`).
- La experiencia se carga de a 3 puestos a medida que se hace scroll (`ExperienceFeed` +
  directiva `appInfiniteScroll`).
