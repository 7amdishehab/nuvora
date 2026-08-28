# Nuvora — Project Context

Paste this file once into your AI tool's persistent context (e.g. `CLAUDE.md` at repo root for Claude Code, or `.cursorrules` for Cursor). Every phase prompt in `PROMPTS.md` assumes this is already loaded — don't repeat it manually each time.

## What this is

A portfolio e-commerce app built with **Angular 22** (latest stable, released June 3, 2026) to demonstrate current, production-grade Angular skills for a job/training application. Real backend calls to a free public API (DummyJSON) — not mocked data.

## Prerequisites — check before running `ng new`

Angular 22 requires:

- **Node.js**: `^22.22.3` or `^24.15.0` or `>=26.0.0` (Node 22.22.2 and below will fail — check with `node -v`, upgrade if needed)
- **TypeScript**: `6.0.x` (installed automatically by `ng new`, don't downgrade it)
- **npm**: `>=8.0.0`

## SSR — turn it off

Angular 22's `ng new` now enables Server-Side Rendering by default unless you opt out. If your `package.json` has `@angular/ssr`, `@angular/platform-server`, `express`, or a `serve:ssr:*` script, SSR is on. **Remove it** for this project:

- SSR renders each page once on a Node server before sending it to the browser. Every service in this plan (`CartService`, `WishlistService`, `AuthService`, `ThemeService`) reads/writes `localStorage` directly in constructors and `effect()`s. `localStorage` doesn't exist in Node, so SSR will crash the moment any of them runs server-side.
- This is a portfolio demo, not an SEO-critical public site — CSR (client-side rendering) is simpler, faster to ship this week, and removes an entire class of bugs an AI assistant is likely to introduce while wiring up localStorage-based state.

To remove it from an already-generated project, ask your AI tool to:

```
Remove Angular SSR from this project:
1. Uninstall @angular/ssr, @angular/platform-server, express, @types/express
2. Delete src/server.ts, src/main.server.ts, src/app/app.config.server.ts (whichever exist)
3. In angular.json, remove the "server", "prerender", "ssr" options from the
   build target, and remove any "serve-ssr" / "prerender" targets
4. Remove the "serve:ssr:*" script from package.json
5. Confirm `ng build` and `ng serve` still work afterward
```

## Tech stack & non-negotiable conventions

| Area                            | Decision                                                                                                                                                                                    |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Framework                       | Angular 22.1.x — Standalone Components only, no NgModules                                                                                                                                   |
| Change detection                | Zoneless (`provideZonelessChangeDetection`), OnPush is the framework default in v22 — don't set `changeDetection` manually                                                                  |
| State                           | Signals only (`signal`, `computed`, `effect`, `linkedSignal`). No NgRx, no manual `BehaviorSubject` for component/service state                                                             |
| Data fetching (GET)             | `httpResource()` from `@angular/common/http` — stable in v22. Use it for products, categories, product detail                                                                               |
| Data fetching (POST/PUT/DELETE) | Plain `HttpClient` + RxJS (`tap`, `catchError`), since these are mutations, not resources                                                                                                   |
| Forms                           | Reactive Forms (`FormGroup`/`FormControl`, `ReactiveFormsModule`) — industry standard, keep it, don't switch to the new Signal Forms API (too new/unstable in tooling to risk it this week) |
| Inputs/Outputs                  | Signal-based: `input()`, `input.required()`, `output()` — not the legacy `@Input()`/`@Output()` decorators                                                                                  |
| Guards/Interceptors             | Functional only: `CanActivateFn`, `HttpInterceptorFn`                                                                                                                                       |
| Routing                         | Lazy-loaded per route via `loadComponent`                                                                                                                                                   |
| Template syntax                 | New control flow: `@if`, `@for`, `@switch` — never `*ngIf`/`*ngFor`                                                                                                                         |
| Styling                         | Tailwind CSS v4.3.x, config via `@theme` in `styles.css`, no large custom CSS files                                                                                                         |
| HTTP client transport           | Angular 22 uses Fetch by default — no extra config needed                                                                                                                                   |
| API                             | `https://dummyjson.com` — see `API-REFERENCE.md`. Never invent an endpoint or field that isn't in that file                                                                                 |

## Design system — v4, Black / White / Gold (luxury direction, replaces the earlier blue/purple v2)

**Explicit decision: no blue, no purple anywhere.** Palette is black, white, and refined deep gold — primary brand color is `#C9A227` (refined luxury), with bright gold `#FFD700` reserved for sparingly-used accent moments (foil effects, hover glows). Black and white form the foundation.

```css
@theme {
  /* Gold — the only accent color. Refined deep gold is primary for CTAs, borders, highlights. Bright gold used sparingly only. */
  --color-gold: #c9a227; /* refined deep gold, primary accent */
  --color-gold-bright: #ffd700; /* bright yellow-gold, accent moments only (hover glow, foil sweep, icons) */
  --color-gold-pale: #f5e6a8; /* subtle tint forؤ glass highlights/backgrounds */

  /* Light mode */
  --color-bg: #ffffff;
  --color-surface: #fafaf9; /* barely-off-white, for card separation from pure-white bg */
  --color-border: #ece6d6; /* warm hairline, harmonizes with gold instead of neutral gray */
  --color-text: #000000;
  --color-muted: #6e6659;

  /* Semantic — deliberately NOT gold-adjacent (a "warning" state must not look like the brand accent) */
  --color-success: #2f6b4f; /* deep emerald, not neon green */
  --color-error: #8b1e2f; /* wine/burgundy, not stock red */
  --color-warning: #a9631e; /* burnt amber, kept clearly distinct from --color-gold */
}
.dark {
  --color-bg: #000000;
  --color-surface: #0d0d0d;
  --color-border: #2a2210; /* low-opacity gold-black blend, not flat gray */
  --color-text: #ffffff;
  --color-muted: #a8a8a8;
  /* gold tokens stay identical in dark mode — gold on black is the classic pairing, no shift needed */
}
```

No `--gradient-brand` anymore. Luxury reads as restraint, not gradients — flat gold + generous black/white space + thin gold hairline rules/dividers, per the frontend-design skill's point that gradients are an overused AI default. Where a "gold foil shimmer" effect is wanted (e.g. on hover), animate a gold-to-pale-gold-to-gold sweep across text/borders — that's a real luxury/foil technique, not a generic tech gradient.

Brand assets: `public/logo.png` / `public/transparentLogo.png` are the OLD blue/purple logo — don't use them anymore. Use the two recolored variants instead: `public/transparentLogo-gold-on-light.png` (light backgrounds) and `public/transparentLogo-gold-on-dark.png` (dark/black backgrounds — the first variant's darkest corner nearly disappears on true black, this one uses a bronze base instead of near-black so the mark stays fully visible). These are a quick programmatic recolor (diagonal black→gold gradient fill of the same shape) — good enough to ship this week; commission a proper redesign from the original designer/an AI image tool later for sharper lighting/shading on the ribbon folds. `public/cart.png`'s illustration uses purple/pink/orange tones that will now clash — either recolor it too (same treatment) or replace empty-state images with a simple gold line-icon instead for this round.

