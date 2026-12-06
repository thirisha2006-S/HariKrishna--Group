# Implementation plan — Hare Krishna Group

## Product decision
One animal-care commerce catalogue covering:
- Poultry and hen care
- Cattle and dairy livestock
- Goat and sheep care
- Pet care
- Veterinary and animal-health supplies
- Farm equipment and accessories

The customer experience is a single responsive Expo application for Android, iOS and web. The existing FastAPI service powers the public catalogue, order requests and protected admin operations.

## Existing foundation
- Expo / React Native storefront in `App.js`
- FastAPI API and SQLite persistence in `backend/main.py`
- Admin dashboard served by the API in `backend/admin.html`
- Render Docker deployment in `render.yaml`
- API tests in `backend/tests/test_api.py`

## Delivery phases

### Phase 1 — Scope and catalogue (current)
- Add the full animal-care category structure.
- Confirm every product name, SKU, pack size, price, image, stock quantity and description with the client.
- Keep all demo catalogue data visibly identified as sample data until approved.

### Phase 2 — Storefront/API integration
- Load the catalogue from the FastAPI service.
- Verify search, category filters, product details and cart using live products.
- Submit order requests using server-side prices and stock checks.
- Test empty catalogue, API offline, unavailable product and insufficient-stock states.

### Phase 3 — Admin operations
- Secure admin access and rotate the generated API key.
- Create/edit products, publish/unpublish listings and maintain stock.
- Review incoming orders and update their fulfilment status.
- Add audit-friendly timestamps and safer admin authentication before public launch.

### Phase 4 — Production readiness
- Configure a specific CORS allowlist and HTTPS.
- Review privacy notice, terms, cancellation/return policy and customer support details.
- Verify applicable Indian licensing and prescription requirements for each veterinary medicine; do not list restricted items without the required approvals.
- Configure backups, monitoring and restore testing for persistent data.
- Integrate a payment provider only after the client confirms payment and refund workflows. Current order requests are not paid orders.

### Phase 5 — Release
- Run backend tests and Android/iOS/web smoke tests.
- Verify mobile layout, desktop layout, accessibility and slow-network behaviour.
- Deploy API on Render and build mobile binaries with EAS when client sign-off is complete.

## Acceptance criteria
- Customers can browse all approved categories and products on mobile and desktop.
- Search and filters operate on the live catalogue.
- Cart totals use catalogue prices; the API independently recalculates order totals.
- Order requests are persisted and stock is checked server-side.
- Admin-only endpoints reject requests without the admin credential.
- No sample ratings, prices, stock claims or product claims are presented as verified business facts.
