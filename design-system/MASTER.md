# Nuvora Design System

Nuvora is a general lifestyle e-commerce store: good things, gathered. The visual system should feel calm, edited, and premium without pretending the catalog is ultra-luxury. The design language is restrained luxury for everyday objects: clear browsing, warm editorial hierarchy, and Apple-style liquid glass as the signature material.

## Design Intent

Nuvora should feel like a carefully arranged shelf of useful, pleasing goods. The interface is quiet enough for many product categories, but distinct enough to feel owned: black and white structure, sparse gold emphasis, elegant serif display type, and frosted glass layers that make navigation and feature panels feel tactile.

Do not copy perfume, jewelry, or couture language wholesale. Nuvora sells everyday lifestyle goods, so copy should frame curation, usefulness, quality, discovery, and member value.

## Color Tokens

Use the exact tokens from `CONTEXT.md` Design system v4. Do not introduce blue, purple, broad gradients, or unrelated palettes.

The live values are in the `@theme` and `.dark` blocks of `src/styles.css`. Dark mode is slightly
lifted from pure black and white, and `--color-gold-deep` is the gold that is readable as text.

### Color Use

- `--color-bg`: primary page canvas.
- `--color-surface`: subtle product cards, search panels, account surfaces, and glass fallback fill.
- `--color-text`: primary readable text.
- `--color-muted`: product metadata, helper copy, inactive controls.
- `--color-border`: hairline dividers, card boundaries, form fields, glass edge definition.
- `--color-gold`: primary CTA fill, active icons, small badges, focus accents, rating emphasis.
- `--color-gold-deep`: gold used as text, active states and focus rings. `--color-gold` itself is too light for text on white.
- `--color-gold-hover`: hover state for gold buttons.
- `--color-gold-pale`: thin highlights, specular edge glints, small reflective accents.

Gold must remain a deliberate accent. Avoid large gold backgrounds; they make the store feel loud and promotional rather than refined.

## The Shelf

The signature element, taken from the design intent above: products stand on one gold line that runs
the width of each row. It is the `shelf` utility in `src/styles.css`, and `app-product-grid` lays out
rows on it. Product pictures are cut-outs, bottom aligned, with no card, frame or badge around them.
Totals and department headings use the same line.

## Liquid Glass Material

The navigation bar is the only glass surface in use.

Liquid glass is Nuvora's signature texture. It should be built from translucent black/white mixes, backdrop blur, thin highlight edges, and layered depth. It is not a color gradient system.

### Light Glass

Use on top navigation, floating filters, newsletter/perks panels, product quick actions, and modal shells.

```css
.glass-light {
  background: color-mix(in oklab, var(--color-surface) 72%, transparent);
  border: 1px solid color-mix(in oklab, var(--color-border) 82%, transparent);
  box-shadow:
    inset 0 1px 0 color-mix(in oklab, #ffffff 72%, transparent),
    0 18px 48px color-mix(in oklab, #000000 10%, transparent);
  backdrop-filter: blur(18px) saturate(120%);
}
```

### Dark Glass

Use in dark mode and over black editorial bands.

```css
.glass-dark {
  background: color-mix(in oklab, var(--color-surface) 68%, transparent);
  border: 1px solid color-mix(in oklab, var(--color-border) 88%, transparent);
  box-shadow:
    inset 0 1px 0 color-mix(in oklab, #ffffff 12%, transparent),
    0 20px 56px color-mix(in oklab, #000000 42%, transparent);
  backdrop-filter: blur(20px) saturate(115%);
}
```

### Specular Edge

Use a narrow pseudo-element highlight on important glass panels.

```css
.glass-edge {
  position: relative;
  overflow: hidden;
}

.glass-edge::before {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  border-top: 1px solid color-mix(in oklab, var(--color-gold-pale) 62%, transparent);
  box-shadow: inset 0 1px 0 color-mix(in oklab, #ffffff 30%, transparent);
}
```

Use this effect sparingly: one primary glass moment per viewport is enough.

## Typography

- Display: Fraunces, used for hero headline, page titles, section headings, and occasional editorial pull lines.
- Body/UI: Inter, used for product data, navigation, buttons, forms, filters, and utility copy.
- Tone: Sentence case. Direct, useful, lightly editorial.

### Type Roles

- Hero title: Fraunces 56-84 desktop, 40-48 mobile, weight 500 or 600.
- Page title: Fraunces 40-56 desktop, 32-40 mobile.
- Section title: Fraunces 28-40 desktop, 26-32 mobile.
- Body: Inter 16-18, regular.
- Small labels: Inter 12-13, medium, uppercase only for compact UI labels where scanning matters.
- Price: Inter 16-20, semibold; use gold only for sale/member emphasis, not every price.

