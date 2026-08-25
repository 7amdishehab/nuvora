# DummyJSON API Reference — verified against https://dummyjson.com/docs

Base URL: `https://dummyjson.com`

Only use endpoints listed here. If something isn't here, don't guess it — it doesn't exist on this API.

## Products

| Purpose | Request |
|---|---|
| List (default 30 items) | `GET /products?limit=12&skip=0` |
| Single product | `GET /products/{id}` |
| Search | `GET /products/search?q=phone` |
| Sort | `GET /products?sortBy=title&order=asc` (`order`: `asc`\|`desc`) |
| All categories (objects) | `GET /products/categories` → `[{ slug, name, url }]` |
| All categories (slugs only) | `GET /products/category-list` → `["beauty", "fragrances", ...]` |
| Products by category | `GET /products/category/{slug}` |
| Add (simulated, not persisted) | `POST /products/add` |
| Update (simulated) | `PUT /products/{id}` or `PATCH /products/{id}` |
| Delete (simulated) | `DELETE /products/{id}` → adds `isDeleted`, `deletedOn` |

List responses shape: `{ products: Product[], total: number, skip: number, limit: number }`

**Product fields** (from `GET /products/1`):
```
id, title, description, category, price, discountPercentage, rating, stock,
tags: string[], brand?, sku, weight,
dimensions: { width, height, depth },
warrantyInformation, shippingInformation, availabilityStatus,
reviews: { rating, comment, date, reviewerName, reviewerEmail }[],
returnPolicy, minimumOrderQuantity,
meta: { createdAt, updatedAt, barcode, qrCode },   // optional, skip in UI unless needed
thumbnail, images: string[]
```

## Auth

| Purpose | Request |
|---|---|
| Login | `POST /auth/login` body `{ username, password, expiresInMins? }` (default 60) |
| Current user | `GET /auth/me` header `Authorization: Bearer {accessToken}` |
| Refresh token | `POST /auth/refresh` body `{ refreshToken?, expiresInMins? }` |

Login response:
```
{ id, username, email, firstName, lastName, gender, image, accessToken, refreshToken }
```

**Test credentials** (real, working): `username: emilys`, `password: emilyspass`

Use the `Authorization: Bearer {accessToken}` header approach (not cookies) — simpler for a pure SPA and works cross-origin without `credentials: 'include'`.

## Users (only for the Register-page simulation)

| Purpose | Request |
|---|---|
| Add user (simulated, not persisted) | `POST /users/add` body `{ firstName, lastName, email, username, password, ... }` |

DummyJSON has no real "create account" endpoint — `/users/add` returns a fake new user object but does **not** let you log in with it afterward. Register page must say so in a small note near the submit button, and redirect to `/auth/login` with the demo credentials pre-filled after a successful simulated submit.

## Carts (optional — only if you want backend-synced cart instead of localStorage-only)

| Purpose | Request |
|---|---|
| Add cart (simulated) | `POST /carts/add` body `{ userId, products: [{ id, quantity }] }` |
| Update cart (simulated) | `PUT /carts/{id}` body `{ merge: true, products: [...] }` |

Not required for the plan in `PROMPTS.md` — the cart there is fully client-side via `CartService` + `localStorage`, which is simpler and still demonstrates signals well. Only wire this up if you have spare time.

## Global query params (work on most list endpoints)

- `limit` / `skip` — pagination. `limit=0` returns all items.
- `select=field1,field2` — return only specific fields.
- `sortBy` / `order` — sorting.
