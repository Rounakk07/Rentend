# RentEase – Furniture & Appliance Rental Platform

> **Rent Smart. Live Better.**

RentEase is a full-stack web application that enables students, working professionals, and families to rent furniture and home appliances on flexible monthly subscriptions instead of purchasing them upfront.

---

## Problem Statement

Relocating for education or work often requires significant upfront spending on beds, sofas, study desks, refrigerators, washing machines, and air conditioners—followed by logistical hassle and financial loss when reselling them during the next move. RentEase solves this by turning essential home furnishings and appliances into flexible monthly rentals with transparent security deposits, free delivery/installation, and built-in maintenance support.

## Project Objectives

- Provide an intuitive storefront to browse, search, filter, and sort furniture and home appliances.
- Offer dynamic tenure-based monthly pricing (`1`, `3`, `6`, and `12` months) with separate refundable security deposit calculations.
- Enable end-to-end customer workflows: cart management, checkout, active rental tracking, tenure extension requests, return scheduling, and maintenance ticketing.
- Provide a role-protected Admin Console for managing products, categories, orders, active rentals, extension/return approvals, maintenance tickets, customers, and revenue metrics.

---

## Implemented Key Features

- **Customer Storefront & Catalog**:
  - Responsive homepage with hero section, category cards, featured products, how-it-works flow, sample testimonials, and FAQ accordion.
  - Catalog page with keyword search, type tabs (`Furniture` / `Appliances`), category filtering across 11 categories, monthly rent range filters, availability filter, and sorting.
  - Product details page with image gallery, specifications, related products, and interactive `1 / 3 / 6 / 12` month duration pricing selector.
- **Cart & Checkout**:
  - Persistent shopping cart with duration/quantity updates and itemized monthly rent vs. refundable security deposit breakdown.
  - Checkout flow with delivery address, preferred delivery date/slot, and demo payment options (`Pay on Delivery`, `Card Test`, `UPI Test`).
- **Customer Dashboard**:
  - Active rentals overview with remaining days, monthly rent, and status badges.
  - Tenure extension requests, return/pickup scheduling, maintenance support ticket submission, order history, and profile/address management.
- **Role-Protected Admin Console**:
  - Overview metrics (Monthly Recurring Revenue, active rentals, total orders, security deposits held, category utilization).
  - Full CRUD for products and categories, order status management, extension approval/rejection, return & deposit refund processing, maintenance ticket updates, and customer directory.
- **Authentication & Security**:
  - JWT-based authentication, `bcryptjs` password hashing, and role-based access control (`customer` and `admin`).

---

## Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 18, Vite 5, Tailwind CSS 3, React Router DOM v6, Axios, Lucide React, Canvas Confetti |
| **Backend** | Node.js, Express.js, REST APIs, JSON Web Tokens (`jsonwebtoken`), `bcryptjs`, `cors`, `morgan`, `dotenv` |
| **Database** | MongoDB, Mongoose ODM (with `mongodb-memory-server` fallback for local zero-config development) |

---

## Project Architecture

RentEase follows a decoupled client-server architecture:
- **Frontend (`frontend/`)**: Single-Page Application (SPA) built with React + Vite, communicating with the REST API via Axios (`VITE_API_URL`) and handling client-side routing with React Router DOM. Includes `vercel.json` SPA rewrites for nested routes.
- **Backend (`backend/`)**: Express.js REST API server with modular models, controllers, routes, and JWT/RBAC middleware. Connects to MongoDB Atlas or local MongoDB via `MONGO_URI` (and falls back to an in-memory MongoDB server in development if no local MongoDB is running).

---

## Folder Structure