Do not use negative letter spacing. Keep display type elegant through spacing, line height, and contrast rather than compression.

## Shape, Spacing, And Layout

- Corners: `rounded-lg` at most; prefer 6-8px for cards, panels, and controls.
- Borders: 1px hairlines with `--color-border`; gold borders only for selected, active, or premium-value moments.
- Spacing: generous page rhythm, tighter product data density.
- Layout: editorial bands for story content, clean grids for shopping, glass overlays for controls.
- Cards: use only for repeated product/category items, modals, and framed tools. Do not nest cards inside cards.

## Core Components

### Navigation

Use translucent glass with strong readability. The logo should use:

- `public/logo-gold-on-light.webp` on light backgrounds.
- `public/logo-gold-on-dark.webp` on dark or black backgrounds.

Full-size originals are in `design-system/originals/`.

Avoid old blue/purple logo assets.

### Buttons

- Primary: black fill with white text in light mode; gold fill only for the highest-value commerce action.
- Dark mode primary: white fill with black text, or gold for high-value commerce action.
- Secondary: transparent or glass surface with text and hairline border.
- Icon buttons: use lucide icons where available, with tooltips for unfamiliar actions.

### Product Cards

Product cards should support fast shopping:

- The cut-out picture on the shelf, then title, price, rating and one quiet button.
- Wishlist as an icon.
- The old price struck through beside the new one, not a badge.

### Forms And Filters

Use glass panels for filter drawers, search overlays, and account forms. Inputs should have clear borders, visible focus rings, and readable placeholders. Gold focus accents are appropriate; blue focus rings are not.

### Empty States

Do not use the old purple/pink/orange cart illustration unless it has been recolored. Prefer a simple gold line icon, concise explanation, and one direct action.

## Brand Story Section

The home page carries this in its opening line and the shelves themselves.

Purpose: explain why Nuvora exists without sounding precious.

Recommended structure:

- Heading: "Good things, gathered."
- Body: "Nuvora brings together everyday finds for home, routine, gifting, and personal style - selected for usefulness, quality, and a little visual pleasure."
- Values:
  - Edited choice: fewer, clearer paths through a broad catalog.
  - Everyday quality: products that earn their place in daily life.
  - Calm shopping: a focused interface without noisy promotion.
  - Useful beauty: practical things can still feel considered.

Visual treatment: a full-width editorial band with one glass values panel and thin gold dividers. No numbered sequence unless presenting a real ordered process.

## Insider Perks CTA

Not built: the shop has no membership, early access or member prices, so the page does not promise
them. Copy for the day it does:

Purpose: invite repeat shoppers into early access and member pricing without ultra-luxury exclusivity language.

Recommended copy:

- Heading: "Shop a little earlier. Pay a little smarter."
- Body: "Join Nuvora Insider for early access to new drops, member pricing on selected finds, and quiet reminders when saved items are worth another look."
- Primary action: "Join Nuvora Insider"
- Secondary action: "View member picks"

Visual treatment: glass panel over a black or white band, gold hairline edge, restrained gold CTA or icon detail. The framing is helpful membership value, not velvet-rope exclusivity.

## Motion

Motion should be polished and sparse:

- Glass panels may lift 2-4px on hover.
- Product image quick actions may fade and slide in gently.
- Gold foil shimmer may appear on premium hover states, but only as a small text/border sweep.
- Respect reduced motion.

Avoid constant ambient animation and large gradient movement.

## Accessibility

- Maintain strong contrast for text on glass.
- Provide visible keyboard focus using gold and/or high-contrast outline.
- Ensure controls have stable dimensions and do not shift on hover.
- Use icons with accessible names.
- Keep translucent surfaces readable by pairing blur with enough opacity.

## Anti-Patterns

- No blue or purple.
- No broad color gradients or purple-blue gradient fills.
- No casino-like large gold surfaces.
- No luxury-perfume exclusivity language.
- No nested cards.
- No oversized marketing-only landing screen when the app should be shoppable.
- No old blue/purple logo usage.
- No decorative blobs, orbs, or generic AI background effects.

## Implementation Notes

The system should be implemented through Tailwind v4 `@theme` tokens in `styles.css`, small reusable classes for glass material, and Angular standalone components using the existing project conventions. Keep the first screen useful for shopping while allowing the brand story and insider perks sections to appear as part of the home experience.
