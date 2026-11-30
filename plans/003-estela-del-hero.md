# Plan 003 · Hacer que el puntero responda sin perder la estela del hero

> Ejecuta las verificaciones en orden. Actualiza la fila 003 de `plans/README.md` al terminar.
>
> Antes de editar, ejecuta `git diff 5442061 -- src/components/HeroPattern.astro src/components/Landing.astro` y `git status --short`. Si Landing solo cambió en las props de contacto, conserva esa edición y trabaja en el filtro. Revalida cualquier otro cambio en los bloques de este plan.

## Estado

| Prioridad | Esfuerzo | Riesgo | Dependencias | Categoría | Base |
|---|---|---|---|---|---|
| P2 | M | Medio | Ninguna funcional | Interacción y rendimiento | `5442061`, 2026-11-30 |

## Contexto

La estela rosa sobre la trama de cruces identifica a la landing del estudio. El punto y la estela siguen la misma posición amortiguada, y el título se deforma en la zona pintada durante el desvanecimiento. La onda del fondo sigue animada en dispositivos sin puntero fino aunque el trazo ignore eventos táctiles.

- `src/components/HeroPattern.astro:17` fija `trailDuration = 820`. En la línea 182, `Math.exp(-delta / 105)` amortigua el seguidor. El mismo punto actualiza el cursor y la estela.
- `src/components/HeroPattern.astro:253` habilita el ticker con movimiento normal. La intersección ya detiene el ticker fuera del viewport y `resize()` pinta un fotograma estático en todos los modos.
- `src/components/Landing.astro:75` usa `scale="27"` en `feDisplacementMap`. El título base se mantiene semántico y la capa duplicada está marcada con `aria-hidden="true"`.

## Alcance y herramientas

Edita `src/components/HeroPattern.astro` y el filtro del hero en `src/components/Landing.astro`. El patrón se comparte con el cierre de contacto, que tiene estela y carece de título deformable. Conserva la trama, el color, el foco del teclado, el límite de resolución del canvas y el texto del titular. Sigue el estilo local de canvas, `gsap.matchMedia()`, observadores y limpieza del componente. Consulta las guías Astro de `AGENTS.md` y `.agents/skills/gsap-performance/SKILL.md`.

Usa `pnpm build`, `git diff --check` y, si hace falta, `pnpm astro dev --background`. El proyecto carece de runner de pruebas, lint y typecheck configurados.

## Pasos

1. **Separar el punto del trazo.** Dentro de `follow()`, usa la posición local del puntero para mover el punto en el siguiente tick y conserva un seguidor amortiguado para las marcas. Prueba 60–70 ms como constante de amortiguación y 550–650 ms de vida del trazo. Mantén el muestreo y la interpolación de marcas para evitar huecos al mover el puntero rápido. Verifica con un movimiento de 150–200 px dentro del hero: `getComputedStyle(cursor).transform` debe ubicar el punto a menos de 3 px de la posición local en los dos siguientes frames con la pestaña visible, mientras la estela se desvanece. Usa el selector `.hero [data-cross-cursor]` para el punto.
2. **Atenuar la deformación.** Empieza con `scale="18"`. Mantén la máscara localizada y el título semántico. Comprueba en ambos idiomas que `#hero-title` conserva el mismo rectángulo antes y durante el gesto, que `[data-warping]` aparece sobre el titular y que el atributo desaparece como máximo a los 800 ms desde la última marca. Repite en el patrón de contacto y espera que solo se tiña la trama.
3. **Dejar una trama estática en touch y movimiento reducido.** Añade a la condición de movimiento la disponibilidad de puntero fino con hover, por ejemplo `(any-hover: hover) and (any-pointer: fine)`, para conservar ratón externo en dispositivos híbridos. Mantén el filtro actual de `pointerType` y el dibujo inicial y de resize. Al salir del viewport o cambiar a movimiento reducido, retira el ticker y limpia rastros con el ciclo de vida existente. Conserva la frecuencia máxima de la onda.

   Verifica con emulación touch sin ratón y luego con movimiento reducido. Tras estabilizar la página, toma dos lecturas del mismo rectángulo del canvas con `canvas.getContext('2d').getImageData(0, 0, 160, 60).data`, separadas por 500 ms y sin redimensionar. Los bytes deben coincidir, el punto sigue oculto y el título carece de `data-warping`. Con ratón y movimiento normal, confirma que el patrón vuelve a reaccionar y que el cursor desaparece al salir.

## Pruebas y criterio de cierre

- Ejecuta los casos en `/` y `/es/` con ratón, emulación táctil y movimiento reducido. Comprueba hero y cierre, y revisa la consola tras volver al hero.
- `pnpm build` y `git diff --check` pasan. El comportamiento cumple las observaciones anteriores y el diff se limita al alcance y al estado del índice.

## Cuándo detenerse

Si el patrón desaparece en touch o al cambiar preferencias, revisa la llamada de dibujo estático. Si para conservar el título legible necesitas rediseñar la tipografía o reemplazar el motor, documenta el navegador, escala y viewport antes de ampliar alcance.

## Mantenimiento

`HeroPattern` tiene dos instancias. Si cambia el muestreo o la resolución, compara un gesto que cruce el título y otro en contacto antes de ajustar parámetros de rendimiento.
