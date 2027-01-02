# HIKARI Modern Interface System

Minimal · Futuristic · Functional · Expressive

This is a design direction for HIKARI interfaces, not a claim that every item below is already in every project. Use what helps the content and add effects last. The same guide is built into HIKARI ./DESK under Knowledge Center → HIKARI design guide.

## Pillars

| Pillar | Meaning |
|---|---|
| Minimal | Drop what does not help. Empty space is part of the design. |
| Futuristic | Dark surfaces, thin lines, a lime accent, in measure. |
| Functional | Clear buttons, readable text, comfortable for fingers. |
| Expressive | One signature touch per screen. |

## Night Bloom palette

| Role | Hex |
|---|---|
| Background | `#101215` |
| Surface | `#191d20` |
| Border | `#30383b` |
| Text | `#e2e8df` |
| Muted text | `#a9b5a1` |
| Lime accent | `#c5ee34` |
| Mint | `#a8d6a0` |
| Amber | `#e8b879` |
| Violet | `#d4b5f0` |
| Cyan | `#78c9d8` |

Use one accent for actions; the other colors are markers. On a light theme do not use `#c5ee34` for text: use a darker green such as `#486200`.

## Visual language

- **Dark theme:** very dark gray surfaces; raise layers with a slightly lighter shade.
- **Light theme:** off-white background, contrast checked again.
- **Typography:** one or two typefaces, four or five sizes, body around 16px with line height 1.5.
- **Glassmorphism:** subtle, on headers and floating panels only.
- **Ambient glow:** low opacity, one or two spots.
- **Borders and cards:** 1px borders, rounded corners, inner radius smaller than outer.
- **Bento grid:** tile size follows importance.

## Interaction

- Smooth scrolling that does not fight the native scroll.
- Scroll reveal once, never holding content back.
- Micro-interactions of about 150 to 300 ms.
- Magnetic hover for mouse users only; give touch a pressed state.
- Short page transitions that follow the navigation direction.
- A command palette that reaches every action.
- Respect `prefers-reduced-motion`.

## Layout

- Slim sticky navigation.
- Responsive grid: one column on phones, two to four on wide screens.
- Floating elements that never cover content.
- Modular components, one job each.
- Adaptive sidebar: fixed on desktop, a drawer on phones.
- Consistent spacing on a 4, 8, 12, 16, 24, 32 scale.

## Accessibility floor

- Normal text contrast of at least 4.5:1.
- Never rely on color alone.
- Touch targets of at least 44px.
- Visible keyboard focus.

## Learning order

1. Hierarchy
2. Spacing
3. Typography
4. Color
5. Layout, phone first
6. Effects
