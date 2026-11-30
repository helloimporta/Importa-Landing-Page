# Planes de animación para Importa

Revalidación con la skill `improve` el 30 de noviembre de 2026 sobre `5442061`. El alcance es la landing bilingüe, sus controles de interacción y el comportamiento de scroll que comparte con las páginas legales. Se eligieron cinco planes a partir de la auditoría, con contacto y tarjetas como primera entrega.

## Ejecución

| Plan | Resultado | Prioridad | Esfuerzo | Dependencia | Estado |
|---|---|---|---|---|---|
| [001](001-cierre-de-contacto.md) | Contacto operativo y montaje sincronizado | P1 | M | — | DONE · `76a4e58` |
| [002](002-ritmo-de-tarjetas.md) | Reparto más corto en escritorio y lista ligera en móvil | P1 | M | — | DONE · `1cc92db` |
| [003](003-estela-del-hero.md) | Puntero más directo y estela legible | P2 | M | — | DONE · `0e2f5ef` |
| [004](004-apertura-de-selectores.md) | Apertura sutil de los controles del formulario | P2 | S | — | DONE · `ae1dee0` |
| [005](005-scroll-por-destino.md) | Scroll suave en anclas de exploración y salto accesible inmediato | P3 | S | 002 si se ejecutan ambos | DONE · `5667ac7`, `54e4845` |
| [006](006-apilado-movil-y-ritmo.md) | Apilado táctil y más tiempo para apreciar el reparto y la cortina | P1 | M | 002 y cortina local | DONE · `8dba15d` |

Ejecuta 001 y 002 primero. El 003 y el 004 se pueden hacer después en cualquier orden. El 005 se verifica tras el 002 para probar el destino `#approach` con la secuencia final. El 001 y el 003 tocan bloques distintos de `Landing.astro`. Cada plan describe su propio alcance, precondiciones y pruebas. Actualiza el estado de su fila al terminar.

## Hallazgos revalidados

| # | Hallazgo y efecto | Categoría | Impacto | Esfuerzo | Riesgo | Confianza | Evidencia |
|---|---|---|---|---|---|---|---|
| 001a | «Hablemos» devuelve a la parte superior. El envío del formulario está deshabilitado. | Correctitud | Alto | S | Bajo | Alta | `src/components/ContactSection.astro:57`, `src/components/ProjectEnquiry.astro` en el botón de envío, `src/components/SiteFooter.astro:42` |
| 002a | El pin consume 2.464 px a 800 px de alto. Un avance rápido puede soltar la escena con la última carta aún en movimiento. | Ritmo | Alto | M | Medio | Alta | `src/components/ApproachSection.astro:50`, `src/components/ApproachCards.astro:153`, medición previa en Chromium |
| 002b | La altura decide por sí sola entre pin y lista. El arte sigue en ejecución cuando sale de vista. | Responsive y rendimiento | Alto | M | Medio | Alta | `src/components/ApproachCards.astro:149`, `src/components/PrincipleArt.astro:215`, comprobación previa a 320 × 568 y 320 × 559 |
| 001b | La introducción reserva una pantalla completa y los 41 bloques empiezan a entrar antes de que se vea el CTA en el viewport de referencia. | Ritmo | Medio | S | Bajo | Alta | `src/components/ContactIntro.astro:16`, `src/components/ContactSection.astro:23`, `:231` y `:266` |
| 003 | Cursor y estela comparten la amortiguación. La onda funciona también sin puntero fino. | Interacción y rendimiento | Medio | M | Medio | Alta para el código, media para el efecto perceptual | `src/components/HeroPattern.astro:17`, `:182`, `:253`, `src/components/Landing.astro:75` |
| 004 | Los tres popovers abren de inmediato. Una entrada breve puede aclarar su relación con el control. | Interacción | Bajo | S | Medio por foco y selección | Alta para el estado actual | `src/components/EnquiryPicker.astro:91`, `:125`, `src/components/EnquiryDate.astro:238` |
| 005 | El scroll suave se declara para todas las anclas, incluido el salto al contenido. | Accesibilidad | Bajo | S | Medio por historial y primer clic | Alta | `src/styles/global.css:35`, `src/components/Landing.astro:22`, `src/components/LegalPage.astro:24` |

## Decisiones de diseño

