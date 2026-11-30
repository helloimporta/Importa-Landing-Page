# Implementación de las cartas de metodología

Aplicar el [diseño aprobado](../specs/2026-11-30-how-we-work-design.md) con el último ajuste de dirección: alternar blancos y grises y dejar una inclinación natural al apoyar cada carta. Reutilizar el recorrido de ScrollTrigger entre portada y Servicios.

- [x] Ajustar las cuatro superficies en `src/content/landing.ts` y la composición de dibujo y texto en `src/components/ApproachCards.astro`. Verificar el contenido en español e inglés.
- [x] Sustituir los cuatro dibujos en `src/components/PrincipleArt.astro` por gestos sobre la trama. Usar el estado de reproducción de la carta para pausar los dibujos tapados.
- [x] En `ApproachCards.astro`, coordinar la llegada de cada carta con el retroceso de la anterior y la retirada final del conjunto. Comprobar la reversibilidad al subir.
- [x] Compilar y probar el recorrido en escritorio y móvil, incluida la lectura de las cuatro etapas con movimiento reducido.
