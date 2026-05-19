# Qurbani Connect — Academic Report

> A Cloud-Native Livestock Marketplace Platform for Eid al-Adha

---

## Abstract

Qurbani Connect is a cloud-native livestock marketplace platform designed to address the logistical and accessibility challenges faced by Muslims during Eid al-Adha. The platform digitizes the entire livestock purchasing ecosystem — from farmer listing and buyer browsing to secure payments and delivery coordination. This report details the system architecture, technology choices, database design, security model, API design, and deployment strategy of the platform. The system demonstrates production-ready software engineering practices including clean architecture, role-based access control, versioned APIs, and CI/CD integration.

**Keywords**: cloud-native, livestock marketplace, Next.js, microservices architecture, authentication, e-commerce

---

## 1. Introduction

### 1.1 Problem Statement

During Eid al-Adha, Muslims worldwide require healthy livestock for ritual sacrifice. Urban buyers face significant challenges: finding trusted farmers, comparing prices, verifying animal health, and arranging transportation. Simultaneously, livestock farmers lack digital tools to reach urban markets, manage listings, and coordinate deliveries. This creates market inefficiencies, trust barriers, and accessibility issues.

### 1.2 Proposed Solution

Qurbani Connect provides a unified digital platform connecting four user roles: **Buyers**, **Farmers**, **Transporters**, and **Administrators**. The platform enables farmers to list livestock with detailed health and pricing information, buyers to browse and purchase with confidence, transporters to coordinate deliveries, and administrators to oversee platform operations.

### 1.3 Technology Stack

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| Framework | Next.js 16 (App Router) | Full-stack React with SSR, API routes, server actions |
| Language | TypeScript | Type safety, better tooling, self-documenting code |
| Styling | Tailwind CSS v4 + shadcn/ui | Utility-first, rapid UI development, accessible components |
| Authentication | Clerk | Pre-built auth flows, role management, session handling |
| Database | MongoDB Atlas + Mongoose ODM | Schema-flexible, scalable, developer-friendly |
| File Storage | UploadThing | Simplified file uploads with built-in security |
| Payments | Stripe + M-Pesa | Dual payment support (cards + mobile money) |
| State Management | Zustand | Lightweight, minimal boilerplate, persist middleware |
| Animation | Framer Motion | Declarative animations, gesture support |
| Testing | Vitest + React Testing Library | Fast, modern test runner compatible with Vite |
| CI/CD | GitHub Actions + Vercel | Automated quality checks and deployment |

---

## 2. System Architecture

### 2.1 Architecture Overview

Qurbani Connect follows a **monolithic-first** architecture using Next.js App Router. While the application is deployed as a single unit, it maintains **clean separation of concerns** through modular folder organization. This approach was chosen deliberately:

- **Simplified deployment** — single artifact, less operational complexity
- **Unified codebase** — shared TypeScript types between frontend and backend
- **Incremental scalability** — path to microservices when needed via API route isolation
- **Lower latency** — server components and API routes in same process

### 2.2 Architecture Diagram

```mermaid
graph TB
    Client[Browser Client]
    CDN[CDN / Vercel Edge]
    
    subgraph "Next.js Application"
        Pages[Pages & Components]
        API[API Routes /api/v1/*]
        SA[Server Actions]
        Middleware[Clerk Middleware]
    end
    
    subgraph "External Services"
        Clerk[Clerk Auth]
        MongoDB[(MongoDB Atlas)]
        UT[UploadThing]
        Stripe[Stripe Payments]
        MPESA[M-Pesa API]
    end
    
    Client --> CDN
    CDN --> Pages
    Client --> API
    Pages --> SA
    SA --> MongoDB
    API --> MongoDB
    API --> Clerk
    Pages --> Clerk
    Middleware --> Clerk
    API --> Stripe
    API --> MPESA
    Pages --> UT
```

### 2.3 Request Flow

1. **Page Request**: Client requests a page → CDN serves cached static content or passes to Next.js server → Clerk middleware checks authentication → Server component renders HTML → Client hydrates
2. **API Request**: Client calls `/api/v1/*` → Next.js routes to handler → Clerk auth check → Mongoose query → Response
3. **Form Mutation**: Client submits form → Server Action validates with Zod → MongoDB mutation → Revalidation → Response

### 2.4 Folder Structure

