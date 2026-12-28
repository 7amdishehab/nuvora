# Nuvora

A portfolio e-commerce storefront — "good things, gathered." Built with Angular 22
against the live [DummyJSON](https://dummyjson.com) API to demonstrate current,
production-grade Angular practice: standalone components, zoneless change detection,
signal-based state, and declarative data fetching, wrapped in a restrained
black/white/gold design system.

## Tech stack

| Piece                             | Why                                                                                                                                                      |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Angular 22, standalone            | No NgModules; every component is self-contained and lazy-loadable via `loadComponent`.                                                                   |
| Zoneless change detection         | `provideZonelessChangeDetection()` + signals only — no `zone.js`, no manual `ChangeDetectorRef`, OnPush is the framework default.                        |
| Signals for state                 | `signal`/`computed`/`effect`/`linkedSignal` everywhere; no NgRx, no `BehaviorSubject` for component/service state.                                       |
| `httpResource()` for GET          | Declarative fetching for products, categories, and product detail — loading/error/value states without manual subscription management.                   |
| `HttpClient` + RxJS for mutations | POST/PUT/DELETE (auth, checkout) stay on plain `HttpClient`/`tap`/`catchError` since they're one-shot actions, not resources.                            |
| Reactive Forms                    | `FormGroup`/`FormControl` for login, register, and checkout — the stable, tooling-mature choice over the newer Signal Forms API.                         |
| Functional guards/interceptors    | `CanActivateFn`, `HttpInterceptorFn` — no class-based DI ceremony.                                                                                       |
| Tailwind CSS v4                   | Design tokens (color, radius, shadow, motion) live in a single `@theme` block in `src/styles.css` — no scattered custom CSS files.                       |
| Fraunces + Inter                  | Fraunces (serif) carries display type — hero, page and section titles; Inter (sans) carries everything else. The pairing itself is the hierarchy signal. |
| DummyJSON                         | Free, public, real HTTP — products, categories, and JWT-based auth against a live backend instead of mocked data.                                        |

SSR is intentionally off: this is a CSR portfolio demo, and cart/wishlist/auth/theme
state persist to `localStorage` directly in service constructors and `effect()`s, which
doesn't exist server-side.

## Features

- Product browsing with search, category filters, sorting, and pagination against the
  live catalog
- Product detail pages with an image gallery, quantity stepper, delivery facts,
  reviews and related products
- Persistent cart and wishlist (`localStorage`-backed via `effect()`) with stock-aware
  quantity controls
- JWT login against DummyJSON's real auth endpoints, with route guards on
  checkout/orders/profile and an interceptor that renews an expired token once and
  repeats the request (registration is simulated by the API)
- Checkout flow and order history per account, kept in the browser
- Light/dark theme toggle, respecting system preference on first visit
- Responsive layout, keyboard focus states, and accessible labels throughout

## Design system

Restrained luxury for everyday goods: black-and-white structure, a single deliberate
gold accent, and a Fraunces/Inter type pairing. Products stand on a gold shelf line that
runs across each row. No blue/purple, no
decorative gradients or blobs — gold is used sparingly (a border, a CTA fill, a hover
state), never as a large fill.

Full spec — exact color tokens, glass material recipes, type scale, component patterns,
and anti-patterns — lives in [`design-system/MASTER.md`](design-system/MASTER.md). Don't
duplicate it here; that file is the source of truth.

## Getting started

Requirements: Node.js compatible with Angular 22 (`^22.22.3`, `^24.15.0`, or `>=26.0.0`),
npm `>=8`.

```bash
npm install
npm start
```

Open `http://localhost:4200/`.

**Demo login:** `emilys` / `emilyspass` (a real DummyJSON test account — the login form
also has a one-click autofill for it).

## Commands

```bash
npm start       # Dev server at localhost:4200
npm run build   # Production build → dist/nuvora/
npm run watch   # Development build, rebuilds on change
npm test        # Unit tests (Vitest)
```

## Project structure

```
src/app/
├── core/{guards,interceptors,models,services}
├── shared/components/{navbar,footer,toast,icon,star-rating,
│                       confirm-dialog,theme-toggle,state-panel,form-field,
│                       order-totals,product-grid,quantity-stepper}
├── features/
│   ├── home
│   ├── products/{product-list,product-detail,product-card}
│   ├── cart
│   ├── wishlist
│   ├── checkout
│   ├── orders
│   ├── profile
│   ├── auth/{login,register}
│   └── not-found
├── app.config.ts
├── app.routes.ts
└── app.ts
```

Each component is two files (`.ts` + `.html`); only trivial components use an inline
template. All routes are lazy-loaded via `loadComponent`.
