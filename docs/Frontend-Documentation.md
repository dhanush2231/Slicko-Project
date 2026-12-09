# SLICKO — Frontend Development Documentation
**Version:** 1.0 • **Date:** 9 December 2026  
**Deliverables:** Slicko-Pop, standalone React project.  
**Source:** Slicko_Docs(1).zip (05-FRONTEND portal specs, 04-INTEGRATION API standards, 02-SERVICE-DOCUMENTATION, 01-ARCHITECTURE gateway).

## 1. Purpose and scope
Slicko is a multi-vendor commerce marketplace with a customer storefront, seller workspace and admin workspace. The supplied documentation describes Angular; this implementation intentionally uses React per the frontend developer's request. This variant retains the previous Slicko frontend state and workflows. No database, backend or live payment service is included. The application runs on demonstration data; it does not make live API requests. The separate gateway client is a starting point for integration, not a completed live integration.

## 2. Technology and setup
React 18.3.1, Vite 6.1.0, React Router 6.30.1, Context state, native CSS, locally bundled WebP images, Node unit test runner. Node 20+ recommended (tested with Node 24).
Extract the archive and open Slicko-Pop in VS Code.
Run `npm ci`, then `npm run dev`. Open the terminal's local URL (normally port 5173).
Run `npm run build` for a production bundle and `npm test` for model tests.
`npm run preview` serves a built bundle locally. Run the second project with `npm run dev -- --port 5174`.
On a production static host configure SPA fallback to index.html for deep routes.
Do not commit node_modules or real credentials. .env contains only the non-secret theme switch; .env.example describes gateway configuration.

## 3. Design
- Pop: coral, peach, lavender and deep plum; festive photographic hero; four promotional tiles; colourful category grid and horizontal local product cards.
- Responsive layout adapts to stacked banners and two-column mobile product cards.
- All visual assets are bundled locally. Images are generated concept imagery, not live product photographs.
- Promotional tiles navigate to real frontend filters. No live promotions or delivery promises are made.

## 4. Implemented demonstration workflows
### Customer
Home, product listing and search, category/radius/budget filters, price/rating/distance sorts, same-day badges, product detail, standard variant display, wishlist, cart quantities and removal, checkout address/payment/delivery choices, indicative savings and totals, order confirmation/history/detail/tracking, cancellation, return/exchange request, purchase reviews, profile/address book and support ticket form. Sign-in/register/forgot/reset/email verify screens simulate auth. Demo roles are selected at login, not granted by server. Use example email addresses and any demo password at least eight characters; never type actual credentials. Cart/wishlist/order/account routes require a demo session; browsing is public. State is in memory and resets on full reload. Sign out clears private cart/wishlist/address state; order history uses email matching for demonstration only.
### Seller
Onboarding form, document selection and file size validation, approval status and gate, dashboard, product draft/editor, submission, stock adjustment, order and shipment list/status updates, earnings overview, settlement placeholder, settings. Seed demo seller is Aanya Studio; products created by seller are My Store. Seller order updates are disabled on mixed-seller orders to avoid modifying another seller's lines. Real sub-order APIs must replace local order model.
### Admin
Dashboard, seller application decisions, product moderation, categories/brands, customer lookup derived from demo orders, order oversight, return/exchange and payment views, commission and settlement placeholders, shipments, pincodes, role list, support resolution. Destructive demo decisions require confirmation. No real admin or financial actions, roles, permissions or document verification occur.

## 5. Bloom-style same-day delivery (proposed Slicko Express extension)
Customer selects a demo PIN: 560034, 560102, or 560064. Filtering checks active product, stock, seller coverage, example cutoff hour, distance and budget. Sample distances are fixtures, not computed from actual customer coordinates. Default demonstration hour is 10 AM; cutoff is 3 PM. Some items are standard only. Same-day quote requires every cart item eligible; fee is ₹29 within 2 km or ₹49 beyond, grouped per seller at maximum applicable fee. Standard shipping is shown free in the demo. No real promises are made.
Backend requirements before launch: customer location or address geocoding; seller geolocation, cutoff/timezone, opening hours, capacity, service radius, SKU-level stock and eligibility; delivery quotation with expiry, fees/tax/currency and split-seller delivery options; authoritative checkout fee validation; shipment tracking and courier assignment. Agree endpoint names and schema with backend team; do not send these speculative fields to existing checkout until agreed. COD and exchange/reviews/support are also demo extensions subject to backend decisions.

## 6. Gateway contract mapping
Public gateway base /api/v1; use HTTPS in real environments. No /internal/v1 endpoints may be called by browser. JSON body camelCase. Success envelope {data,meta}; metadata includes correlationId and page details on lists. Error envelope normalized by client. IDs are public UUIDs/business identifiers, not internal IDs; prices are integer paise.
`src/core/api.js` contains the initial gateway adapter; mock UI remains independent. Set VITE_API_BASE to the real gateway before integrating. Client stores access/refresh tokens only in memory, adds Authorization, X-Correlation-Id, optional Idempotency-Key, handles one refresh attempt and one GET network retry, 15-second timeout. Live auth/me claims and seller status must replace role dropdown. Do not rely on client checks for protection.

