# Qurbani Connect 🐐🐄🐪🐑

> Connecting Farmers and Buyers for Eid Livestock.

Qurbani Connect is a **cloud-native livestock marketplace platform** that digitizes the livestock purchasing ecosystem. It enables farmers to list livestock online, buyers to browse and purchase animals, and coordinates delivery logistics — all in one platform.

## Features

- **Authentication & Authorization** — Clerk-powered auth with role-based access (Buyer, Farmer, Admin, Transporter)
- **Livestock Marketplace** — Browse, search, filter, and compare livestock listings
- **Farmer Dashboard** — Manage profiles, listings, orders, and sales analytics
- **Buyer Dashboard** — Track orders, wishlist, reviews, and purchases
- **Admin Dashboard** — Platform analytics, user and listing management
- **Transport Module** — Delivery tracking with status updates
- **Shopping Cart & Checkout** — Secure checkout with Stripe/M-Pesa
- **Messaging System** — Direct buyer-seller communication
- **Responsive Design** — Mobile-first UI with dark/light mode
- **SEO Optimized** — Dynamic metadata, Open Graph, sitemap, robots.txt

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 + shadcn/ui |
| Auth | Clerk |
| Database | MongoDB Atlas + Mongoose |
| File Uploads | UploadThing |
| Payments | Stripe + M-Pesa |
| State Management | Zustand |
| Validation | Zod + React Hook Form |
| Animations | Framer Motion |
| Testing | Vitest + React Testing Library |
| CI/CD | GitHub Actions |
| Deployment | Vercel |

## Getting Started

### Prerequisites

- Node.js 20+
- MongoDB Atlas account
- Clerk account
- UploadThing account
- Stripe account (optional)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/qurbani-connect.git
   cd qurbani-connect
   ```

2. **Install dependencies**
   ```bash
   cd frontend
   npm install
   ```

3. **Environment variables**
   ```bash
   cp .env.local.example .env.local
   ```
   Fill in your credentials:
   - `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` and `CLERK_SECRET_KEY` from Clerk dashboard
   - `MONGODB_URI` from MongoDB Atlas
   - `UPLOADTHING_SECRET` and `UPLOADTHING_APP_ID` from UploadThing
   - `STRIPE_SECRET_KEY` from Stripe (optional)

4. **Run development server**
   ```bash
   cd frontend
   npm run dev
   ```

5. **Open in browser**
   ```
   http://localhost:3000
   ```

### Clerk Setup

1. Create a Clerk application
2. Configure social sign-in (Google, GitHub)
3. Set up webhook endpoint: `https://your-domain.com/api/webhooks/clerk`
4. Add redirect URLs:
   - `http://localhost:3000` (dev)
   - `https://your-domain.com` (production)

### MongoDB Setup

1. Create a free cluster on MongoDB Atlas
2. Get your connection string from Atlas
3. Whitelist your IP address
4. Add the connection string to `.env.local`

## Project Structure

```
qurbani-connect/
├── README.md              # Project documentation
├── .plans/                # Implementation plans (gitignored)
└── frontend/              # Next.js application
    ├── app/                    # Next.js App Router pages
    │   ├── (auth)/            # Auth pages (sign-in, sign-up)
    │   ├── api/v1/            # Versioned REST API routes
    │   ├── marketplace/       # Marketplace browsing
    │   ├── cart/              # Shopping cart
    │   ├── checkout/          # Checkout flow
    │   ├── dashboard/         # Role-based dashboards
    │   ├── chat/              # Messaging system
    │   ├── orders/            # Order management
    │   └── wishlist/          # Saved favorites
    ├── components/            # React components
    │   ├── ui/               # shadcn/ui primitives
    │   ├── layout/           # Navbar, footer, providers
    │   ├── landing/          # Homepage sections
    │   ├── marketplace/      # Animal cards, filters, etc.
    │   ├── dashboard/        # Stats cards, charts
    │   ├── forms/            # Form components
    │   └── shared/           # Empty/error/loading states
    ├── features/             # Server actions
    ├── hooks/                # Custom React hooks
    ├── lib/                  # Utilities and constants
    ├── models/               # Mongoose schemas
    ├── services/             # DB, upload, payment configs
    ├── store/               # Zustand stores
    ├── types/               # TypeScript type definitions
    ├── validations/         # Zod schemas
    ├── tests/               # Test files
    └── .github/workflows/   # CI/CD pipelines
```

## API Documentation

All API routes are versioned under `/api/v1/`.

### Animals

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/animals` | List animals (with search, filter, sort, pagination) |
| GET | `/api/v1/animals/:id` | Get animal details |
| POST | `/api/v1/animals` | Create animal listing |
| PUT | `/api/v1/animals/:id` | Update animal listing |
| DELETE | `/api/v1/animals/:id` | Delete animal listing |

### Orders

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/orders` | List user orders |
| POST | `/api/v1/orders` | Create order |
| GET | `/api/v1/orders/:id` | Get order details |
| PUT | `/api/v1/orders/:id` | Update order status |

### Other Endpoints

- `POST/GET /api/v1/cart` — Cart management
- `POST/GET/DELETE /api/v1/wishlist` — Wishlist management
- `GET/POST /api/v1/reviews` — Reviews
- `GET/POST /api/v1/chat` — Conversations
- `GET/POST /api/v1/chat/:id` — Messages
- `GET/POST /api/v1/delivery` — Delivery management
- `GET/POST /api/uploadthing` — File uploads

## Architecture

```mermaid
graph TB
    Client[Browser] --> Next[Next.js App]
    Next --> Pages[Pages & Components]
    Next --> API[API Routes /api/v1/*]
    API --> MongoDB[(MongoDB Atlas)]
    Next --> ServerActions[Server Actions]
    ServerActions --> MongoDB
    Next --> Clerk[Clerk Auth]
    Next --> UT[UploadThing]
    Next --> Stripe[Stripe/M-Pesa]
```

## Database Schema

```mermaid
erDiagram
    User ||--o| FarmerProfile : has
    User ||--o{ AnimalListing : lists
    User ||--o{ Order : places
    User ||--o{ Review : writes
    User ||--o{ Conversation : participates
    User ||--o{ Message : sends
    User ||--o{ Notification : receives
    AnimalListing ||--o{ OrderItem : included-in
    AnimalListing ||--o{ Review : has
    Order ||--|{ OrderItem : contains
    Order ||--o| Payment : has
    Order ||--o| Delivery : has
    Cart ||--|{ CartItem : contains
    Conversation ||--|{ Message : has
```

## Deployment

### Vercel

1. Push to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

### Environment Variables (Production)

- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
- `CLERK_SECRET_KEY`
- `CLERK_WEBHOOK_SECRET`
- `MONGODB_URI`
- `UPLOADTHING_SECRET`
- `UPLOADTHING_APP_ID`
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
- `STRIPE_SECRET_KEY`
- `NEXT_PUBLIC_APP_URL`

## Testing

```bash
# All commands from the frontend/ directory
cd frontend

# Run all tests
npm run test

# Watch mode
npm run test:watch

# Type checking
npm run typecheck

# Linting
npm run lint
```

## License

MIT

---

Built with ❤️ for Eid al-Adha.
