# I Rally & Concentración Histórica Classic Motor

Plataforma web oficial (frontend) del **I Rally & Concentración Histórica Classic Motor**.
Trabajo evaluable **DIW-T1** · Joyfe · DAW · Diseño de Interfaces Web · Navidad 2026/2027.

## Enlaces

- **Repositorio público:** `PENDIENTE → https://github.com/<usuario>/classic-motor-rally`
- **Aplicación desplegada:** `PENDIENTE → https://<proyecto>.vercel.app`
- **Guía de estilo en vivo:** `<URL desplegada>/guia-estilo`

> Sustituye los marcadores `PENDIENTE` por tus enlaces reales antes de entregar el ZIP.

## Estilo visual

Elegante, nostálgico, técnico y atemporal. Paleta en tonos **cuero**, **cromo**, **verde carreras (British Racing Green)** y **burdeos**, con latón como acento. Tipografías: Playfair Display (títulos), Source Sans 3 (texto) e IBM Plex Mono (datos técnicos).

## Secciones

| Ruta | Contenido |
|---|---|
| `/` | Banner del evento, vehículos destacados y mapa estático de localización |
| `/catalogo` | Listado filtrable (texto, categoría, década, potencia, orden) con tarjetas |
| `/catalogo/:id` | Ficha técnica detallada (año, categoría, potencia, historial…) |
| `/itinerario` | Programa de la jornada y mapa con las etapas de la ruta |
| `/inscripcion` | Formulario reactivo con validación (DNI/NIE, matrícula, edad, etc.) |
| `/guia-estilo` | Tokens de diseño en vivo, tipografía, botones en todos sus estados y componentes |

## Cumplimiento de requisitos técnicos

| Requisito | Dónde |
|---|---|
| Solo Standalone Components | Todos los componentes llevan `standalone: true`; sin NgModules; arranque con `bootstrapApplication` (`src/main.ts`) |
| `provideRouter` con todas las secciones + `/guia-estilo` | `src/app/app.config.ts` y `src/app/app.routes.ts` |
| Signals (`signal`, `computed`) en el filtrado del catálogo | `src/app/pages/catalogo/catalogo.component.ts` |
| Datos desde JSON local | `public/data/vehiculos.json` e `itinerario.json`, cargados en `src/app/services/` |
| Flexbox y CSS Grid propios | Todos los `.scss` de componentes |
| SCSS modular con tokens centralizados | `src/styles/_variables.scss` (colores, fuentes, espaciados, radios, sombras, breakpoints) |
| BEM, máximo 3 niveles de anidamiento | Bloques `.btn`, `.field`, `.vehicle-card`, `.timeline`… |
| Sin frameworks CSS | No se usa Bootstrap ni Tailwind |
| Mobile-first con 375 / 768 / 1440 px | Mixin `up()` en `src/styles/_mixins.scss` (`mobile`, `tablet`, `desktop`) |
| HTML5 semántico | `header`, `nav`, `main`, `section`, `article`, `footer` |
| `lang`, `alt` y `:focus-visible` | `src/index.html` (`lang="es"`), todas las `<img>` con `alt`, foco global en `src/styles/_reset.scss` |
| Git y despliegue | Historial de commits; `vercel.json`, `netlify.toml` y `public/_redirects` para el *fallback* de la SPA |

## Puesta en marcha

```bash
npm install
npm start        # http://localhost:4200
npm run build    # salida en dist/classic-motor-rally/browser
```

Requiere Node 20+ (Angular 19).

## Despliegue (Vercel)

1. Sube el repositorio a GitHub.
2. En Vercel: *Add New → Project* e importa el repositorio.
3. Vercel detecta `vercel.json` (build `npm run build`, salida `dist/classic-motor-rally/browser`, reescritura a `index.html` para las rutas de Angular).

## Estructura

```
public/data/            JSON mock (vehículos, itinerario)
public/img/             Ilustraciones SVG (vehículos, mapas, banner, logo)
src/styles/             _variables, _mixins, _reset, _layout, _typography, _buttons, _forms, _components
src/app/components/     vehiculo-card
src/app/pages/          inicio, catalogo, vehiculo-detalle, itinerario, inscripcion, guia-estilo
src/app/services/       vehiculos.service, itinerario.service
src/app/validators/     validadores del formulario
```

Los datos (evento, participantes, propietarios, historiales) son **ficticios** y con fines académicos. Las ilustraciones SVG son de elaboración propia.

## Declaración de uso de herramientas de apoyo e Inteligencia Artificial

- **Herramienta consultada:** Claude (Anthropic), asistente de IA.
- **Áreas del código donde prestó asistencia:** generación inicial de la estructura del proyecto Angular, componentes y páginas, servicios, validadores del formulario, estilos SCSS (tokens, mixins, bloques BEM), datos JSON de ejemplo, ilustraciones SVG y este README.
- **Validaciones realizadas por la herramienta:** revisión estática (sintaxis de los ficheros TypeScript, validez de los JSON, `alt` en todas las imágenes, balance y profundidad de anidamiento del SCSS y ratios de contraste de la paleta). **No se pudo ejecutar `ng build` en el entorno de generación.**
- **Validaciones que debe completar el alumno:** `npm install` + `npm run build`, revisión visual a 375, 768 y 1440 px, prueba del formulario y del filtrado, navegación por teclado y comprobación de la ruta `/guia-estilo` en producción.

> «El alumno debe ser capaz de explicar y modificar en directo cualquier parte de su código; lo que no sepa explicar no se considerará de su autoría».
