# Nuvora — Liquid Glass Refactor (v6)

Combines two inputs: (1) the `ui-ux-pro-max-skill` tool for design-system generation, (2) the Anthropic frontend-design skill's core rule — ground every choice in what Nuvora actually is (a general lifestyle store), don't copy a luxury-perfume brief wholesale. Same rule as before: open only listed files per phase.

---

## Phase 0 — Install the design tool for Copilot & generate a grounded design system

```
# In your project root, in a terminal (not Copilot chat):
npm install -g ui-ux-pro-max-cli
uipro init --ai copilot
```

Then in Copilot Chat, use the slash command with a brief written for what Nuvora
actually is — not a direct copy of the luxury-perfume demo brief:

```
/ui-ux-pro-max Generate a design system for Nuvora, a general lifestyle
e-commerce store ("good things, gathered"). Direction: restrained luxury,
black/white/gold only (#000000, #FFFFFF, #FFD700 — no blue, no purple, no
gradients as large fills). Apple-style liquid glass material (translucent
frosted surfaces, specular highlight edges, layered depth) as the signature
texture, built from black/white mixes, not color gradients. Use the exact
tokens already defined in CONTEXT.md's "Design system v4" section — don't
invent a different palette. Add: a brand-story/values section and an
"insider perks" CTA section (early access + member pricing framing, not
ultra-luxury exclusivity language — Nuvora sells everyday goods, not luxury
goods). Persist output to design-system/MASTER.md.
```

Review the generated `design-system/MASTER.md` before Phase 1 — confirm it
respects the existing brand colors and didn't invent a new unrelated palette.

---

## Phase 1 — Liquid glass material system

```
#file:src/styles.css

Add a `.glass` utility family (the signature texture for this refactor):

1. .glass-surface — the base material:
   background: color-mix(in srgb, var(--color-surface) 65%, transparent);
   backdrop-filter: blur(20px) saturate(150%);
   border: 1px solid color-mix(in srgb, white 18%, transparent);
   (adjust the border mix to color-mix(in srgb, white 8%, transparent) in
   .dark for a subtler edge on dark backgrounds)

2. .glass-specular — an inset highlight for the "liquid" look: a ::before
   pseudo-element, subtle diagonal white gradient at ~8% opacity top-left
   fading to transparent, pointer-events: none.

3. .glass-elevated — combine glass-surface + a soft multi-layer shadow
   (0 8px 32px rgba + 0 1px 2px rgba) for cards/modals that need to look
   like they're floating above the page, not flat on it.

Apply .glass-surface + .glass-specular to the navbar (replacing the current
bg-surface/70 backdrop-blur-xl if that's what's there now) — this becomes
the primary place users notice the new material.
```

---

## Phase 2 — Brand story & values section (new home page section)

```
#file:src/app/features/home/home.html
#file:src/app/features/home/home.ts

Add a new section between the hero and the product grid: a short brand-story
block. Ground the copy in what Nuvora actually is — don't invent luxury
heritage language. Structure:
- A short eyebrow label + heading (e.g. "Why Nuvora")
- 3 value cards (.glass-elevated), each: icon (app-icon), short title, one
  sentence — e.g. curated selection, real fast delivery, easy returns —
  adapt to whatever value props already exist elsewhere in the app (check
  the current footer/hero copy for consistency, don't contradict it).
Keep this section text-led and quiet — it's supporting content, not another
hero, per the "spend your boldness in one place" principle (the hero and
the glass navbar are already the bold moments).
```

---

## Phase 3 — Premium product showcase (hero product treatment)

```
#file:src/app/features/home/home.html
#file:src/app/features/home/home.ts

Add a featured single-product showcase section (editorial layout, not another
grid): pick the top-rated product from the existing httpResource data,
large image on one side, product name/price/short description + "Shop now"
CTA on the other, wrapped in .glass-elevated with a subtle floating
animation (translateY oscillation, ~4s ease-in-out infinite, respects
prefers-reduced-motion). This is the "signature" showcase moment — apply
.font-display to its heading.
```

---

## Phase 4 — Insider perks CTA section

```
#file:src/app/features/home/home.html
#file:src/app/features/home/home.ts

Add a CTA band (full-width, .glass-elevated on a solid --color-text
background — i.e. black in light mode / white in dark mode, for maximum
contrast against the rest of the page) promoting an "insider" framing
appropriate to Nuvora — early access to new arrivals, member-only pricing on
select items — not "exclusive luxury membership" wording. Heading in
--font-display, a thin --color-gold underline or border as the only accent,
one CTA button with a gold fill. Link to /auth/register if not authenticated,
or a "you're already in" state if AuthService.isAuthenticated() is true —
reuse existing auth state, don't build a separate membership system this week.
```

---

## Phase 5 — Consistency & QA

```
1. Confirm .glass-surface/.glass-elevated look correct in both light and
   dark mode — glass effects are easy to get wrong in light mode (can look
   muddy) — check contrast of text placed on top of glass surfaces.
2. Confirm the new Phase 2-4 sections don't duplicate the existing
   Phase 1-3 aurora/motion work from prior rounds — glass material and
   aurora blobs can coexist (navbar = glass, hero background = aurora) but
   don't stack both effects on the same element.
3. Re-run through the full user flow once more (browse → wishlist → cart →
   checkout → orders) to confirm nothing broke — same regression check as
   every previous round.
4. Run `ng build --configuration production`, fix any errors/warnings.
```

---

## Phase 6 — Mobile & small-screen audit (explicit focus)

```
Check every page touched across all rounds so far at 320px, 375px, and 414px
widths specifically (not just 768px+):

1. Navbar: .glass-surface backdrop-filter can be expensive on older mobile
   Safari — confirm it doesn't cause visible jank on scroll on a real or
   simulated mobile device. Confirm the mobile menu still works correctly
   with the new glass material (readable text on top of it, no low-contrast
   gold-on-glass issues).
2. Fraunces headings: serif display fonts can wrap awkwardly at narrow
   widths — check hero headline, section titles, and the featured-product
   showcase heading (Phase 3) don't produce orphaned single words or
   overflow. Reduce font-size at the sm breakpoint if needed rather than
   letting it wrap badly.
3. Featured product showcase (Phase 3): confirm the two-column editorial
   layout (image + info) stacks cleanly to one column on mobile, image
   doesn't get cropped oddly, floating animation doesn't cause layout shift.
4. Brand-story value cards (Phase 2) and insider CTA band (Phase 4): confirm
   they reflow to single-column on mobile without the .glass-elevated
   padding making them feel cramped.
5. Gold-on-white and gold-on-black contrast at small text sizes (captions,
   badges) — #FFD700 has low contrast against white specifically; anything
   using gold text on a white/pale background at small size should switch
   to --color-gold-deep (#C9A227) or use gold only for borders/icons, never
   small body text, at those sizes.
6. Confirm no horizontal scroll/overflow on any page at 320px — the
   narrowest realistic width.
```
