# Hare Krishna Group — Animal Care & Farm Supplies

A responsive cross-platform storefront built with Expo and React Native for Android, iOS and web, with a FastAPI catalogue, inventory and order-request backend.

## Storefront features
- Responsive web/mobile storefront and navigation
- Poultry & Hen Care, Cattle, Goat & Sheep, Pets, Veterinary Supplies and Farm Equipment categories
- Product search, category filters and product details
- Shopping cart and order-request submission
- Admin dashboard for product, stock and order management

## Run the app

Install Node.js, then run:

```bash
npm install
npx expo start
```

Press `a` for Android, `i` for iOS (requires macOS/Xcode), or `w` for web. For a phone preview, install Expo Go and scan the QR code.

## Backend API and admin dashboard

The FastAPI backend supports SQLite for local development and Supabase PostgreSQL for hosted production.

### Run locally with SQLite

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
- Admin dashboard: `http://127.0.0.1:8000/admin`
- Public catalogue: `GET /products`
- Customer order request: `POST /orders`

### Connect Supabase PostgreSQL

1. Create a Supabase project and wait until its database is ready.
2. In Supabase, open **Project Settings → Database → Connection string**.
3. Select the **Session pooler** connection string (or direct connection if your hosting network supports IPv6). Copy the URI and replace its password placeholder locally.
4. In the Render web service environment, set `DATABASE_URL` to that URI. Keep the value private; never commit it or paste it into source code.
5. Keep `ADMIN_API_KEY` set to a long random secret. Restrict `CORS_ORIGINS` to the actual storefront origin before public launch.

The API detects PostgreSQL from `DATABASE_URL`; when it is absent, it uses local SQLite at `DATABASE_PATH`. PostgreSQL connections require SSL. The API creates its tables automatically on startup. The database starts empty: add reviewed products in the admin dashboard before expecting the public catalogue to show items.

### Render free-tier Blueprint

The root `render.yaml` defines a **Free** Docker web service with no Render disk. The database is external (Supabase), so orders and inventory are not stored on Render's temporary filesystem. Render Free web services may sleep after inactivity and can take time to wake. Supabase Free has usage/storage limits and may pause inactive projects; check current plan limits in the Supabase dashboard.

To deploy, create a Blueprint from this repository in Render, review the proposed resources, and set the required `DATABASE_URL` securely in the Render Dashboard before expecting the API to connect. Do not change to a paid plan unless the business owner explicitly approves the cost.

For the Expo app, set `EXPO_PUBLIC_API_URL` to the deployed API base URL (no trailing slash) before starting/building the app. A physical phone cannot use `127.0.0.1` to reach the development computer.

## Important before accepting real orders

Catalogue entries, prices, descriptions and image references currently shown in the app are sample content. The backend database starts empty. Confirm supplier, product specifications, prices, images, stock, delivery rules, business contact details and legal requirements with the owner. Publish only verified products. Do not present sample ratings as real reviews. Orders are requests, not paid checkouts; payment gateway, delivery charges/pincode rules, notifications, customer accounts, backups and a production security review are not included. Veterinary products must comply with applicable Indian regulations and must not be marketed with unverified treatment claims.

## Brand

The exact brand phrase used in the app is **Hare Krishna Group**.
