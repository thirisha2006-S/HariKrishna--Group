# PALAMANER HARIKRISHNA GROUP

A cross-platform shopping storefront for the company's six business categories, built with Expo / React Native and a FastAPI catalogue and order-request backend.

## Customer storefront

- Android, iOS and web through Expo / React Native
- Premium dark brand theme: obsidian, violet, turquoise and champagne
- Six departments: Poultry Medicine, Poultry Feeds, Cattle Medicine, Cattle Feeds, Cement and Eggs
- Live product catalogue from the backend
- Product search and category browsing
- Product details and stock visibility
- Shopping cart and quantity controls
- Customer delivery details and order-request submission
- Responsive layout for phones and web browsers

The app intentionally does not invent live products, prices, stock, ratings or company contact details. Products appear only after an administrator publishes verified catalogue records.

## Run the app

```bash
npm install
npx expo start
```

Press `a` for Android, `i` for iOS (requires macOS/Xcode), or `w` for web. For a phone preview, install Expo Go and scan the QR code.

The deployed API base URL is configured by default as:
`https://hare-krishna-group-api-c39y.onrender.com`

To override it for another environment, set `EXPO_PUBLIC_API_URL` before building.

## Backend API and admin dashboard

The FastAPI backend supports SQLite for local development and Supabase PostgreSQL for hosted production.

### Run locally

```bash
cd backend
python -m venv .venv
# Windows: .venv\\Scripts\\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
export ADMIN_API_KEY="your-long-random-secret"
uvicorn main:app --reload
```

- API health: `http://127.0.0.1:8000/health`
- API docs: `http://127.0.0.1:8000/docs`
- Admin dashboard: `http://127.0.0.1:8000/admin`
- Public catalogue: `GET /products`
- Order request: `POST /orders`

### Admin product categories

Use only these approved categories:
1. Poultry Medicine
2. Poultry Feeds
3. Cattle Medicine
4. Cattle Feeds
5. Cement
6. Eggs

Publish only products with client-approved names, images, prices, pack sizes, specifications and available stock. The admin API requires `ADMIN_API_KEY`.

### Production configuration

Set `DATABASE_URL` to the Supabase PostgreSQL connection string in Render and keep `ADMIN_API_KEY` secret. Configure `CORS_ORIGINS` to the storefront domain before production launch. Never commit credentials.

## Current operational limitations

- Checkout currently submits an order request; it is not a paid online checkout.
- UPI/payment gateway integration, customer accounts, OTP, push notifications, delivery-person assignment and automated PIN-code serviceability are not implemented.
- The company must provide and approve real product data, prices, product photographs, contact details, stock and delivery rules.
- Veterinary products must be reviewed for applicable Indian regulatory requirements and must not carry unverified treatment claims.
- Test the full Android/iOS builds and backend integration before accepting customer orders.

## Deployment

The Render static storefront builds with:

```bash
npm install && npx expo export --platform web
```

The published web output is `dist`. The API uses the Docker configuration in `backend/Dockerfile`.