```
qurbani-connect/
├── webapp/
│   ├── app/                    # App Router pages & API routes
│   │   ├── (auth)/            # Sign-in / sign-up pages
│   │   ├── api/v1/            # Versioned REST endpoints
│   │   ├── marketplace/       # Browse and filter listings
│   │   ├── cart/checkout/     # Purchase flow
│   │   ├── dashboard/         # Role-based dashboards
│   │   ├── chat/              # Messaging
│   │   └── orders/wishlist/   # Order management
│   ├── components/            # Reusable UI components
│   ├── models/                # Mongoose database schemas
│   ├── services/              # External service integrations
│   ├── features/              # Server actions (business logic)
│   ├── middleware/             # Clerk auth middleware
│   ├── lib/                   # Shared utilities
│   ├── validations/           # Zod schemas
│   ├── store/                 # Zustand state management
│   ├── types/                 # TypeScript definitions
│   └── tests/                 # Test suite
└── README.md                  # Project documentation
```

---

## 3. Database Design

### 3.1 Data Model Overview

MongoDB was chosen for its schema flexibility and native JSON document model, which maps naturally to the livestock marketplace domain. Mongoose ODM enforces schema validation at the application layer.

### 3.2 Entity Relationship Diagram

```mermaid
erDiagram
    User ||--o| FarmerProfile : has
    User ||--o{ AnimalListing : lists
    User ||--o{ Order : places
    User ||--o{ Review : writes
    User ||--o{ Conversation : participates
    User ||--o{ Notification : receives
    AnimalListing ||--o{ OrderItem : included-in
    AnimalListing ||--o{ Review : has
    AnimalListing }|--|| CartItem : added-to
    Order ||--|{ OrderItem : contains
    Order ||--o| Payment : has
    Order ||--o| Delivery : requires
    Cart ||--|{ CartItem : contains
    Conversation ||--|{ Message : contains
```

### 3.3 Key Models

**User** — Central identity model linked to Clerk auth via `clerkId`. Stores role, profile information, and onboarding status. Roles enforce access control across the platform.

```typescript
{
  clerkId: string (unique, indexed),
  email: string,
  firstName: string,
  lastName: string,
  role: "buyer" | "farmer" | "admin" | "transporter",
  onboardingComplete: boolean,
  timestamps: true
}
```

**AnimalListing** — The core product entity. Includes detailed livestock information, pricing, health records, and media attachments. Indexed on `category`, `status`, `price`, and `farmerId` for query performance.

```typescript
{
  farmerId: ObjectId (ref User, indexed),
  name: string,
  category: "goat" | "cow" | "camel" | "sheep",
  breed: string,
  weight: number,
  age: number,
  price: number,
  healthCondition: string,
  vaccinationStatus: string,
  location: string,
  images: string[],
  status: "available" | "sold" | "pending",
  isFeatured: boolean,
  timestamps: true
}
```

**Order** — Tracks the purchase lifecycle from creation through delivery. Embeds line items for atomic reads and uses status enums for workflow state machine.

### 3.4 Indexing Strategy

- Compound indexes on frequently queried fields (e.g., `{ category: 1, status: 1, price: 1 }`)
- Unique indexes on `User.clerkId` and `Review` compound key (`userId + animalId`)
- Single-field indexes on all foreign keys (`farmerId`, `buyerId`, `animalId`)

---

## 4. Security Architecture

### 4.1 Authentication Layer

Clerk handles all authentication concerns:

- **Sign-up / Sign-in** — Email/password and OAuth providers (Google, GitHub)
- **Session Management** — HTTP-only cookies, automatic token rotation
- **Email Verification** — Required before platform access
- **Password Reset** — Secure flow with time-limited tokens
- **Multi-session** — Active session tracking across devices

### 4.2 Authorization Model

Role-Based Access Control (RBAC) is enforced at three layers:

1. **Middleware Layer**: Clerk middleware inspects session claims before route access. Unauthenticated users are redirected to sign-in. Role-specific routes (admin, farmer, transporter) enforce role checks.

2. **API Route Layer**: Each API handler verifies the user's identity and authorization before processing. Ownership checks ensure users can only modify their own resources.

3. **UI Layer**: Client-side role checks conditionally render UI elements (dashboards, navigation links, action buttons).

### 4.3 Security Measures

