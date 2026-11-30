# Plan 001 · Conectar la llamada a contacto con el montaje final

> Ejecuta las verificaciones en orden. Actualiza la fila 001 de `plans/README.md` al terminar.
>
> Antes de editar, ejecuta `git diff 5442061 -- src/components/ContactSection.astro src/components/ContactIntro.astro src/components/Landing.astro` y `git status --short`. Compara cualquier cambio con los extractos siguientes y conserva el trabajo local.

## Estado

| Prioridad | Esfuerzo | Riesgo | Dependencias | Categoría | Base |
|---|---|---|---|---|---|
| P1 | M | Bajo | Ninguna | Correctitud y ritmo | `5442061`, 2026-11-30 |

## Contexto

Importa es un estudio de desarrollo web para agencias. Las rutas `/` y `/es/` comparten componentes Astro. El botón «Hablemos» vuelve al inicio con `href="#"` mientras el formulario anterior tiene el envío deshabilitado. La introducción a ese formulario ocupa una pantalla y el montaje de contacto dura 1.855 ms. En Chromium a 1280 × 800 el montaje arrancó antes de que se viera el botón.

- `src/components/Landing.astro:81` compone `ContactIntro`, `ProjectEnquiry` y `<ContactSection {...copy.contact} />`.
- `src/components/ContactIntro.astro:14` aplica `min-block-size: 100dvh` con el título centrado y saltos de línea intencionales.
- `src/components/ContactSection.astro:23` calcula `delay: 75 * column + 46 * depth + 330 * level`. En la línea 57, el botón usa `href="#"`. En las líneas 230 y 266, el CSS anima cada bloque durante 490 ms y el observador espera que se vea el 30 % de la construcción.
- `src/content/landing.ts:4` exporta `contactEmail` por idioma. `src/components/SiteFooter.astro:42` muestra la convención `href={`mailto:${email}`}`. El envío deshabilitado se puede comprobar en `src/components/ProjectEnquiry.astro` buscando `type="submit" disabled`.

## Alcance y herramientas

Edita `src/components/ContactSection.astro`, `src/components/ContactIntro.astro` y la llamada e importación de `ContactSection` en `src/components/Landing.astro`. Conserva textos, campos, envío, destinos del pie, posiciones finales de los 41 bloques y lógica de reserva de altura del pie. Usa los estilos locales, props tipadas y atributos `data-*` de los componentes Astro. Para trabajar la animación, consulta las guías de componentes y estilos de `AGENTS.md`.

Ejecuta `pnpm build` con salida 0 y `git diff --check` sin mensajes. Para pruebas interactivas, usa `pnpm astro dev status` y, si hace falta, `pnpm astro dev --background`. Abre las dos rutas en Chromium y conserva la salida de consola. El proyecto carece de comandos configurados de lint, typecheck y pruebas. Mantén cualquier operación de git dentro del alcance autorizado.

## Pasos

1. **Conectar el CTA con el correo localizado.** Pasa `contactEmail[locale]` desde `Landing`, añade la prop requerida `email: string` a `ContactSection` y usa un enlace `mailto:`. Usa el correo como destino operativo mientras el envío siga deshabilitado. Verifica con `document.querySelector('.contact-action').getAttribute('href')`. Espera `mailto:hello@importa.pro` en `/` y `mailto:hola@importa.pro` en `/es/`. Verifica el atributo sin abrir el cliente de correo.
2. **Acercar el primer campo al título.** Sustituye el mínimo de pantalla completa en `ContactIntro` por un tamaño dependiente del contenido con padding fluido. Como punto de partida, usa `clamp(2.5rem, 8svh, 5rem)` de padding vertical y, si hace falta para el ritmo en escritorio, un mínimo de hasta `60svh` desde `62rem`. Conserva `#contact` y la jerarquía de encabezados. A 390 × 660, ejecuta `document.querySelector('#contact').scrollIntoView({behavior:'instant'})`. Comprueba que el borde superior de `#enquiry-name` esté entre 0 e `innerHeight` y debajo del título. Repite a 320 × 568 para detectar solapes y scroll horizontal.
3. **Sincronizar el montaje con el botón.** Observa `.contact-action` con un umbral de entrada cercano al 15 % y dispara la construcción una vez cuando se cumpla. Usa cuatro oleadas por nivel con variación menor por columna y profundidad. Empieza con 170 ms por nivel, hasta 120 ms de desfase adicional y 380 ms de caída. Conserva el orden de pintado por profundidad. Mantén el estado final visible sin JS, con movimiento reducido o si el botón ya está visible al inicializar. Si se activa movimiento reducido durante la espera o la caída, deja la escena terminada.

   Verifica desde arriba con movimiento normal. Lleva el botón a la vista y, una vez que `data-build-state` sea `building`, ejecuta `Math.max(...document.getAnimations().filter(a => a.effect?.target?.matches?.('[data-construction] .block')).map(a => a.effect.getComputedTiming().endTime))`. Espera 900–1.100 ms. Después de 1,2 s, las 41 piezas deben tener opacidad 1. Al salir y volver, las piezas deben seguir completas.

## Pruebas y criterio de cierre

- Carga directa de `/es/#contact-cta`, scroll rápido al fondo, carga con movimiento reducido y cambio de preferencia con la escena visible. Espera que el botón siga accesible y las piezas queden completas, sin ocultarse de nuevo al volver.
- `pnpm build` y `git diff --check` pasan. Las dos rutas conservan el destino localizado, el formulario deshabilitado y 41 bloques. El diff se limita al alcance de este plan y al estado del índice.

## Cuándo detenerse

Si se activó el envío del formulario o existe un nuevo destino de contacto, revalida el `mailto:` con la persona responsable antes de cambiarlo. Si el título y el primer campo solo caben eliminando contenido o cambiando el formulario, documenta el viewport y solicita una decisión de diseño.

## Mantenimiento

El formulario podrá convertirse en destino del CTA cuando tenga envío operativo. Si cambia la composición de bloques o la posición del botón, repite la medición del montaje y las pruebas a 390 × 660.
