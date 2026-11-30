# Plan 004 · Animar la apertura del presupuesto y los calendarios

> Ejecuta las verificaciones en orden. Actualiza la fila 004 de `plans/README.md` al terminar.
>
> Antes de editar, ejecuta `git diff 5442061 -- src/components/EnquiryPicker.astro src/components/EnquiryDate.astro src/components/EnquirySelect.astro src/components/ProjectEnquiry.astro` y `git status --short`. El selector y el formulario tenían trabajo local durante la revalidación. Usa el código presente como línea base y conserva sus cambios.

## Estado

| Prioridad | Esfuerzo | Riesgo | Dependencias | Categoría | Base |
|---|---|---|---|---|---|
| P2 | S | Medio | Ninguna | Interacción | `5442061`, 2026-11-30 |

## Contexto

Presupuesto, fecha de inicio y fecha de lanzamiento comparten un popover nativo que aparece de golpe y se coloca según el espacio disponible. El pie ya usa una entrada de 150 ms. En Chromium se observó un calendario que abrió hacia arriba y devolvió el foco al disparador al cerrar con Escape.

- `src/components/EnquiryPicker.astro:43` usa `popover="auto"`. En la línea 94, el panel sin colocar queda en `-100vh`. `placePopup()` calcula `openBelow` y actualiza las coordenadas al recibir `toggle`. `beforetoggle` actualiza `aria-expanded`.
- `src/components/EnquiryDate.astro:238` renderiza la grilla antes de abrir y enfoca el día activo con `toggle`. El selector de presupuesto administra su selección y valor en `src/components/EnquirySelect.astro`. El checkout de la auditoría usa un elemento `enquiry-select` asociado al formulario y actualiza `aria-activedescendant` desde el combobox.
- `src/components/SiteFooter.astro` define `animation: reveal-social-links 150ms ease-out both`. Úsalo como referencia de ritmo.

## Alcance y herramientas

Edita `src/components/EnquiryPicker.astro` y, solo si la animación introduce un salto de foco comprobable en la fecha, el enfoque de apertura en `src/components/EnquiryDate.astro`. Conserva el selector, validación, formulario, calendario, envíos y pie. Usa CSS local y los eventos de Popover ya presentes. Consulta las guías Astro de componentes y estilos de `AGENTS.md`.

Usa `pnpm build`, `git diff --check` y un servidor iniciado con `pnpm astro dev --background` si hace falta. No hay suite automatizada ni comandos de lint o typecheck configurados.

## Pasos

1. **Caracterizar el comportamiento antes de editar.** En `/` y `/es/`, abre presupuesto con Flecha abajo. Cuando `aria-expanded` sea `true`, pulsa Flecha abajo otra vez para llegar a un rango y elige con Enter. Verifica que `new FormData(document.querySelector('.enquiry-form')).get('budget')` corresponde al `data-value` no vacío de la opción marcada y que el foco volvió al combobox. Abre una fecha, verifica que `document.activeElement` es un día del panel y que Escape devuelve el foco. Anota cualquier fallo preexistente antes de aplicar animación.
2. **Animar después de colocar.** En `placePopup()`, marca el lado calculado mediante un atributo como `data-picker-side`. Aplica una animación de entrada solo a `:popover-open` después de la primera colocación de cada apertura, con opacidad y hasta 4 px de desplazamiento hacia el control, 140–160 ms de salida suave y una consulta de movimiento normal. Retira el estado de apertura al cerrar, conserva el cierre nativo inmediato y evita reiniciar la animación al desplazar o redimensionar la ventana. Para permitir cambiar de lado mientras el panel está abierto, usa el mismo nombre de keyframes y define el desplazamiento mediante una variable CSS. No retrases foco ni visibilidad interactiva con temporizadores.

   Verifica al abrir y antes de terminar con `panel.getAnimations().map(a => a.effect.getTiming().duration)`. Espera un único valor de 140 a 160. Ejecuta `panel.getBoundingClientRect()` tras terminar y compara con el disparador: el panel deja unos 6 px de separación y conserva el lado que tiene espacio. Repite con el disparador en los extremos superior e inferior del viewport. Con movimiento reducido espera `animationName === 'none'`.
3. **Repetir teclado y cierres.** Prueba abrir, cerrar y abrir rápido, pulsar fuera, Escape y seleccionar una opción. Los paneles cerrados deben quedar fuera de `:popover-open`. Comprueba que `aria-expanded` coincide con la apertura, el valor se conserva y el foco se comporta como antes. Con la fecha cerca de cada borde, registra `scrollY` antes y después de abrir y verifica que el documento no salte. Si hay una regresión en fecha, primero prueba el foco con `preventScroll` en el evento de apertura y, si el día queda recortado, ajusta solo el scroll interno del panel.

## Pruebas y criterio de cierre

- En ambas rutas, prueba presupuesto, las dos fechas y una selección por teclado en escritorio y a 390 × 660. Los tres popovers funcionan sin animación con movimiento reducido.
- `pnpm build` y `git diff --check` pasan. Se conserva la semántica, los valores del formulario y el comportamiento del pie. El diff se limita a los componentes permitidos y al estado del índice.

## Cuándo detenerse

Si presupuesto o fecha fallan antes de editar, registra el fallo y avisa al responsable del formulario. Si el arreglo de animación requiere cambiar valores, validación o registros del elemento personalizado, conserva ese trabajo y devuelve el caso al responsable del formulario.

## Mantenimiento

Comprueba apertura hacia ambos lados al cambiar la altura del calendario o añadir opciones. La animación solo acompaña la apertura del panel, por lo que los cambios de mes conservan su actualización inmediata.
