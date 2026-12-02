# 002 — Show enquiry confirmation focus immediately

- **Status** — Implemented
- **Commit** — c986a58
- **Severity** — Medium
- **Category** — Accessibility
- **Scope** — One component, delete the entrance animation

## Problem

The [confirmation reveal](/home/renzofbn/dev/hello_importa/src/components/ProjectEnquiry.astro:195) starts the entire panel at opacity zero with a 0.75rem vertical offset. The submit handler runs `confirmation.hidden = false;` and then `confirmationTitle.focus();` synchronously, so the focus target begins invisible.

```css
@media (prefers-reduced-motion: no-preference) {
  .enquiry-confirmation:not([hidden]) {
    animation: enquiry-confirmation-in 320ms ease-out both;
  }
}

@keyframes enquiry-confirmation-in {
  from {
    opacity: 0;
    translate: 0 0.75rem;
  }
}
```

## Target and steps

1. Delete the media block and keyframes above. Keep the existing unhidden `display: grid` rule. The confirmation appears at full opacity in its final position on the first frame, in both motion preferences.
2. Keep the synchronous focus handoff and the heading's existing focus treatment. Follow the component's existing immediate focus handoff when the user chooses to send another enquiry. Limit edits to the confirmation animation CSS and use the existing dependencies.

## Verification

Run `pnpm build` and use `pnpm dev --background` with the enquiry endpoint mocked to return its normal success response. Submit by keyboard and verify that the heading is visible in the first frame and receives focus, then tab through the confirmation actions. Activate the send-another control and verify focus returns to the name field. Repeat with reduced motion enabled. Use slow playback or frame capture to confirm there is no invisible focused frame.
