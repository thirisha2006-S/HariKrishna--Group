# Hare Krishna Group — Animal Care & Farm Supplies

A responsive cross-platform storefront built with Expo and React Native for Android, iOS and web.

## Current app features
- Responsive storefront and navigation
- Product categories: Poultry & Hen Care, Cattle, Goat & Sheep, Pets, Veterinary Supplies, and Farm Equipment
- Product search, category filters and product detail views
- Local shopping cart with quantity controls and subtotal
- Demo order-request form with basic name and mobile validation

## Run the app

Install Node.js, then run:

```bash
npm install
npx expo start
```

Press `a` for Android, `i` for iOS (requires macOS/Xcode), or `w` for web. For a phone preview, install Expo Go and scan the QR code.

## Important before launch

This first commit is a **front-end demo**, not a production commerce system. Catalogue entries, prices, ratings, descriptions and image references are sample content and must be confirmed by the business owner. The checkout currently does not persist orders or collect payment. Before accepting customers, implement a secure backend/database, admin product and order management, real stock/delivery rules, verified business contact details, privacy/terms pages, and a trusted payment provider. Confirm all veterinary products comply with applicable Indian regulations and publish only verified label information. Do not use sample ratings as real customer reviews.

## Brand

The exact brand phrase used in the app is **Hare Krishna Group**.


## Backend API and admin dashboard

A FastAPI + SQLite backend is included in `backend/`.

### Run locally

```bash
cd backend
python -m venv .venv
# Windows: .venv\\Scripts\\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
# Set ADMIN_API_KEY to a long random value before starting.
# Windows PowerShell: $env:ADMIN_API_KEY="your-long-secret"
# macOS/Linux: export ADMIN_API_KEY="your-long-secret"
uvicorn main:app --reload
```

- API health: `http://127.0.0.1:8000/health`
- Interactive API docs: `http://127.0.0.1:8000/docs`
- Admin dashboard: `http://127.0.0.1:8000/admin` (enter the admin API key)
- Public catalogue: `GET /products`
- Customer order request: `POST /orders`

For the Expo app, set `EXPO_PUBLIC_API_URL` to the deployed API base URL (no trailing slash) before starting/building the app. Example for local web/device testing: `EXPO_PUBLIC_API_URL=http://YOUR-LAN-IP:8000`. A physical phone cannot use `127.0.0.1` to reach the development computer.
- Admin product, inventory, order and summary endpoints are protected by `X-Admin-Key`.
- Optional supplier catalogue draft import: from `backend/`, run `python seed_catalogue.py` after the API has created `store.db`. Imported rows stay unpublished with ₹0 price and zero stock until reviewed.

### Deployment

The root `render.yaml` defines a Render Docker web service and persistent disk. Create a Blueprint from this repository in Render. Render generates an `ADMIN_API_KEY`; copy it securely for the admin dashboard. Keep the persistent disk mounted at `/data` so SQLite data survives restarts. Do not commit real secrets.

### Important integration and launch notes

The Expo storefront can load published products from the API and submit customer order requests when `EXPO_PUBLIC_API_URL` is configured. Without that variable, the app remains in sample/demo mode. The database starts empty: create and publish verified products in the admin dashboard before expecting the public API to return products. Orders are order requests, not paid checkouts. Payment gateway, delivery charges/pincode rules, customer notifications, admin user accounts/roles, backups and production security review are not included. Use HTTPS, a strong secret, a restricted CORS allowlist, and a proper managed database before handling real customer data.
