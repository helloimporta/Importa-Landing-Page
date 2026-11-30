# Plan 002 · Acortar el reparto de tarjetas y adaptar la secuencia a móvil

> Ejecuta las verificaciones en orden. Actualiza la fila 002 de `plans/README.md` al terminar.
>
> Antes de editar, ejecuta `git diff 5442061 -- src/components/ApproachSection.astro src/components/ApproachCards.astro src/components/PrincipleArt.astro` y `git status --short`. Compara los cambios con los extractos y conserva el trabajo local.

## Estado

| Prioridad | Esfuerzo | Riesgo | Dependencias | Categoría | Base |
|---|---|---|---|---|---|
| P1 | M | Medio | Ninguna | Ritmo y rendimiento | `5442061`, 2026-11-30 |

## Contexto

«Cómo trabajamos» presenta Understand, Design, Build e Improve en las dos landings. En Chromium a 1280 × 800 se midieron 2.464 px de scroll fijado y, con un salto rápido hacia su final, Improve todavía se acomodaba. A 320 × 568 se mantiene el escenario fijado y a 320 × 559 se convierte en una lista. En la lista se ejecutan las cuatro ilustraciones. En el mazo la última sigue activa al salir de la escena.

- `src/components/ApproachSection.astro:17` coloca `#approach` antes del escenario sticky. En la línea 52, el espaciador mide `calc((var(--card-count) * 0.68 + 0.36) * 100svh)`.
- `src/components/ApproachCards.astro:149` activa el modo fijado únicamente por altura y preferencia de movimiento. Las líneas 153–205 usan un `scrub: 0.42`, vuelan desde fuera de pantalla alternando lados, se pasan 24 px del destino y arrancan la ilustración durante la entrada.
- `src/components/PrincipleArt.astro:113` mantiene el dibujo completo si `--art-progress` no tiene valor. En la línea 215, `animation-play-state: var(--art-idle, running)` deja los bucles activos por defecto.

## Alcance y herramientas

Edita solo los tres componentes anteriores. Mantén el scroll nativo, el ancla, la entrada del hero, las traducciones, los SVG existentes y la lista semántica. Conserva CSS local, atributos `data-*`, el patrón de limpieza de `gsap.matchMedia()` y `ScrollTrigger.refresh()` después de cargar fuentes.

Consulta las guías Astro de componentes y estilos indicadas en `AGENTS.md` y la guía local `.agents/skills/gsap-scrolltrigger/SKILL.md`. Con pnpm y Node ≥22.23.4, usa `pnpm build` y `git diff --check`. Para la prueba visual, usa `pnpm astro dev --background` si no hay servidor. El repositorio carece de lint, typecheck y runner de pruebas configurados.

## Pasos

1. **Limitar el escenario fijado.** Actívalo desde `48rem` de ancho y `35rem` de alto con `(hover: hover) and (pointer: fine)` y movimiento normal. Mantén la lista en flujo en los demás casos y acorta allí el mínimo de pantalla completa de `.approach-intro`, conservando el margen de lectura. Verifica con `getComputedStyle(document.querySelector('[data-approach-stage]')).position`. Espera `sticky` a 1280 × 800 con puntero fino y `static` a 320 × 568, a 320 × 559 y con movimiento reducido. Redimensiona sin recargar para verificar que el contexto GSAP revierte estilos y atributos.
2. **Repartir con menos distancia y reservar lectura.** Usa 2,4–2,6 alturas de viewport para las cuatro tarjetas, por ejemplo `calc((var(--card-count) * 0.55 + 0.30) * 100svh)`. Reduce la distancia visible y el sobrepaso, con una entrada desde el borde del escenario, hasta 12 px de corrección final y un `scrub` inicial de 0,22–0,28 s. Conserva los lados alternos. Conecta el desvanecimiento de la introducción con la entrada de la primera tarjeta. Completa la transformación y el dibujo de Improve al menos 0,25 alturas de viewport antes de soltar el escenario. Añade un tramo efectivo sin cambios al final del timeline para contabilizar esa pausa. Si un salto directo cruza el final antes de que el scrub alcance su destino, finaliza el scrub al salir hacia abajo y conserva la reversibilidad al volver.

   Verifica en consola a 1280 × 800 con `document.querySelector('[data-approach-sequence]').getBoundingClientRect().bottom - document.querySelector('#approach').getBoundingClientRect().top - innerHeight`. Espera 1.920–2.080 px. En una prueba por pasos de scroll, compara la matriz CSS de Improve 200 px antes del final con la del final una vez estabilizada. Deben coincidir. Al saltar fuera del tramo, comprueba que la tarjeta ya esté asentada en el siguiente frame visible. Al volver al ancla, la introducción vuelve a opacidad 1 y las tarjetas aún por repartir a opacidad 0.
3. **Activar la ilustración visible.** Mantén independientes la tarjeta activa del timeline y la visibilidad de la escena. Arranca el bucle de escritorio cuando la carta se asiente y páusalo si sale la escena. En la lista, usa un observador para reproducir únicamente el arte visible. Deja el dibujo completo y sin bucles con movimiento reducido. Mantén el SVG decorativo fuera del árbol accesible y desconecta los observadores al salir de su contexto de movimiento.

   Verifica `getComputedStyle(svgGroup).animationPlayState` sobre `.lens-sweep`, `.design-resize`, `.build-shift` e `.improve-sweep`. Espera `paused` fuera de vista y `running` solo cuando corresponda. Con movimiento reducido espera `animationName === 'none'` y cuatro tarjetas legibles.

## Pruebas y criterio de cierre

- Recorre ambas rutas con scroll lento, rápido y en reversa, y carga `/es/#approach` directamente. Comprueba el orden y las cuatro descripciones. Con JS deshabilitado espera las cuatro tarjetas en flujo.
- `pnpm build` y `git diff --check` pasan. Los valores de distancia, pausa, visibilidad y fallback cumplen los pasos, y el diff se limita al alcance y al estado del índice.

## Cuándo detenerse

Si en el menor tamaño habilitado para el mazo se recorta un texto, ajusta primero el umbral o el margen de entrada dentro de estos componentes. Si el arreglo depende de cambiar el texto, el hero o el scroll global, registra el caso antes de ampliar el alcance.

## Mantenimiento

Al agregar una quinta tarjeta o cambiar la altura del escenario, vuelve a medir la distancia de cada tramo, la pausa final y los límites de cambio de layout.