- **CTA operativo mediante el correo publicado.** Mientras el botón de envío esté deshabilitado, el plan usa las mismas direcciones localizadas que el pie. Cuando el formulario pueda enviar, se puede reevaluar su uso como destino. El correo delega la redacción al cliente configurado.
- **Mazo en escritorio y lectura directa en móvil.** El reparto alternado sigue contando el proceso en pantallas amplias. La lista en pantallas pequeñas facilita leer las cuatro descripciones y conserva pequeños gestos en el arte visible.

## Qué se comprobó y qué queda para ejecución

- Se leyeron los componentes y se confirmaron con un script los 41 bloques, el máximo de 1.855 ms y los 2.464 px del tramo a 800 px de alto. En el servidor de desarrollo existente, `/` y `/es/` devolvieron HTTP 200, con anclas, popovers y botón de envío deshabilitado.
- Las mediciones visuales citadas proceden de la primera auditoría en Chromium. La revalidación actual fue de código y HTML servido. La comprobación interactiva del selector actualizado, de movimiento reducido y en otros navegadores queda en los planes.
- El proyecto usa Astro 7.4.13, GSAP 3.15.1, pnpm y Node ≥22.23.4. Define `pnpm build` y el servidor en modo background. No se ejecutó un build de producción durante esta revalidación. No hay scripts ni configuración de pruebas, lint o typecheck. Los planes incluyen los smoke tests para cada flujo.
- El árbol tenía cambios locales en el flujo del formulario y el pie. Los ejecutores deben revisar sus diffs de alcance antes de editar, especialmente en 004. El backend, el envío, el contenido legal, la seguridad general y una medición de FPS en hardware real quedan fuera de esta auditoría.

## Opciones consideradas y descartadas

- **Aumentar la frecuencia del canvas.** El código confirma el coste potencial de sus repintados y máscaras. Una subida de frecuencia requiere mediciones en hardware objetivo y puede aumentar el trabajo por frame.
- **Cambiar el motor de scroll.** El pin y las transiciones ya tienen un punto claro de ajuste en GSAP y CSS. El arrastre y el teclado de la barra responden directamente.
- **Animar cambios de mes, navegación de idioma o cierre del pie.** Son interacciones de actualización o navegación inmediata. El pie ya usa una entrada de 150 ms y sirve como referencia para los selectores.

## Revisión de implementación

Entrega consolidada en `t3/fix-initial-fragment-scroll` (`54e4845`), sobre `81f72f0`. El build de producción generó seis rutas y `git diff --check` pasó.

- 001 · El montaje se verificó en Chromium con 41 piezas y una duración máxima de 970 ms. En la rama final, con los textos de contacto actualizados, a 390 × 660 el primer campo empieza en y ≈ 639 px en inglés y y ≈ 662 px en español. Se conservó ese contenido.
- 002 · Chromium confirmó 2.000 px de recorrido a 1280 × 800, 200 px de pausa final, reversa, salto directo, pausa del arte fuera de vista y modos de movimiento reducido y sin JavaScript.
- 003 · Chromium confirmó la interacción con puntero fino y la trama estática con emulación táctil. El cambio a movimiento reducido limpia la deformación del titular y deja la trama quieta en el hero y el cierre. Las comprobaciones pasaron en ambas rutas.
- 004 · Los tres popovers se verificaron con una copia temporal de los cambios locales del formulario. Pasaron a 1280 × 800 y 390 × 660, en ambas rutas, con 150 ms de animación normal y sin animación con movimiento reducido. La copia se retiró del worktree al terminar.
- 005 · El CSS basado en `:target` impedía llegar al fragmento al abrir un enlace directo en Chromium de escritorio. El layout ahora habilita el scroll suave solo durante la activación de enlaces internos marcados. La carga inicial, el historial y el foco siguen a cargo del navegador. Se verificaron primer clic, salto accesible y cargas directas en Chromium, además de los cuatro destinos con movimiento reducido en Firefox.
- 006 · La rama aislada `t3/restore-mobile-stacked-cards` incorpora la cortina aprobada en `28208ad` y el ajuste en `8dba15d`. Chromium verificó el orden de apilado, el texto dentro del viewport y la cortina reversible en ambas rutas a 1280 × 800, 390 × 660, 320 × 568 y 320 × 512. La lista queda disponible para pantallas bajas, movimiento reducido y cargas sin JavaScript.
