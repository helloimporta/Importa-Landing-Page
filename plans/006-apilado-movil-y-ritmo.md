# Plan 006 · Recuperar las tarjetas apiladas en móvil y dar más tiempo a la cortina

> Base del plan `3b104bd`. La cortina ya aprobada está en cambios locales de `ApproachCards.astro`, `ApproachSection.astro` y `Landing.astro`. Su `git patch-id --stable` contra esa base es `73158819414557e2b37a36ae5eee8c3dcff7bd41`. Lleva ese parche a tu worktree antes de implementar y conserva su comportamiento.

## Estado

| Prioridad | Esfuerzo | Riesgo | Dependencia |
|---|---|---|---|
| P1 | M | Medio | Plan 002 y cortina local |

## Evidencia

- `src/components/ApproachCards.astro:161` y `:176` exigen puntero fino, hover y 48 rem. Los teléfonos táctiles quedan en modo lista aunque haya espacio para el apilado.
- `src/components/ApproachSection.astro:60` da al reparto 2,50 alturas de viewport. La cortina de la línea 261 en `ApproachCards.astro` desvanece las tarjetas durante 82 % de una altura de viewport.
- El usuario aprobó la cortina ascendente y quiere que el movimiento se pueda apreciar más. El cambio de ritmo debe conservar la respuesta al scroll, la pausa final y la reversa.

## Alcance

Edita `src/components/ApproachCards.astro` y `src/components/ApproachSection.astro`. `Landing.astro` solo incorpora el parche previo de la cortina. Mantén títulos, idiomas, orden del documento, ilustraciones, ancla `#approach`, fondo de Studio y scroll nativo. Reutiliza GSAP, ScrollTrigger, `gsap.matchMedia()` y CSS local. Consulta `AGENTS.md` y la guía local de ScrollTrigger.

## Pasos

1. Comparte una condición de espacio entre el observador de la lista y el mazo. Usa como punto de partida 20 rem de ancho y 32 rem de alto, además de movimiento normal para el mazo. Un teléfono táctil de 320 × 568 o 390 × 660 debe repartir y apilar las cuatro tarjetas. Conserva la lista para pantallas demasiado bajas, movimiento reducido o JavaScript desactivado.
2. Ajusta márgenes, alto de ilustración y desplazamiento de entrada solo si hacen falta para que el apilado móvil se lea. Usa una altura de escenario estable en móvil para minimizar los saltos al aparecer o esconderse la barra del navegador. Verifica que la tarjeta y sus textos quepan a 320 × 568 y 390 × 660, sin scroll horizontal y en ambos idiomas. Comprueba en un viewport táctil y de 390 px que después de cada entrada haya una tarjeta nueva sobre las anteriores. La portada de Studio debe seguir pasando por delante.
3. Amplía la distancia de scroll del reparto normal a unas 2,75–2,85 alturas en escritorio y 2,60–2,75 en móvil. Prueba `0.61` y `0.58` por tarjeta, respectivamente, más `0.34` de base. Da a la entrada lateral una parte un poco mayor del timeline y conserva la pausa final. Si cambias las posiciones de timeline, deriva el inicio del arte de las constantes de reparto para que empiece cuando aterriza la tarjeta. Mantén el scrub cerca del actual para conservar la respuesta.
4. Haz que el desplazamiento y el desvanecimiento de las tarjetas duren casi toda la subida de Studio. Mueve el final de la cortina de 18 % a aproximadamente 8 % de la altura del viewport, o una posición equivalente que deje descansar el texto. Verifica una opacidad intermedia mientras se superponen ambas secciones, el mazo elevado y oculto al final, y la misma opacidad y posición al recorrer el scroll en reversa.

## Verificación

- Ejecuta `pnpm build` y `git diff --check`. Si necesitas servidor de desarrollo, usa `pnpm astro dev --background`.
- En Chromium verifica `/` y `/es/` a 1280 × 800 con ratón, 390 × 660 y 320 × 568 con touch real emulado. En una pantalla de 390 × 480, con movimiento reducido y sin JavaScript, el escenario debe volver a flujo normal sin espacio sobrante.
- Mide desde `#approach` hasta que `[data-approach-curtain]` toca el borde inferior. En la última parte del tramo la cuarta ilustración debe llevar completada su entrada y el mazo debe seguir completamente visible. Prueba un salto grande hacia Studio y vuelta al ancla.
- Si las tarjetas dejan de ser legibles en un viewport soportado, ajusta primero su geometría y vuelve a probar antes de aceptar el breakpoint.

## Mantenimiento

Vuelve a medir el recorrido y la pausa al agregar una tarjeta. La lista estática sigue siendo el modo de lectura para espacios reducidos.