Style direction: **restrained luxury**, not maximalist tech. Generous whitespace, black text on white (or white on black), gold used sparingly and deliberately (a thin border, a CTA fill, an icon, a hover state) — never as a large background fill (bright gold as a big surface reads cheap/casino, not premium). `rounded-lg` at most (luxury reads sharper-edged than the previous `rounded-2xl` softness) — or even fully square corners on cards for an editorial, boutique feel; pick one and stay consistent.

### Typography — serif + sans pairing (updated for the luxury direction)

Space Grotesk (geometric sans) suited the old tech-gradient identity, not this one. Switch the display font to an elegant serif — verified available on npm:

- Display font: **Fraunces** (`@fontsource/fraunces`) — warm, contemporary serif, reads editorial/premium without being as classically formal as Playfair Display (keeps Nuvora visually distinct from the 3otor.shop reference, which uses Playfair). Weights 400/500/600, italic for accent phrases if wanted.
- `--font-display: "Fraunces", "Inter", serif;` on hero headline, page titles, section headings. Inter stays for body/UI/buttons/labels — the sans/serif contrast itself is the hierarchy signal, don't apply the serif everywhere.

### Direction v3 — Liquid Glass / premium editorial (see REFACTOR-LIQUID-GLASS-PROMPTS.md)

Nuvora is moving toward a more premium, editorial feel: Apple-style "liquid glass" material (translucent frosted surfaces, specular highlight edges, layered depth) as the signature texture, plus storytelling/brand-values content sections and an adapted "insider perks" CTA — not a literal luxury-boutique copy-paste, since Nuvora sells everyday "good things," not high-luxury goods. The glass material is color-agnostic (built from `--color-surface`/black-white mixes) so it carries over unchanged onto the new gold/black/white palette — only the token values changed, not the glass technique itself.

## Folder structure

```
src/app/
├── core/{guards,interceptors,models,services}
├── shared/components/{navbar,footer,toast,spinner,star-rating,confirm-dialog,theme-toggle}
├── features/{home,products/{product-list,product-detail,product-card},cart,wishlist,checkout,orders,profile,auth/{login,register},not-found}
├── app.config.ts
├── app.routes.ts

└── app.ts
```

Each component = 2 files (`.ts` + `.html`), except trivial ones (e.g. Spinner) which may use an inline template.

## Interview talking points (for reference, not for the AI)

- Angular 22 stable stack: zoneless + OnPush by default, `httpResource` for declarative data fetching, functional guards/interceptors, signal inputs/outputs
- `effect()` used for automatic localStorage persistence of cart/wishlist — zero boilerplate
- Design system built on CSS custom properties + Tailwind v4 `@theme`, with a working dark mode toggle
- Real auth flow (JWT access/refresh tokens) against a live API, not mocked