```text
rentease/
├── backend/
│   ├── config/
│   │   ├── db.js                  # MongoDB connection & local dev fallback
│   │   └── jwt.js                 # JWT secret loader
│   ├── controllers/               # Route business logic
│   ├── middleware/                # JWT auth, admin RBAC, error handler
│   ├── models/                    # Mongoose schemas (User, Product, Category, Cart, Order, Rental, MaintenanceRequest)
│   ├── routes/                    # Express API routers
│   ├── utils/                     # Database seeder & sample catalog data
│   ├── .env.example               # Backend environment variable template
│   ├── package.json
│   └── server.js                  # Express server entry point
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/            # Navbar, Footer, ProductCard, EmptyState, SkeletonLoader
│   │   ├── context/               # AuthContext, CartContext, ToastContext
│   │   ├── layouts/               # MainLayout
│   │   ├── pages/                 # Home, Catalog, ProductDetails, CartPage, CheckoutPage, CustomerDashboard, Login, Register, AdminDashboard
│   │   ├── services/api.js        # Axios client with JWT interceptor
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example               # Frontend environment variable template
│   ├── package.json
│   ├── tailwind.config.js
│   ├── vercel.json                # Vercel SPA rewrite rules
│   └── vite.config.js
├── .gitignore
├── package.json                   # Root workspace scripts
├── start.sh                       # Local launcher script
└── README.md
```

---

## Local Installation Instructions

### Prerequisites
- **Node.js** v18+ and **npm** v9+
- **MongoDB** (optional locally — uses `MONGO_URI` if provided, or `mongodb-memory-server` in development)

### 1. Clone the Repository
```bash
git clone https://github.com/Rounakk07/Rentend.git
cd Rentend
```

### 2. Install Dependencies
```bash
npm install
npm install --prefix backend
npm install --prefix frontend
```

### 3. Environment Variable Setup

Copy the example environment files and fill in your values:

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

#### Backend Variables (`backend/.env`)
| Variable | Description | Example |
| :--- | :--- | :--- |
| `PORT` | Backend server port | `5001` |
| `JWT_SECRET` | Secret key for signing JWTs (required in production) | `your_secure_random_secret` |
| `NODE_ENV` | Runtime environment (`development` or `production`) | `development` |
| `FRONTEND_URL` | Allowed CORS origin(s), comma-separated | `http://localhost:5173` |
| `MONGO_URI` | MongoDB connection string | `mongodb://127.0.0.1:27017/rentease` |

#### Frontend Variables (`frontend/.env`)
| Variable | Description | Example |
| :--- | :--- | :--- |
| `VITE_API_URL` | Base URL for backend API (`/api` for local Vite proxy, or full backend URL in production) | `/api` |

---

## Development and Production Commands

| Command | Description |
| :--- | :--- |
| `npm start` | Run both backend (port `5001`) and frontend (port `5173`) concurrently |
| `npm run server` | Start only the Express backend server |
| `npm run client` | Start only the Vite frontend dev server |
| `npm run build` | Build the frontend production bundle into `frontend/dist` |
| `npm run seed` | Seed the database with sample categories, products, users, and rentals |

---

## Vercel Deployment Instructions

### Frontend Deployment (Vercel)
1. Import the `Rounakk07/Rentend` GitHub repository in **Vercel**.
2. Set **Root Directory** to `frontend`.
3. Select **Framework Preset**: `Vite`.
4. Confirm build settings:
   - **Install Command**: `npm install`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Add Environment Variable:
   - `VITE_API_URL` = `https://<your-deployed-backend-domain>/api`
6. Deploy. Client-side nested routes are handled by `frontend/vercel.json`.

### Backend & Database Hosting Note
Because the Express backend (`backend/server.js`) runs as a persistent Node/Express server (`app.listen`) and uses `mongodb-memory-server` as a dev fallback, deploy the backend separately on a persistent Node host such as **Render** or **Railway** paired with **MongoDB Atlas** (`MONGO_URI`), and set `FRONTEND_URL` to your Vercel app URL.

---

## Screenshots

*Add screenshots of the deployed application (Homepage, Catalog, Product Details, Customer Dashboard, and Admin Console) after deployment.*

---

## Future Enhancements

- Live Razorpay payment gateway integration with webhook verification
- Cloudinary image upload widget in the Admin Console
- Email notifications for order confirmation, extension approvals, and maintenance updates
- Automated unit and end-to-end test suite (Vitest / Playwright)

---

## Author

**rounak kumari**