| Feature | Documented API | Integration state |
|---|---|---|
| Login/register | POST /auth/login, /auth/register | Adapter methods; mock UI |
| Identity | GET /auth/me | Adapter; pending UI permissions |
| Refresh | POST /auth/refresh | Adapter; verify actual refresh format |
| Password flows | /auth/password/* and verification per auth-service | Mock screens; confirm payloads |
| Catalogue | GET /products, /products/slug/{slug}, /categories, /brands | Adapter methods; mock data |
| Cart | GET /cart; POST /cart/items {sku,quantity}; PUT/DELETE /cart/items/{sku}; POST /cart/validate | Adapter; demo state |
| Wishlist | GET /wishlist; POST /wishlist/items; DELETE /wishlist/items/{sku}; move-to-cart | Read/add adapter; remaining methods pending |
| Addresses | GET/POST /users/me/addresses; PUT/DELETE /users/me/addresses/{id}; PUT .../default | Read/create adapter; remaining methods pending |
| Checkout | POST /checkout {addressId,lines:[{sku,quantity,sellerId}],paymentMethod} + Idempotency-Key | Adapter only; demo checkout uses address text and local total |
| Payment | POST /payments/{paymentId}/verify; GET /payments/{paymentId} | Pending Razorpay integration |
| Order | GET /orders, /orders/{id}, /orders/{id}/tracking; POST .../cancel, .../returns | Read adapters; mock mutations |
| Seller | POST /sellers/apply; GET /sellers/me; documents and withdraw | Apply/read adapters; upload pending |
| Seller products | GET/POST /seller/products, PUT /seller/products/{id}, variants/images/submit | Read adapter; mock draft editor |
| Inventory | GET /inventory, POST /inventory/{sku}/adjust, GET .../movements | Read adapter; demo adjustment |
| Seller orders | GET /seller-orders, PATCH /seller-orders/{id}/status | Read adapter; demo order statuses |
| Shipping | POST /shipments, PATCH /shipments/{id}, dispatch/tracking | Mock views; pending API |
| Earnings | GET /commissions/me, /commissions/me/entries, /settlements/me | Indicative sales; live ledger pending |
| Admin | /admin/sellers, /admin/products, /admin/customers, /admin/orders, /admin/refunds, /admin/payments | Generic GET adapter; demo operations |
| Admin catalogue | /admin/categories, /admin/brands | Demo local entries |
| Admin finance | /admin/commission-rules, /admin/commissions, /admin/settlements | Placeholder lists; financial integration pending |
| Admin operations | /admin/shipments, /admin/serviceable-pincodes | Demo views |
| Admin access | /admin/roles; PUT /admin/users/{userId}/roles | Role display; live permission guard pending |

All paths in table are relative to /api/v1. Reference the detailed per-service docs for exact methods, required fields, states and permission checks before wiring.

## 7. Route inventory
Customer: /, /products, /products/:slug, /search?q=, /cart, /wishlist, /checkout, /checkout/payment (demo same checkout), /order-success/:id, /orders, /orders/:id, /orders/:id/tracking, /account/*, /login, /register, /forgot-password, /reset-password, /verify-email, /sell.
Seller: /seller/dashboard, /seller/apply, /seller/application-status, /seller/products, /seller/inventory, /seller/orders, /seller/fulfilment, /seller/earnings, /seller/settlements, /seller/settings.
Admin: /admin/dashboard, /admin/sellers, /admin/products, /admin/categories, /admin/brands, /admin/customers, /admin/orders, /admin/refunds, /admin/payments, /admin/commission, /admin/settlements, /admin/shipments, /admin/pincodes, /admin/roles, /admin/support.
Detailed seller/admin resource routes from the backend spec are represented by list/dialog views; nested detail screens and final data models are integration work.

## 8. Integration checklist
1. Confirm React deviation and portal routing with backend team.
2. Confirm OpenAPI schemas for public list, variants, product images, address and authenticated identity.
3. Replace seed products and Context demo mutations with API-driven queries, pagination, loading/error handling and cancellations. Preserve paise totals returned by server.
4. Implement backend-backed permission guards for SUPER_ADMIN, ADMIN, SUPPORT, CUSTOMER and SELLER; ensure server-side authorization, ownership, seller approval and suspension.
5. Wire checkout cart validation, authoritative totals, stock reservation, idempotency and Razorpay verification. Confirm COD decision before enabling.
6. Implement real shipment status, seller order split, cancellation/return policies and business-specific flows.
7. Implement real document/image uploads, moderation notes, commissions, settlement maker/checker approvals and audit history.
8. Agree Express eligibility and quote endpoints before integrating.
9. Validate mobile, tablet, desktop, keyboard access, actual API integration and negative tests.
10. Replace demo role picker and demo fixtures before production.

## 9. Verification and limitations
The Pop build succeeded. Six model tests passed: express coverage/cutoff/stock; combined filters; integer paise totals; mixed eligibility rejection; fee grouping; category completeness and express availability. Browser execution is separately reported in validation notes. Do not describe the deliverable as production-ready or guarantee zero defects. No external gateway is running or configured. All seven advertised categories now contain 26 sample products in total. Empty states are shown only when filters or searches find no matches. File uploads, real login, recovery, financial actions, full permissions, customer support, notifications, refunds and express delivery remain prototypes or integration work.
