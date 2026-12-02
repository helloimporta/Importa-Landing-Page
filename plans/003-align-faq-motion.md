# 003 — Align FAQ answer and icon timing

- **Status** — Implemented
- **Commit** — c986a58
- **Severity** — Low
- **Category** — Easing and duration
- **Scope** — One component, three transition declarations

## Problem

The [FAQ motion rules](/home/renzofbn/dev/hello_importa/src/components/ProjectFaq.astro:160) let the icon settle at 240 ms while answer expansion continues for 360 ms.

```css
transition: transform 240ms ease;
```

```css
transition:
  grid-template-rows 360ms cubic-bezier(0.25, 0.75, 0.25, 1),
  opacity 240ms ease,
  content-visibility 360ms allow-discrete;
```

## Target and steps

1. Set the icon transition to `transform 240ms cubic-bezier(0.23, 1, 0.32, 1)`.
2. Inside the existing support query, set the answer transition to the following.

```css
transition:
  grid-template-rows 240ms cubic-bezier(0.23, 1, 0.32, 1),
  opacity 240ms ease,
  content-visibility 240ms allow-discrete;
```

## Conventions and scope

Keep the existing native details behavior, scoped CSS, feature detection, and reduced-motion media query. Follow the current grid-row interpolation and discrete visibility pattern in the same component. Limit edits to the listed transition declarations and use the existing dependencies.

## Verification

Run `pnpm build` and open the FAQ via `pnpm dev --background`. Toggle a short and a long answer by pointer and keyboard. Slow playback in DevTools and verify that icon and panel settle together, content remains visible during collapse, and rapid reversals retarget smoothly. With reduced motion enabled, verify that the answer and icon update immediately. In a browser without the guarded CSS support, verify that native disclosure still works.
