# 🍱 GharKaKhana - Hyperlocal Home-Cooked Food & Cook Marketplace

GharKaKhana is a premium full-stack food marketplace platform that bridges the gap between local customers and talented home cooks. It offers a seamless landing page experience, custom signup flows for both customers and cooks, and a secure admin dashboard to monitor registrations and plan distributions.

---

## 🚀 Key Features

### 🌐 Public Website & Landing Page
- **Hyperlocal Cooking Section:** Showcases local home cooks and highlights community-driven culinary services.
- **Interactive Menu & Pricing:** Beautifully structured weekly and monthly pricing subscription cards.
- **Dual Signup Forms:** Streamlined onboarding interfaces specifically tailored for both Customers and Home Cooks.
- **WhatsApp Integration:** Built-in floating WhatsApp contact component for quick customer support and direct messaging.
- **Trust Elements:** Dedicated section highlighting food safety, hygiene standards, and kitchen verification.

### 🔒 Secure Admin Dashboard
- **PIN-Protected Access:** Secure entry gate for admins to view platform statistics and registration databases.
- **Live Platform Stats:** High-level metrics displaying total customers, active home cooks, and specific plan subscriptions (e.g., Veg Basic vs. Veg Premium).
- **Interactive Databases:** Comprehensive, filterable, and responsive tables to manage registered customer profiles and cook credentials.

---

## 🛠️ Tech Stack

### Frontend (`/client`)
- **React (Vite):** Blazing fast, modern React single-page application setup.
- **React Router DOM:** Fast client-side routing for navigating between the main website and the admin dashboard.
- **Vanilla CSS:** Custom-tailored premium styling with glassmorphism, responsive grids, and smooth transitions.
- **Lucide React:** Modern, lightweight iconography.
- **Axios:** Efficient HTTP client for querying backend endpoints.
- **React Hot Toast:** Interactive toast notifications for user actions.

### Backend (`/server`)
- **Node.js & Express:** Lightweight, scalable server backend.
- **Mongoose & MongoDB:** Direct database connection using standard schema modeling for `Cooks` and `Customers`.
- **CORS & Dotenv:** Standard security configurations and environment variable management.

---

## 📁 Repository Structure

```text
GharKaKhana/
├── client/                 # React Frontend (Vite)
│   ├── src/
│   │   ├── components/     # Reusable UI components (Hero, Navbar, Pricing, etc.)
│   │   ├── pages/          # Page layouts (Home, Dashboard)
│   │   ├── App.jsx         # Main App entry with routing
│   │   └── main.jsx
│   ├── package.json
│   └── tsconfig.json
├── server/                 # Express Backend
│   ├── models/             # Mongoose Schemas (Cook, Customer)
│   ├── routes/             # API Router endpoints (cooks.js, customers.js)
│   ├── index.js            # Express Entrypoint
│   └── package.json
├── .gitignore              # Project-wide Git ignore configurations
└── README.md               # Documentation
```

---

## ⚙️ Installation & Setup

### Prerequisites
- [Node.js](https://nodejs.org/) (v16+ recommended)
- [MongoDB](https://www.mongodb.com/) (Local instance or Atlas connection string)

### 1. Backend Setup
1. Navigate to the server folder:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `server` root directory:
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/gharkhana
   ```
4. Start the backend server (runs on `http://localhost:5000`):
   ```bash
   npm run dev
   ```

### 2. Frontend Setup
1. Navigate to the client folder:
   ```bash
   cd ../client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server (runs on `http://localhost:5173`):
   ```bash
   npm run dev
   ```

---

## 🔗 Backend API Reference

| Endpoint | Method | Description | Payload Schema |
| :--- | :--- | :--- | :--- |
| `/` | `GET` | API Health Check | None |
| `/api/customers` | `GET` | Get all registered customers | None |
| `/api/customers` | `POST` | Register a new customer | `{ name, location, foodPreference, phone, plan }` |
| `/api/cooks` | `GET` | Get all registered cooks | None |
| `/api/cooks` | `POST` | Register a new cook | `{ name, cookingType, experience, availability, phone }` |

---

## 🧑‍💻 Dashboard Access
- The Admin Dashboard is located at `/dashboard`.
- Use the default security PIN: **`1234`** to unlock the admin views.
