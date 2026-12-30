---
name: "Darzi Editorial Ivory & Oxblood"
description: "Quiet Savile Row editorial craft in warm Ivory (#FAF8F2), Paper (#F3EFE6), Oxblood (#6E0E14), and Ink (#1B1917) with 1px architectural hairlines for an offline-first bespoke tailoring OS."
---

# Darzi Atelier OS — Design System

## Overview
Darzi (TailorFlow CMS) is an offline-first desktop operating system for bespoke tailoring houses, bridal couture studios, and master artisans. The visual language pairs quiet Savile Row editorial typography with disciplined **architectural hairline grids** (`1px` `#DDD6C9`), **warm Ivory (`#FAF8F2`) and Paper (`#F3EFE6`) surfaces**, and **Oxblood (`#6E0E14`)** couture accents—evoking bespoke order books, tailor's chalk, and calibrated measuring tapes.

## Colors
The palette anchors on **Savile Row Oxblood** (`#6E0E14`, deep `#4A080C`) over warm **Ivory** (`#FAF8F2`) and **Paper** (`#F3EFE6`) canvases, with deep **Charcoal Ink** (`#1B1917`) and **Muted Ink** (`#5E5850`) for editorial legibility and **Hairline** (`#DDD6C9`) for 1px architectural dividers. Semantic workflow states use Emerald (Delivered/Active), Amber (Cutting), Blue (Stitching), and Violet (Trial Ready).

```yaml
colors:
  oxblood: "#6E0E14"
  on-oxblood: "#FFFFFF"
  oxblood-deep: "#4A080C"
  on-oxblood-deep: "#FFFFFF"
  ivory: "#FAF8F2"
  on-ivory: "#1B1917"
  paper: "#F3EFE6"
  on-paper: "#1B1917"
  brass: "#C49562"
  on-brass: "#1A1205"
  success: "#22C55E"
  on-success: "#052E16"
  warning: "#F59E0B"
  on-warning: "#271700"
  info: "#3B82F6"
  on-info: "#06142E"
  violet: "#8B5CF6"
  on-violet: "#12082E"
  dark:
    primary: "#E09196"
    on-primary: "#2B0507"
    surface: "#1B1917"
    on-surface: "#FAF8F2"
    surface-elevated: "#24211E"
    on-surface-elevated: "#FAF8F2"
    surface-muted: "#2C2824"
    on-surface-muted: "#C9C2B6"
    outline: "#3D3732"
  light:
    primary: "#6E0E14"
    on-primary: "#FFFFFF"
    surface: "#FAF8F2"
    on-surface: "#1B1917"
    surface-elevated: "#FFFFFF"
    on-surface-elevated: "#1B1917"
    surface-muted: "#F3EFE6"
    on-surface-muted: "#5E5850"
    outline: "#DDD6C9"
```

## Typography
Display and hero headings use **Cormorant Garamond** for editorial couture authority, paired with **Plus Jakarta Sans** for crisp UI controls and body legibility, and **JetBrains Mono** with `tabular-nums` for measurements, prices, and docket IDs.

```yaml
typography:
  display-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: 64px
    fontWeight: 600
    lineHeight: 68px
    letterSpacing: -1.2px
  display-lg-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 40px
    fontWeight: 600
    lineHeight: 44px
    letterSpacing: -0.6px
  headline-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: 44px
    fontWeight: 600
    lineHeight: 50px
    letterSpacing: -0.6px
  headline-lg-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.4px
  headline-md:
    fontFamily: "Cormorant Garamond"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.3px
  title-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.2px
  title-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
  body-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
  body-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
  body-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
  label-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.4px
  mono-md:
    fontFamily: "JetBrains Mono"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
  mono-sm:
    fontFamily: "JetBrains Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
```

## Layout & Spacing
Desktop layouts target a `1440px` max-width stage with generous breathing room, asymmetric 12-column Bento grids, and an 8px spacing scale. Avoid stacking more than one glass surface over the ambient canvas.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 80px
  page-margin: 48px
```

## Elevation & Depth
- **Warm Ivory & Paper Canvases**: Primary `#FAF8F2` (Ivory) and secondary `#F3EFE6` (Paper) surfaces separated by crisp `1px` `#DDD6C9` architectural hairlines.
- **Sticky Editorial Top Bar**: Full-width `bg-ivory/95 backdrop-blur-md border-b border-hairline` header featuring the `DarziOS` wordmark, centered circular Oxblood (`#6E0E14`) scissors emblem, and `Book Demo →` Oxblood pill CTA.
- **Tailor's Measuring-Tape Ruler (`.tape-ruler`)**: Calibrated `22px` horizontal tick-mark rule with Ink minor ticks (`16px`) and Oxblood major ticks (`80px`) anchoring editorial hero sections.

## Shapes
Primary action pills and the centered atelier scissors emblem use `rounded-full`; architectural grid cells, ledger tables, and editorial cards use crisp `0px`–`6px` corners framed by `1px` `#DDD6C9` hairlines.

```yaml
rounded:
  sm: 6px
  DEFAULT: 10px
  md: 14px
  lg: 20px
  xl: 28px
  full: 9999px
```

## Motion & Micro-interaction
Editorial transitions stay quiet and tactile. Interactive controls respond crisply in `150ms`, while drawers, tabs, and modal sheets settle smoothly in `280ms`.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy
Quiet, authoritative, and craft-focused. Use bespoke tailoring vocabulary (master cutter, fitting room, barathea, bandhgala, thermal cutting docket, anatomical posture) paired with concrete zero-latency offline metrics. Separate quiet metadata with `·` dots and `/ 01`, `/ 02` section indices rather than all-caps pill clutter.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Footer** → `@components/Footer.html`
- **Header** → `@components/Header.html`
- **Navigationshell** → `@components/NavigationShell.html`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`

## Do's and Don'ts
- **Do**: Alternate `#FAF8F2` (Ivory) and `#F3EFE6` (Paper) bands separated by `1px` `#DDD6C9` hairlines.
- **Do**: Reserve Oxblood (`#6E0E14`) for primary CTAs, italic serif emphasis, section index numbers (`/ 01`), and the centered scissors emblem.
- **Do**: Use `Cormorant Garamond` italic serif for editorial accents, `Plus Jakarta Sans` for UI copy, and `JetBrains Mono` with `tabular-nums` for measurements, prices, and docket IDs.
- **Don't**: Use dark obsidian/slate backgrounds or neon accents.
- **Don't**: Add arbitrary Tailwind bracket classes (`tracking-[...]`, `leading-[...]`, `bg-[#...]`)—use named tokens and CSS classes.
