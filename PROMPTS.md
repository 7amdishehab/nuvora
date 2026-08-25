# Nuvora — Phased Build Prompts

Feed these to your AI tool **in order**, one phase per session. Make sure `CONTEXT.md` and `API-REFERENCE.md` are already loaded in its context (repo root, or pasted once) — the prompts below deliberately don't repeat that information, to keep them short.

After each phase: review the diff, run `ng build`, then move to the next phase.

---

## Phase 0 — Project setup (project already created via `ng new`)

```
This Angular 22 project already exists (created manually). Do NOT run `ng new`.
Instead:

1. Remove SSR if present — follow the "SSR — turn it off" steps in CONTEXT.md.
2. Tailwind CSS v4 is already installed (tailwindcss, @tailwindcss/postcss in
   package.json). Just check/create .postcssrc.json is wired for v4, then
   write src/styles.css with @import "tailwindcss" and the full @theme block
   from CONTEXT.md's design system section, including the .dark override.
3. Confirm zoneless is active by default: no "zone.js" in package.json
   dependencies or in angular.json polyfills. If zone.js is present, remove it
   and add provideZonelessChangeDetection() to app.config.ts.
4. Create the folder structure exactly as described in CONTEXT.md (core/,
   shared/, features/ subfolders — they don't exist yet).
5. Create src/environments/environment.ts and environment.prod.ts, both with
   apiUrl: 'https://dummyjson.com'.

Run `ng build` at the end to confirm it compiles.
```

---

## Phase 1 — Models & core services

```
Using the field lists in API-REFERENCE.md, create in core/models:
- product.model.ts: Product, ProductsResponse, Category interfaces
- user.model.ts: User, LoginRequest, AuthResponse interfaces
- cart.model.ts: CartItem { product, quantity }, CartTotals { subtotal, discount, shipping, total, itemsCount }

Create in core/services (follow the state/data-fetching rules in CONTEXT.md):
1. ProductService — use httpResource() for getProducts(query), getProduct(id),
   getCategories(). Support pagination, search (/products/search), category
   filter (/products/category/{slug}), and sortBy/order — see API-REFERENCE.md
   for exact params.
2. AuthService — signal for user + token (persisted to localStorage), computed
   isAuthenticated. login() uses HttpClient POST /auth/login (plain HTTP call,
   not a resource, since it's a mutation) + tap() to persist session. logout()
   clears everything.
3. CartService — signal<CartItem[]>, auto-persisted to localStorage via
   effect(). computed totals (free shipping over $1000, else $50 flat).
   Methods: add, updateQuantity, remove, clear.
4. WishlistService — same pattern as CartService, simpler (Product[], toggle()).
5. ToastService — signal<Toast[]>, show()/success()/error()/dismiss(), auto-
   dismiss after 3s.
6. LoadingService — signal counter, computed isLoading.
```

---

## Phase 2 — Guards, interceptors, routing

```
Create (functional style, per CONTEXT.md):
1. core/guards/auth.guard.ts — authGuard (redirect to /auth/login with
   returnUrl query param if not authenticated) and guestGuard (redirect
   authenticated users away from /auth/*).
2. core/interceptors/auth.interceptor.ts — attach
   Authorization: Bearer {token} when AuthService has a token.
3. core/interceptors/loading.interceptor.ts — LoadingService.start()/stop()
   around each request via finalize().
4. core/interceptors/error.interceptor.ts — catchError: on 401 call
   auth.logout() + redirect to login; on status 0 show connectivity toast;
   otherwise show the API error message or a generic one, via ToastService.

Update app.config.ts: provideZonelessChangeDetection(), provideRouter with
withComponentInputBinding() + withViewTransitions(), provideHttpClient with
the 3 interceptors above.

Create app.routes.ts with lazy loadComponent for every route:
'', 'products', 'products/:id', 'cart', 'wishlist',
'checkout' (authGuard), 'orders' (authGuard), 'profile' (authGuard),
'auth/login' (guestGuard), 'auth/register' (guestGuard), '**' (NotFound).
```

---

## Phase 3 — App shell

