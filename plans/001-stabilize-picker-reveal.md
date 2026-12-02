# 001 — Stabilize the enquiry picker reveal

- **Status** — Implemented
- **Commit** — c986a58
- **Severity** — Medium
- **Category** — Interruptibility
- **Scope** — One component, two CSS rules

## Problem

In [EnquiryPicker.astro](/home/renzofbn/dev/hello_importa/src/components/EnquiryPicker.astro:113), the reveal reads a live offset from the panel's placement. A flip during the reveal can change the transform mid-flight. The animation name stays the same across both placements.

```css
.picker-panel:popover-open[data-picker-side] {
  animation: reveal-picker 150ms ease-out both;
}
```

The `from` keyframe uses `transform: translateY(var(--picker-reveal-offset));`. The positioning function assigns `popup.dataset.pickerSide = openBelow ? 'below' : 'above';` on open, scroll, and resize.

## Target and steps

1. In the existing `prefers-reduced-motion: no-preference` block, set the animation to `reveal-picker 150ms cubic-bezier(0.23, 1, 0.32, 1) both`.
2. Delete the two side-specific offset rules. Use `transform: scale(0.97)` in the existing opacity-zero keyframe and `transform: scale(1)` at opacity one. Set a stable `transform-origin: left center` on the animated selector so both placements use the trigger's aligned edge without a mid-flight origin change.
3. Keep the existing selector. It starts the reveal once initial placement exists. The close handler clears that attribute, allowing a fresh reveal on the next open.

## Conventions and scope

Keep motion in component-scoped CSS under the existing media query, as in [ProjectFaq.astro](/home/renzofbn/dev/hello_importa/src/components/ProjectFaq.astro:160). Limit edits to the picker reveal CSS. Preserve native popover handling, placement, focus, and keyboard behavior. Use the existing dependencies.

## Verification

Run `pnpm build`, then `pnpm dev --background` for the manual checks. Open the date and select pickers by pointer and keyboard. Use DevTools slow playback and resize or scroll across a placement threshold while the reveal runs. Confirm one continuous reveal, immediate repositioning, and one fresh reveal after Escape and reopen. Emulate reduced motion and verify that both panels appear immediately.
