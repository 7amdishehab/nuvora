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

## Design system: rooms

The shop is laid out as rooms. The home page opens on one (`features/home/room`), put together only
from products in the catalogue, each standing where it would stand and carrying its price.

- **Walls.** Every department has one quiet colour, set by `data-paint` with the `paint` utility.
  `paint-floor` adds the floor a product stands on. Walls are the only colour on the page: product
  pictures bring the rest. Never use a saturated fill as a background.
- **Pictures.** Only the API's own cut-out product photos. No stock photos, frames or badges.
- **Accent.** Deep petrol, for the main button, links and focus. Reductions use `--color-sale`, as text.
- **Type.** Mona Sans alone. Headings are set wide (`heading`), everything else at normal width.
- **Dark.** The page goes dark and the walls are dimmed, not blacked out, so dark products stay visible.
  Text on a wall always uses `--color-on-wall`.
- Do not add claims the shop can't keep, such as membership or member prices.

Live token values: `src/styles.css`. Rules for using them: `design-system/MASTER.md`.

## Folder structure

```
src/app/
├── core/{guards,interceptors,models,services}
├── shared/components/{navbar,footer,toast,icon,star-rating,state-panel,confirm-dialog,theme-toggle,form-field,order-totals,product-grid,quantity-stepper,logo}
├── features/{home/room,home,products/{product-list,product-detail,product-card},cart,wishlist,checkout,orders,profile,auth/{login,register},not-found}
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
