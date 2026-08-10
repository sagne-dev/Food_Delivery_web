# Habesha Eats — Full-Stack Food Delivery (MERN)

A complete food delivery platform with a customer site, an admin dashboard, MongoDB Atlas as the database, and **Chapa** as the payment gateway (supports Telebirr, CBE Birr, HelloCash, and cards).

```
food-delivery/
├── backend/    Express API + MongoDB models + Chapa integration
├── admin/      React admin dashboard (manage food, orders, users)
└── frontend/   React customer-facing site
```

## 1. Prerequisites

- Node.js 18+ installed
- A free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) account
- A free [Chapa](https://dashboard.chapa.co/) merchant account (for test API keys)

## 2. Set up MongoDB Atlas (free tier)

1. Create an account at mongodb.com/cloud/atlas and create a new **free M0 cluster**.
2. Under **Database Access**, create a database user with a username/password.
3. Under **Network Access**, add `0.0.0.0/0` (allow access from anywhere) — fine for development.
4. Click **Connect → Drivers**, copy the connection string. It looks like:
   `mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/`
5. Add a database name at the end, e.g. `.../food-delivery`

## 3. Set up Chapa (payment gateway)

1. Sign up at dashboard.chapa.co and verify your account.
2. Go to **Settings → API Keys** and copy your **Test Secret Key** (starts with `CHASECK_TEST-`).
3. Use this while developing. When you're ready to accept real payments, switch to your **Live Secret Key** after Chapa approves your business/KYC — the live key lets customers pay with Telebirr, CBE Birr, HelloCash, and cards through Chapa's single checkout.

## 4. Backend setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env` and fill in:
- `MONGODB_URI` — your Atlas connection string
- `JWT_SECRET` — any long random string
- `CHAPA_SECRET_KEY` — your Chapa secret key
- `FRONTEND_URL` — keep as `http://localhost:5173` for local dev
- `BACKEND_URL` — keep as `http://localhost:4000` for local dev

Create your admin account and sample menu:
```bash
node seed.js
```
This prints your admin email/password — **save it**, then change the password after your first login (there's no "change password" screen yet — you'd update it directly in MongoDB Atlas, or ask me to add one).

Run the backend:
```bash
npm run server
```
It starts on `http://localhost:4000`.

## 5. Admin panel setup

```bash
cd admin
npm install
npm run dev
```
Opens on `http://localhost:5174`. Log in with the admin email/password from the seed step.

## 6. Frontend (customer site) setup

```bash
cd frontend
npm install
npm run dev
```
Opens on `http://localhost:5173`.

## 7. Try it end-to-end

1. Open the frontend, sign up as a customer, add food to your cart.
2. Go to checkout, fill in delivery info, click **Pay with Chapa**.
3. You'll land on Chapa's test checkout — use Chapa's documented test card/test mobile money numbers (see their docs) to simulate a payment.
4. You'll be redirected back to `/verify`, which confirms the payment with the backend.
5. Check the admin panel's **Orders** tab — the order should show as Paid, and you can update its status (Preparing → Out for Delivery → Delivered).

## 8. Notes on what's included

- **Customer site**: browse by category (Traditional Ethiopian, Fasting/Vegetarian, Tibs/Kitfo, Pizza, Burger, Pasta, Drinks, Desserts), cart, Chapa checkout, login/signup, order history.
- **Admin panel**: dashboard with revenue/order stats and a pie chart of order statuses, add/remove menu items with image upload, manage orders and update delivery status, view registered customers.
- **Payments**: Chapa hosted checkout — money settles to your Chapa merchant account, which you can then withdraw to your bank or mobile wallet per Chapa's payout process.

## 9. Deploying later

When you're ready to go live:
- Backend → Render or Railway (set the same env vars, and update `FRONTEND_URL`/`BACKEND_URL` to your real domains)
- Frontend & Admin → Vercel or Netlify
- Switch `CHAPA_SECRET_KEY` to your live key once Chapa approves your account

Just ask if you'd like help with deployment when you get there.
