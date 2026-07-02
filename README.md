# Virgo — The Earthy Purity

A full-stack e-commerce platform for handcrafted scented candles, car diffusers, room diffusers, and decorative home items. Built with Next.js 16 (App Router), MongoDB, and integrated with Razorpay and Twilio WhatsApp.

**Live site:** [virgocandles.in](https://virgocandles.in) *(update once deployed)*

---

## Features

- **Storefront** — product catalog with category filtering, search, sorting, and pagination
- **Cart & Checkout** — persistent cart, pincode-based address auto-fill, saved addresses, coupon codes
- **Payments** — Razorpay integration (UPI, cards, net banking, wallets) plus Cash on Delivery
- **Order Management** — order tracking with status timeline, cancellation, WhatsApp notifications
- **Authentication** — JWT-based auth with HTTP-only cookies, role-based access (user/admin)
- **Admin Dashboard** — product CRUD, order management, coupon management, manual shipment tracking
- **Security** — rate limiting, input validation (Zod), NoSQL injection protection, no client-side secret exposure

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack) |
| Database | MongoDB Atlas + Mongoose |
| Styling | Tailwind CSS v4 |
| Auth | JWT (jsonwebtoken) + bcryptjs |
| Payments | Razorpay |
| Notifications | Twilio (WhatsApp Business API) |
| Validation | Zod |
| Deployment | Vercel |

---

## Getting Started

### Prerequisites
- Node.js 18+
- A MongoDB Atlas cluster
- Razorpay account (test or live keys)
- Twilio account with WhatsApp sandbox/business number

### Installation

\`\`\`bash
git clone https://github.com/<your-username>/virgo.git
cd virgo
npm install
\`\`\`

### Environment Variables

Create a `.env.local` file in the root:

\`\`\`env
# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
APP_SECRET=

# MongoDB
MONGODB_URI=

# JWT
JWT_SECRET=
JWT_EXPIRES_IN=7d

# Razorpay
RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
NEXT_PUBLIC_RAZORPAY_KEY_ID=

# WhatsApp (Twilio)
WHATSAPP_ACCOUNT_SID=
WHATSAPP_AUTH_TOKEN=
WHATSAPP_FROM=whatsapp:+14155238886

# Rate limiting
RATE_LIMIT_MAX=100
\`\`\`

Generate `APP_SECRET` and `JWT_SECRET` with:
\`\`\`bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
\`\`\`

### Run locally

\`\`\`bash
npm run dev
\`\`\`

Visit `http://localhost:3000`.

---

## Project Structure

\`\`\`
src/
├── app/
│   ├── api/              # API routes (auth, products, cart, orders, admin)
│   ├── (pages)/          # Public pages (shop, cart, checkout, account...)
│   └── admin/            # Admin dashboard
├── components/           # Shared React components
├── context/              # Auth + Cart context providers
├── lib/                  # DB connection, JWT, rate limiter, pincode lookup
└── models/                # Mongoose schemas (User, Product, Order, Cart, Coupon)
\`\`\`

---

## Security Notes

- All JWTs are stored in `httpOnly` cookies — never exposed to client JS
- Razorpay secret key never leaves the server; only the public key ID is exposed via `NEXT_PUBLIC_`
- Admin routes are protected server-side via `requireAdmin()` regardless of UI state
- Mongoose update queries use field whitelisting to prevent injection via unexpected payload keys

---

## License

See [LICENSE](./LICENSE).

## Author

Built by **Jatin Srivastava**.