```
Build these shared standalone components (Tailwind, design tokens from
CONTEXT.md, dark mode aware):

1. navbar — logo, search input (navigates to /products?q=), links to
   products/wishlist(badge)/cart(badge), auth-aware right side (login button,
   or avatar+name+logout when authenticated), dark/light toggle button, thin
   progress bar driven by LoadingService.isLoading(). Mobile hamburger menu.
2. footer — simple, links + short description.
3. toast — renders ToastService.toasts() as a stacked list, color-coded by
   type, manual dismiss button, bottom-center on screen.
4. theme-toggle logic — core/services/theme.service.ts: signal<'light'|'dark'>
   persisted to localStorage, effect() toggles the 'dark' class on
   document.documentElement.

Wire Navbar + RouterOutlet + Footer + Toast into app.ts/app.html.
```

---

## Phase 4 — Home, product card, product list

```
1. features/products/product-card — input.required<Product>(), shows image,
   category, title (2-line clamp), star rating (build a small reusable
   star-rating component), discounted price + strikethrough original price,
   "add to cart" button, wishlist toggle heart icon. Whole card links to
   /products/:id.

2. features/home — hero section with CTA to /products, "top rated" section
   (8 products via ProductService, sortBy=rating&order=desc), category tiles
   (first 6 from getCategories()) linking to /products?category=slug. Use
   the httpResource's isLoading()/hasValue() states for skeleton loaders and
   empty states.

3. features/products/product-list — reads q/category from query params,
   sidebar with category filter + sort dropdown, responsive product grid,
   simple pagination (skip/limit/total), skeleton loading state, "no results"
   empty state.
```

---

## Phase 5 — Product detail, cart, wishlist

```
1. features/products/product-detail — id from route param, httpResource-based
   fetch, image gallery (thumbnail + clickable sub-images), title/description/
   rating/price/stock/availabilityStatus, quantity stepper capped at stock,
   add-to-cart + add-to-wishlist buttons, tabs (description / shipping &
   returns / reviews from the reviews[] array). 404-redirect if not found.

2. features/cart — cart-page: item list (image, name, unit price, qty +/-,
   line total, remove), empty state with CTA, order summary sidebar
   (CartService.totals()), "checkout" button → /checkout, confirm-dialog
   component (reusable) before removing an item or clearing the cart.

3. features/wishlist — wishlist-page: grid of ProductCard for
   WishlistService.items(), empty state.
```

---

## Phase 6 — Auth, checkout, orders, profile

```
1. features/auth/login — Reactive Form (username required, password required
   min 4 chars), inline validation errors after touch/submit, "use demo
   account" button that fills emilys/emilyspass (see API-REFERENCE.md), on
   success navigate to returnUrl or '/', toast on success/failure.

2. features/auth/register — Reactive Form (name, email with Validators.email,
   username, password, confirm-password with a custom validator). On submit,
   POST /users/add per API-REFERENCE.md, then show a note that this is a
   simulated account and redirect to /auth/login with the demo credentials
   pre-filled.

3. features/checkout (authGuard) — Reactive Form for shipping address + phone,
   payment method radio (cash on delivery / card — UI only, no real payment
   processing), order summary sidebar. On submit: save a fake order object to
   localStorage (id, date, items snapshot, total), CartService.clear(),
   redirect to /orders with a success toast.

4. features/orders (authGuard) — list orders saved in localStorage (order #,
   date, item count, total, a static "Processing" status), empty state.

5. features/profile (authGuard) — show AuthService.user() (avatar, name,
   email, username), logout button.
```

---

## Phase 7 — Polish & ship

```
1. Add features/not-found — styled 404 page matching the design system.
2. Responsive pass on 375px / 768px / 1280px for every page built so far.
3. Add loading="lazy" + meaningful alt text to all product/user images.
4. Accessibility pass: visible focus states, sufficient contrast in both
   light and dark mode, aria-labels on icon-only buttons (wishlist heart,
   theme toggle, menu hamburger).
5. Add basic meta tags (title, description) to index.html.
6. Run `ng build --configuration production` and fix any errors/warnings.
7. Write README.md: project description, tech stack, local setup steps,
   live demo link (once deployed to Vercel/Netlify).
```
