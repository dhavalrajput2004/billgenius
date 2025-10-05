# BillGenius - System Architecture

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER BROWSER                             │
│                     http://localhost:3000                        │
└───────────────────────────┬─────────────────────────────────────┘
                            │
                            │ HTTP/HTTPS
                            │
┌───────────────────────────▼─────────────────────────────────────┐
│                      FRONTEND (React)                            │
│                                                                  │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐         │
│  │   Pages      │  │  Components  │  │    Store     │         │
│  │              │  │              │  │              │         │
│  │ - Dashboard  │  │ - Layout     │  │ - Auth       │         │
│  │ - Bills      │  │ - UI Kit     │  │ - Bills      │         │
│  │ - Clients    │  │ - Forms      │  │ - Clients    │         │
│  │ - Items      │  │              │  │ - Items      │         │
│  └──────────────┘  └──────────────┘  └──────────────┘         │
│                                                                  │
│  ┌──────────────────────────────────────────────────┐          │
│  │           API Client (Axios)                      │          │
│  │  - Request interceptors (add JWT token)          │          │
│  │  - Response interceptors (handle errors)         │          │
│  └──────────────────────────────────────────────────┘          │
└───────────────────────────┬─────────────────────────────────────┘
                            │
                            │ REST API (JSON)
                            │ /api/*
                            │
┌───────────────────────────▼─────────────────────────────────────┐
│                    BACKEND (Node.js/Express)                     │
│                     http://localhost:3001                        │
│                                                                  │
│  ┌──────────────────────────────────────────────────┐          │
│  │              Middleware Layer                     │          │
│  │  - CORS                                           │          │
│  │  - Helmet (Security Headers)                      │          │
│  │  - Rate Limiting                                  │          │
│  │  - JSON Parser                                    │          │
│  │  - Authentication (JWT Verification)              │          │
│  └──────────────────────────────────────────────────┘          │
│                                                                  │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐         │
│  │   Routes     │  │  Middleware  │  │   Utils      │         │
│  │              │  │              │  │              │         │
│  │ - /auth      │  │ - auth.js    │  │ - PDF Gen    │         │
│  │ - /bills     │  │              │  │              │         │
│  │ - /clients   │  │              │  │              │         │
│  │ - /items     │  │              │  │              │         │
│  └──────────────┘  └──────────────┘  └──────────────┘         │
│                                                                  │
│  ┌──────────────────────────────────────────────────┐          │
│  │            Prisma ORM Client                      │          │
│  │  - Type-safe database queries                     │          │
│  │  - Automatic migrations                           │          │
│  │  - Connection pooling                             │          │
│  └──────────────────────────────────────────────────┘          │
└───────────────────────────┬─────────────────────────────────────┘
                            │
                            │ SQL Queries
                            │
┌───────────────────────────▼─────────────────────────────────────┐
│                   DATABASE (PostgreSQL)                          │
│                                                                  │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐         │
│  │    User      │  │   Client     │  │    Item      │         │
│  │              │  │              │  │              │         │
│  │ - id         │  │ - id         │  │ - id         │         │
│  │ - name       │  │ - name       │  │ - name       │         │
│  │ - email      │  │ - email      │  │ - price      │         │
│  │ - password   │  │ - phone      │  │ - unit       │         │
│  └──────────────┘  └──────────────┘  └──────────────┘         │
│                                                                  │
│  ┌──────────────┐  ┌──────────────┐                            │
│  │    Bill      │  │  BillItem    │                            │
│  │              │  │              │                            │
│  │ - id         │  │ - id         │                            │
│  │ - billNumber │  │ - billId     │                            │
│  │ - date       │  │ - description│                            │
│  │ - total      │  │ - quantity   │                            │
│  │ - status     │  │ - price      │                            │
│  └──────────────┘  └──────────────┘                            │
└──────────────────────────────────────────────────────────────────┘
```

## 🔄 Data Flow

### 1. User Authentication Flow

```
User → Login Form → Frontend
                      ↓
              POST /api/auth/login
                      ↓
                   Backend
                      ↓
              Verify Credentials
                      ↓
              Generate JWT Token
                      ↓
              Return Token + User
                      ↓
              Store in localStorage
                      ↓
              Redirect to Dashboard
```

### 2. Create Bill Flow

```
User → Fill Bill Form → Frontend
                          ↓
                  Validate Input
                          ↓
                Calculate Totals
                          ↓
              POST /api/bills (with JWT)
                          ↓
                      Backend
                          ↓
              Verify JWT Token
                          ↓
              Validate Data
                          ↓
              Prisma → PostgreSQL
                          ↓
              Create Bill + Items
                          ↓
              Return Created Bill
                          ↓
              Update Frontend State
                          ↓
              Redirect to Bills List
```

### 3. Download PDF Flow

```
User → Click Download → Frontend
                          ↓
              GET /api/bills/:id/pdf
                          ↓
                      Backend
                          ↓
              Fetch Bill Data
                          ↓
              Generate PDF (PDFKit)
                          ↓
              Return PDF Buffer
                          ↓
              Browser Downloads File
```

## 🔐 Security Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                      Security Layers                             │
│                                                                  │
│  Layer 1: Frontend                                               │
│  ├─ Input Validation                                             │
│  ├─ XSS Prevention (React escaping)                              │
│  └─ JWT Token Storage (localStorage)                             │
│                                                                  │
│  Layer 2: Network                                                │
│  ├─ HTTPS (production)                                           │
│  ├─ CORS Configuration                                           │
│  └─ Rate Limiting (100 req/15min)                                │
│                                                                  │
│  Layer 3: Backend                                                │
│  ├─ JWT Verification                                             │
│  ├─ Input Validation (express-validator)                         │
│  ├─ Security Headers (Helmet)                                    │
│  └─ Password Hashing (bcrypt)                                    │
│                                                                  │
│  Layer 4: Database                                               │
│  ├─ SQL Injection Prevention (Prisma)                            │
│  ├─ Foreign Key Constraints                                      │
│  ├─ User Data Isolation                                          │
│  └─ Cascade Deletes                                              │
└──────────────────────────────────────────────────────────────────┘
```

## 📦 Component Architecture

### Frontend Components

```
App
├── Router
    ├── PublicRoute
    │   ├── Login
    │   └── Register
    │
    └── PrivateRoute
        ├── Layout
        │   ├── Header
        │   │   ├── Logo
        │   │   ├── Navigation
        │   │   └── UserMenu
        │   │
        │   └── Main Content
        │       ├── Dashboard
        │       │   ├── StatsCards
        │       │   ├── BillStatus
        │       │   ├── QuickActions
        │       │   └── RecentBills
        │       │
        │       ├── Bills
        │       │   ├── BillFilters
        │       │   └── BillTable
        │       │
        │       ├── CreateBill
        │       │   ├── BillDetails
        │       │   ├── ItemsTable
        │       │   ├── TotalsCard
        │       │   └── NotesSection
        │       │
        │       ├── Clients
        │       │   ├── ClientForm
        │       │   └── ClientCards
        │       │
        │       └── Items
        │           ├── ItemForm
        │           └── ItemCards
        │
        └── UI Components
            ├── Button
            ├── Input
            ├── Card
            ├── Label
            ├── Select
            └── Textarea
```

## 🗄️ Database Schema

```
┌─────────────┐
│    User     │
│─────────────│
│ id (PK)     │───┐
│ name        │   │
│ email       │   │
│ password    │   │
└─────────────┘   │
                  │
    ┌─────────────┼─────────────┬─────────────┐
    │             │             │             │
    ▼             ▼             ▼             ▼
┌─────────────┐ ┌─────────────┐ ┌─────────────┐
│   Client    │ │    Item     │ │    Bill     │
│─────────────│ │─────────────│ │─────────────│
│ id (PK)     │ │ id (PK)     │ │ id (PK)     │
│ userId (FK) │ │ userId (FK) │ │ userId (FK) │
│ name        │ │ name        │ │ clientId(FK)│───┐
│ email       │ │ price       │ │ billNumber  │   │
│ phone       │ │ unit        │ │ date        │   │
│ address     │ │ description │ │ total       │   │
│ gstin       │ └─────────────┘ │ status      │   │
└─────────────┘                 └─────────────┘   │
                                                   │
                                                   ▼
                                            ┌─────────────┐
                                            │  BillItem   │
                                            │─────────────│
                                            │ id (PK)     │
                                            │ billId (FK) │
                                            │ description │
                                            │ quantity    │
                                            │ price       │
                                            └─────────────┘
```

## 🔌 API Architecture

### RESTful Endpoints

```
/api
├── /auth
│   ├── POST   /register      (Create user)
│   ├── POST   /login         (Authenticate)
│   └── GET    /me            (Get current user) 🔒
│
├── /bills
│   ├── GET    /              (List all bills) 🔒
│   ├── GET    /:id           (Get single bill) 🔒
│   ├── POST   /              (Create bill) 🔒
│   ├── PUT    /:id           (Update bill) 🔒
│   ├── DELETE /:id           (Delete bill) 🔒
│   └── GET    /:id/pdf       (Download PDF) 🔒
│
├── /clients
│   ├── GET    /              (List all clients) 🔒
│   ├── GET    /:id           (Get single client) 🔒
│   ├── POST   /              (Create client) 🔒
│   ├── PUT    /:id           (Update client) 🔒
│   └── DELETE /:id           (Delete client) 🔒
│
└── /items
    ├── GET    /              (List all items) 🔒
    ├── GET    /:id           (Get single item) 🔒
    ├── POST   /              (Create item) 🔒
    ├── PUT    /:id           (Update item) 🔒
    └── DELETE /:id           (Delete item) 🔒

🔒 = Requires JWT Authentication
```

## 🚀 Deployment Architecture

### Development

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│   Frontend   │────▶│   Backend    │────▶│  PostgreSQL  │
│ localhost:   │     │ localhost:   │     │ localhost:   │
│    3000      │     │    3001      │     │    5432      │
└──────────────┘     └──────────────┘     └──────────────┘
```

### Production (Recommended)

```
┌──────────────┐
│   Cloudflare │
│     CDN      │
└──────┬───────┘
       │
┌──────▼───────┐     ┌──────────────┐     ┌──────────────┐
│   Vercel/    │────▶│   Railway/   │────▶│  PostgreSQL  │
│   Netlify    │     │   Render     │     │   (Managed)  │
│  (Frontend)  │     │  (Backend)   │     │              │
└──────────────┘     └──────────────┘     └──────────────┘
```

## 📊 State Management

### Zustand Stores

```
useAuthStore
├── user (object)
├── token (string)
├── isAuthenticated (boolean)
├── login() (function)
├── register() (function)
├── logout() (function)
└── fetchUser() (function)

useBillStore
├── bills (array)
├── currentBill (object)
├── loading (boolean)
├── fetchBills() (function)
├── fetchBill(id) (function)
├── createBill(data) (function)
├── updateBill(id, data) (function)
├── deleteBill(id) (function)
└── downloadPDF(id) (function)

useClientStore
├── clients (array)
├── loading (boolean)
├── fetchClients() (function)
├── createClient(data) (function)
├── updateClient(id, data) (function)
└── deleteClient(id) (function)

useItemStore
├── items (array)
├── loading (boolean)
├── fetchItems() (function)
├── createItem(data) (function)
├── updateItem(id, data) (function)
└── deleteItem(id) (function)
```

## 🔧 Technology Stack Details

### Frontend Stack
```
React 18.2.0
├── Vite 5.0.8 (Build tool)
├── React Router 6.20.0 (Routing)
├── Zustand 4.4.7 (State management)
├── Axios 1.6.2 (HTTP client)
├── TailwindCSS 3.3.6 (Styling)
├── Lucide React 0.294.0 (Icons)
└── React Hook Form 7.48.2 (Forms)
```

### Backend Stack
```
Node.js 18+
├── Express 4.18.2 (Web framework)
├── Prisma 5.7.0 (ORM)
├── JWT 9.0.2 (Authentication)
├── bcryptjs 2.4.3 (Password hashing)
├── PDFKit 0.14.0 (PDF generation)
├── Helmet 7.1.0 (Security)
└── express-validator 7.0.1 (Validation)
```

## 📈 Performance Optimizations

1. **Frontend**
   - Code splitting with React Router
   - Lazy loading of components
   - Optimized re-renders with Zustand
   - Memoization where needed

2. **Backend**
   - Connection pooling (Prisma)
   - Indexed database queries
   - Efficient SQL queries
   - Rate limiting

3. **Database**
   - Proper indexes on foreign keys
   - Optimized query patterns
   - Connection pooling

## 🔍 Monitoring & Logging

### Development
- Console logs for debugging
- React DevTools
- Prisma Studio for database

### Production (Recommended)
- Error tracking (Sentry)
- Performance monitoring (New Relic)
- Log aggregation (Papertrail)
- Uptime monitoring (UptimeRobot)

---

This architecture is designed to be:
- ✅ Scalable
- ✅ Maintainable
- ✅ Secure
- ✅ Performant
- ✅ Developer-friendly