| Measure | Implementation |
|---------|---------------|
| XSS Protection | React's automatic output encoding, Content Security Policy headers |
| CSRF Protection | SameSite cookie policy, Clerk's built-in CSRF tokens |
| Input Sanitization | Zod validation on all server actions and API routes |
| Rate Limiting | API route-level rate limiting (configurable) |
| Environment Security | All secrets via `process.env`, never committed |
| HTTPS Enforcement | Vercel's automatic TLS termination |
| Data Validation | Mongoose schema validation + Zod runtime checks |
| Session Security | Clerk's HTTP-only, secure, same-site cookies |

---

## 5. API Design

### 5.1 Versioning Strategy

All API routes are versioned under `/api/v1/`. This allows future API evolution without breaking existing clients. Versioning is URL-based for simplicity and discoverability.

### 5.2 API Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|:---:|
| GET | `/api/v1/animals` | List animals (search, filter, sort, paginate) | No |
| GET | `/api/v1/animals/:id` | Get animal details | No |
| POST | `/api/v1/animals` | Create listing | Yes (Farmer) |
| PUT | `/api/v1/animals/:id` | Update listing | Yes (Owner) |
| DELETE | `/api/v1/animals/:id` | Delete listing | Yes (Owner) |
| GET | `/api/v1/orders` | List user orders | Yes |
| POST | `/api/v1/orders` | Create order | Yes (Buyer) |
| GET | `/api/v1/orders/:id` | Get order details | Yes |
| PUT | `/api/v1/orders/:id` | Update order status | Yes (Farmer/Admin) |
| GET | `/api/v1/cart` | Get user cart | Yes |
| POST | `/api/v1/cart` | Add item to cart | Yes |
| DELETE | `/api/v1/cart` | Remove item / clear cart | Yes |
| GET/POST/DELETE | `/api/v1/wishlist` | Wishlist CRUD | Yes |
| GET/POST | `/api/v1/reviews` | Reviews CRUD | Yes |
| GET/POST | `/api/v1/chat` | Conversations | Yes |
| GET/POST | `/api/v1/chat/:id` | Messages | Yes |
| GET/POST | `/api/v1/delivery` | Delivery management | Yes |
| PUT | `/api/v1/delivery/:id` | Update delivery | Yes (Transporter) |
| GET/POST | `/api/uploadthing` | File uploads | Yes |

### 5.3 Query Parameters (GET /api/v1/animals)

| Parameter | Type | Description |
|-----------|------|-------------|
| `search` | string | Full-text search on name, description, breed |
| `category` | enum | `goat`, `cow`, `camel`, `sheep` |
| `minPrice` | number | Minimum price filter |
| `maxPrice` | number | Maximum price filter |
| `breed` | string | Breed text search |
| `location` | string | Location text search |
| `minWeight` | number | Minimum weight |
| `maxWeight` | number | Maximum weight |
| `sort` | enum | `newest`, `price_asc`, `price_desc`, `weight_asc`, `weight_desc` |
| `page` | number | Page number (default: 1) |
| `limit` | number | Items per page (default: 12) |

### 5.4 Response Format

All API responses follow a consistent format:

```json
// Success
{ "animals": [...], "pagination": { "total": 50, "page": 1, "limit": 12, "totalPages": 5 } }

// Error
{ "error": "Animal not found" }
```

---

## 6. UI/UX Design

### 6.1 Design Principles

- **Mobile-first responsive design** using Tailwind's responsive prefixes
- **Dark/light mode** via `next-themes` with system detection
- **Accessible components** built on Radix UI primitives (keyboard navigation, ARIA labels, screen reader support)
- **Smooth transitions** powered by Framer Motion
- **Toast notifications** for user feedback via react-hot-toast
- **Skeleton loaders** for perceived performance during data fetching

### 6.2 Page Architecture

| Page | Route | Description |
|------|-------|-------------|
| Landing | `/` | Hero, featured livestock, how-it-works, testimonials, FAQ, CTA |
| Marketplace | `/marketplace` | Animal grid with search, filters, sorting, pagination |
| Animal Detail | `/marketplace/[id]` | Full details, images, health info, add-to-cart |
| Cart | `/cart` | Line items, quantity controls, order summary |
| Checkout | `/checkout` | Delivery form, payment method selection |
| Orders | `/orders` | Order history with status badges |
| Order Detail | `/orders/[id]` | Order items, payment info |
| Wishlist | `/wishlist` | Saved animals |
| Buyer Dashboard | `/dashboard/buyer` | Stats, recent orders, quick actions |
| Farmer Dashboard | `/dashboard/farmer` | Listings, orders, analytics |
| Admin Dashboard | `/dashboard/admin` | User management, platform analytics |
| Transporter Dashboard | `/dashboard/transporter` | Active deliveries, earnings |
| Chat | `/chat` | Conversation list |
| About | `/about` | Platform mission and values |
| Contact | `/contact` | Contact form and information |

