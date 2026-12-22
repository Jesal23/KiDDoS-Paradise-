---
name: "Pipkin Warm Storybook"
description: "A calm, tactile, storybook-inspired design system for Pipkin, an early-childhood English learning app focused on gradual phonics, spelling, writing, listening, and speaking."
---

## Overview

Pipkin is an early-childhood English learning companion designed for ages 4–6 taking their first gentle steps into phonics, spelling, tracing, listening, and speaking. The visual language balances **warm storybook tactility** with **crisp classroom clarity**: soft cream-tinted surfaces reduce visual fatigue, terracotta coral anchors primary actions, sunny marigold highlights milestones and rewards, and pond teal marks listening and speaking prompts. Every surface feels calm, spacious, and unhurried—never noisy or arcade-like—so young learners can focus on one sound or word at a time.

## Colors

The palette pairs a warm **Terracotta Coral** primary (`#A93119` in light mode) with **Sunny Marigold** secondary highlights (`#835500` / `#FEAE2C` container) and **Pond Teal** tertiary accents (`#006578`) for audio and speaking cues. Surfaces use warm cream-tinted neutrals (`#FFF8F6` base, `#FFFFFF` elevated cards) rather than stark clinical white.

- **Primary (Terracotta Coral):** Main call-to-action buttons, active lesson step, and primary navigation focus.
- **Secondary (Sunny Marigold):** Streaks, earned stars, and gentle milestone celebrations.
- **Tertiary (Pond Teal):** Listening, audio playback, and microphone speaking prompts.
- **Success (Meadow Green):** Completed stepping stones and mastered sounds.

```yaml
colors:
  success: "#1F7A4C"
  on-success: "#FFFFFF"
  success-container: "#D3F4E2"
  on-success-container: "#0B3B22"
  light:
    primary: "#A93119"
    on-primary: "#FFFFFF"
    primary-container: "#CB492F"
    on-primary-container: "#FFFBFF"
    secondary: "#835500"
    on-secondary: "#FFFFFF"
    secondary-container: "#FEAE2C"
    on-secondary-container: "#6B4500"
    tertiary: "#006578"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#008098"
    on-tertiary-container: "#F9FDFF"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FFF8F6"
    on-background: "#251816"
    surface: "#FFF8F6"
    surface-dim: "#EDD5D0"
    surface-bright: "#FFF8F6"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#FFF0EE"
    surface-container: "#FFE9E5"
    surface-container-high: "#FBE3DE"
    surface-container-highest: "#F6DDD8"
    on-surface: "#251816"
    surface-variant: "#FEDBD4"
    on-surface-variant: "#59413C"
    outline: "#8C716B"
    outline-variant: "#E0BFB8"
    inverse-surface: "#3C2D2A"
    inverse-on-surface: "#FFEDE9"
    inverse-primary: "#FFB4A4"
    shadow: "#000000"
    scrim: "#000000"
  dark:
    primary: "#FFB4A4"
    on-primary: "#640C00"
    primary-container: "#F06447"
    on-primary-container: "#330300"
    secondary: "#FFB955"
    on-secondary: "#452B00"
    secondary-container: "#DC9100"
    on-secondary-container: "#4F3100"
    tertiary: "#6FD4F0"
    on-tertiary: "#003641"
    tertiary-container: "#2D9DB8"
    on-tertiary-container: "#00191F"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#1C100E"
    on-background: "#F6DDD8"
    surface: "#1C100E"
    surface-dim: "#1C100E"
    surface-bright: "#453632"
    surface-container-lowest: "#170B09"
    surface-container-low: "#251816"
    surface-container: "#2A1C1A"
    surface-container-high: "#352724"
    surface-container-highest: "#40312E"
    on-surface: "#F6DDD8"
    surface-variant: "#59413C"
    on-surface-variant: "#E0BFB8"
    outline: "#A88A84"
    outline-variant: "#59413C"
    inverse-surface: "#F6DDD8"
    inverse-on-surface: "#3C2D2A"
    inverse-primary: "#AC331B"
    shadow: "#000000"
    scrim: "#000000"
```

## Typography

**Bricolage Grotesque** brings friendly, expressive warmth to headings and phonetic display tiles, paired with **Outfit** for clean, open-counter geometric legibility in body copy and labels. **Fragment Mono** is reserved for phonetic notation and numeric counters. All display and headline levels above `32px` include a `-mobile` counterpart.

```yaml
typography:
  display-lg:
    fontFamily: "Bricolage Grotesque"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Bricolage Grotesque"
    fontSize: 30px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Bricolage Grotesque"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Bricolage Grotesque"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: 0px
  headline-sm:
    fontFamily: "Bricolage Grotesque"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Outfit"
    fontSize: 18px
    fontWeight: 500
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "Outfit"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Outfit"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Outfit"
    fontSize: 15px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Outfit"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Outfit"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.25px
  mono-sm:
    fontFamily: "Fragment Mono"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

Pipkin uses a **Fluid Single-Column Grid** on mobile (`390px` viewport) with generous `20px` page margins and `16px`–`24px` vertical rhythm so young learners have large, forgiving touch targets (`min-h-12` / `48px` minimum). On larger viewports, content centers within a `480px` reading column or expands to a `960px` two-column layout.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 12px
  gutter-lg: 16px
  gutter-xl: 20px
  gutter-2xl: 24px
  section: 32px
  page-margin: 20px
```

## Elevation & Depth

Hierarchy relies on **tonal layering** (`surface` → `surface-container-low` → `surface-container-lowest`) paired with crisp `1px` soft-tinted borders (`outline-variant`). Avoid heavy drop shadows, glassmorphism, or `backdrop-blur` so cards feel like clean, tactile storybook pages.

## Shapes

Cards use a crisp `16px` corner radius (`rounded-lg`), primary buttons use `12px` (`rounded-md`), and skill filter pills, audio buttons, and step badges use full pill radii (`rounded-full`). Inner nested elements step down by `4px` to preserve concentric visual harmony.

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is gentle, responsive, and never distracting. Interactive taps settle in `120ms`, and lesson cards or feedback banners enter smoothly over `240ms`. Nothing loops continuously or bounces for decoration, honoring `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Warm, encouraging, and unhurried—like a patient kindergarten teacher. Use short, concrete phrases ("Tap to hear /a/", "Great try! Let's trace it slowly") and avoid clinical jargon ("Module 1", "Fluency Score").
- **Capitalisation:** Sentence case for headings, prompts, and buttons; uppercase only for single-letter phoneme tiles when teaching capitals.
- **Button and action labels:** Clear verb-first actions ("Listen", "Start 3-min step", "Trace letter", "Say it aloud").
- **Numbers & progress:** Show small, motivating counts ("3 of 5 stars", "Day 4", "3 min") using `tabular-nums`.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
