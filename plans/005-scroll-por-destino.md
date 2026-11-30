# Plan 005 · Reservar el scroll suave para la navegación entre secciones

> Ejecuta las verificaciones en orden. Actualiza la fila 005 de `plans/README.md` al terminar.
>
> Antes de editar, ejecuta `git diff 5442061 -- src/styles/global.css src/components/ApproachSection.astro src/components/LegalPage.astro` y `git status --short`. Si el plan 002 ya cambió la secuencia de tarjetas, conserva ese cambio. Revalida cualquier cambio de ID, ubicación del ancla o reglas de scroll antes de seguir.

## Estado

| Prioridad | Esfuerzo | Riesgo | Dependencias | Categoría | Base |
|---|---|---|---|---|---|
| P3 | S | Medio | 002 si se ejecutan ambos | Navegación y accesibilidad | `5442061`, 2026-11-30 |

## Contexto

El scroll suave actual se aplica a toda la página con movimiento normal. «Saltar al contenido» comparte así el comportamiento de los enlaces para explorar secciones. La navegación entre idiomas y la barra personalizada ya tienen comportamientos propios.

- `src/styles/global.css:35` contiene `@media (prefers-reduced-motion: no-preference) { html { scroll-behavior: smooth; } }`.
- `src/components/Landing.astro:22` y `src/components/LegalPage.astro:24` usan `href="#main"` y un `main` con `tabindex="-1"`. `src/components/ApproachSection.astro:17` sitúa `#approach` antes de la sección fijada.
- `src/components/LegalPage.astro:51` enlaza cada título legal por su ID. En la línea 184 aplica un margen de scroll de 2 rem a los títulos.
- `src/components/PageScrollbar.astro:120` y `:137` usan `behavior: 'instant'` para arrastre y teclado.

## Alcance y herramientas

Edita `src/styles/global.css`, el elemento que ya tiene `id="approach"` en `src/components/ApproachSection.astro` y los encabezados con ID enlazados por el índice en `src/components/LegalPage.astro`. Mantén IDs, URL, historial, `scroll-margin`, foco nativo, navegación de idioma y barra personalizada. Sigue las capas CSS existentes, la consulta de movimiento y los atributos `data-*`. Consulta la guía de estilos de `AGENTS.md`.

Ejecuta `pnpm build` y `git diff --check`. Si hace falta, inicia `pnpm astro dev --background`. El repositorio carece de runner, lint y typecheck configurados. Prueba en Chromium y en Safari o Firefox si el entorno los ofrece.

## Pasos

1. **Identificar destinos de exploración.** Añade `data-smooth-scroll-target` a `#approach` y a los encabezados legales referenciados desde su índice. Conserva los enlaces y destinos originales. Verifica en las landings que `document.querySelectorAll('[data-smooth-scroll-target]')` devuelve solo `#approach`. En los documentos legales debe haber un destino marcado por entrada del índice y `#main` queda sin marca.
2. **Aplicar la mejora por destino.** Dentro de la consulta de movimiento normal, prueba `html:has([data-smooth-scroll-target]:target) { scroll-behavior: smooth; }` como reemplazo de la regla universal. Mantén `auto` como comportamiento base. Con esto un navegador sin soporte de la regla conserva enlaces nativos que saltan al destino. Evita interceptar clics, empujar estados de historial o reenfocar mediante JavaScript en este plan.

   Verifica desde una página sin hash. En ambas landings, al activar «Cómo trabajamos», el primer desplazamiento debe tener al menos una posición intermedia antes de asentarse en `#approach` y la URL debe conservar el fragmento. Para comprobarlo, arma un muestreo de `scrollY` por `requestAnimationFrame` antes de activar el enlace. En una ruta legal, haz la misma prueba con una entrada del índice y confirma el margen del título. Con movimiento reducido, tras el primer frame posterior a la activación, espera el destino ya alcanzado y `getComputedStyle(document.documentElement).scrollBehavior === 'auto'`.
3. **Verificar el salto accesible y la navegación existente.** Desde un estado con el fragmento de exploración (y desde una página recién abierta), activa «Saltar al contenido» mediante teclado. Espera `location.hash === '#main'`, `document.activeElement.id === 'main'` y salto inmediato. Verifica Atrás y Adelante, apertura directa de `/es/#approach` y un fragmento legal, y que Arriba, Abajo, Inicio y Fin en el scrollbar siguen siendo inmediatos. Conserva los enlaces entre EN y ES.

## Pruebas y criterio de cierre

- `/`, `/es/`, `/privacy/` y `/es/privacidad/` satisfacen los pasos en ambos modos de movimiento. Los primeros clics a destinos marcados animan cuando el navegador admite la regla. El salto accesible y la barra conservan foco y posición esperados.
- `pnpm build` y `git diff --check` pasan. El diff se limita a los archivos del alcance y al estado del índice.

## Cuándo detenerse

Si con la regla propuesta el primer clic a un destino marcado sigue saltando en un navegador objetivo, registra navegador, URL, hash y las posiciones muestreadas. Devuelve una decisión sobre la compatibilidad esperada antes de introducir navegación programática o de ampliar el alcance.

## Mantenimiento

Al añadir una nueva ancla, aplica la marca si enlaza contenido que el usuario quiere explorar. Reserva los enlaces de salto para navegación inmediata y comprueba que la barra mantenga scroll directo.