---

## 7. Testing Strategy

### 7.1 Test Architecture

- **Framework**: Vitest (chosen over Jest for speed and ESM compatibility)
- **Environment**: jsdom for component tests
- **Coverage Goals**: Unit tests for utilities, integration tests for API routes, component tests for UI

### 7.2 Current Test Coverage

```typescript
// lib/utils tests
describe("lib/utils", () => {
  describe("cn", () => {
    it("merges class names", ...);
    it("handles conditional classes", ...);
  });
  describe("formatPrice", () => {
    it("formats price in KES", ...);
    it("formats zero", ...);
  });
  describe("formatDate", () => {
    it("formats a date string", ...);
  });
  describe("slugify", () => {
    it("converts text to slug", ...);
    it("removes special characters", ...);
  });
});
```

---

## 8. Deployment & DevOps

### 8.1 Deployment Architecture

```mermaid
graph LR
    GitHub[GitHub Repository] -->|Push| GHA[GitHub Actions]
    GHA -->|Lint, Typecheck, Test, Build| Vercel[Vercel]
    Vercel -->|Serverless Functions| MongoDB[MongoDB Atlas]
    Vercel -->|Edge Network| Client[Browser]
    Clerk[Clerk] -->|Auth| Vercel
    UT[UploadThing] -->|Files| Vercel
```

### 8.2 CI/CD Pipeline

The GitHub Actions workflow (`deploy.yml`) runs on every push to `main`:

1. **Install** — `npm ci` for reproducible builds
2. **Lint** — ESLint with Next.js config
3. **TypeCheck** — `tsc --noEmit` for type safety
4. **Test** — Vitest for unit and component tests
5. **Build** — `next build` for production compilation
6. **Deploy** — Vercel deployment (main branch only)

### 8.3 Environment Variables

All sensitive configuration is managed through environment variables:

```
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY  # Clerk client key
CLERK_SECRET_KEY                    # Clerk server key
MONGODB_URI                         # MongoDB Atlas connection string
UPLOADTHING_SECRET                  # File upload server secret
UPLOADTHING_APP_ID                  # UploadThing app identifier
STRIPE_SECRET_KEY                   # Stripe payment processing
MPESA_CONSUMER_KEY                  # M-Pesa API key
MPESA_CONSUMER_SECRET               # M-Pesa API secret
```

---

## 9. Scalability Considerations

### 9.1 Current Architecture

The monolithic Next.js architecture is sufficient for the projected scale of a bootcamp project. However, the following patterns enable future scalability:

- **API route isolation**: Each endpoint is independently deployable as a serverless function
- **Database indexing**: Proper MongoDB indexes ensure query performance at scale
- **Pagination**: All list endpoints use cursor/page-based pagination
- **Lazy loading**: Images and heavy components are lazy-loaded
- **ISR/SSR**: Static pages use ISR where appropriate, dynamic pages use SSR

### 9.2 Future Optimizations

- Database read replicas for heavy query loads
- Redis caching for frequently accessed listings
- Message queue for asynchronous operations (notifications, emails)
- CDN for image delivery and static assets

---

## 10. Conclusion

Qurbani Connect demonstrates production-ready software engineering practices applied to a real-world problem. The platform successfully addresses the livestock accessibility challenges faced during Eid al-Adha through a modern, cloud-native architecture.

Key achievements:
- **Full-stack implementation** with Next.js 16 App Router
- **Role-based access control** across four user types
- **Versioned REST API** with comprehensive query capabilities
- **Cloud-native deployment** on Vercel with MongoDB Atlas
- **Automated CI/CD** pipeline with quality gates
- **Comprehensive documentation** supporting academic evaluation

The project serves as both a functional marketplace platform and a demonstration of advanced software engineering principles suitable for a Master's-level academic project.

---

## References

1. Next.js Documentation. (2026). App Router. https://nextjs.org/docs
2. Clerk Documentation. (2026). Authentication & User Management. https://clerk.com/docs
3. MongoDB Documentation. (2026). Mongoose ODM. https://mongoosejs.com/docs
4. Tailwind CSS Documentation. (2026). Utility-First CSS Framework. https://tailwindcss.com/docs
5. Vercel Documentation. (2026). Deploying Next.js. https://vercel.com/docs
