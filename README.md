# 🚗 Classy Limousine Buses — Full-Stack MERN Application

A premium, luxury transportation website built with the MERN stack (MongoDB, Express, React, Node.js).

---

## 🏗️ Project Structure

```
classy-limo/
├── backend/                  # Node.js + Express API
│   ├── models/
│   │   └── Query.js          # Mongoose inquiry model
│   ├── routes/
│   │   └── queries.js        # API routes (POST public, GET/PATCH/DELETE admin)
│   ├── middleware/
│   │   └── adminAuth.js      # Admin secret-key middleware
│   ├── server.js             # Express app entry point
│   ├── .env.example          # Environment variable template
│   └── package.json
│
├── frontend/                 # React (Vite) + Tailwind CSS
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx    # Sticky responsive navbar
│   │   │   ├── Footer.jsx    # Full footer with CTA
│   │   │   └── InquiryForm.jsx # Redux-connected contact form
│   │   ├── pages/
│   │   │   ├── Home.jsx      # Hero, Fleet, Why Choose Us, Quote form
│   │   │   ├── About.jsx     # Story, Mission, Chauffeurs
│   │   │   ├── Services.jsx  # Detailed service cards
│   │   │   ├── Contact.jsx   # Full inquiry page with FAQ
│   │   │   └── Admin.jsx     # Protected admin dashboard
│   │   ├── store/
│   │   │   ├── store.js      # Redux store
│   │   │   └── slices/
│   │   │       ├── querySlice.js  # Public form submission
│   │   │       └── adminSlice.js  # Admin data management
│   │   ├── App.jsx           # Router setup
│   │   ├── main.jsx          # Entry point
│   │   └── index.css         # Global luxury styles
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
│
├── package.json              # Root monorepo scripts
└── README.md
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js v18+
- MongoDB (local or MongoDB Atlas URI)
- npm

### 1. Clone and Install

```bash
# From the classy-limo/ directory
npm install          # install root concurrently
npm run install:all  # install backend + frontend dependencies
```

### 2. Configure Backend Environment

```bash
cd backend
cp .env.example .env
```

Edit `.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/classy-limo
ADMIN_SECRET=your-secret-key-here
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

### 3. Run in Development

From the root `classy-limo/` directory:

```bash
npm run dev
```

This starts both:
- **Backend**: `http://localhost:5000`
- **Frontend**: `http://localhost:5173`

Or run them separately:
```bash
npm run dev:backend   # Terminal 1
npm run dev:frontend  # Terminal 2
```

---

## 🌐 Pages

| Route | Description |
|-------|-------------|
| `/` | Home — Hero, Fleet preview, Why Choose Us, Quick Quote |
| `/about` | About — Story, Mission, Chauffeur program |
| `/services` | Services — Detailed cards for all vehicle types |
| `/contact` | Contact — Full inquiry form + FAQ |
| `/admin` | Admin Dashboard — Protected inquiry management |

---

## 🔌 API Endpoints

### Public
| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/queries` | Submit a new customer inquiry |
| `GET` | `/api/health` | Server health check |

### Admin (requires `x-admin-secret` header)
| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/queries` | Fetch all inquiries (with optional `?status=` filter) |
| `PATCH` | `/api/queries/:id/status` | Toggle inquiry status (Pending ↔ Contacted) |
| `DELETE` | `/api/queries/:id` | Delete an inquiry |

---

## 🔐 Admin Access

1. Navigate to `http://localhost:5173/admin`
2. Enter the admin secret (default: `classy-admin-2024` — **change this in production!**)
3. The session persists via `localStorage` until logout

**Admin Features:**
- 📊 Stats dashboard (total, pending, contacted, response rate)
- 📋 Full inquiry data table with sorting
- 📞 Direct clickable `tel:` phone links
- 📧 Direct clickable `mailto:` email links
- 🔄 One-click status toggle (Pending ↔ Contacted)
- 👁️ Detailed modal view per inquiry
- 🗑️ Delete with confirmation dialog
- 🔍 Filter by status

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Primary Black | `#000000` |
| Charcoal | `#1A1A1A` |
| Gold | `#D4AF37` |
| Gold Light | `#E8C84A` |
| Gold Dark | `#B8960C` |
| Heading Font | Playfair Display / Cormorant Garamond |
| Body Font | Jost |

---

## 🧰 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, Tailwind CSS 3 |
| State | Redux Toolkit |
| Routing | React Router v6 |
| Icons | Lucide React |
| Backend | Node.js, Express.js |
| Database | MongoDB + Mongoose |
| Auth | Custom header-based admin key |

---

## 📦 Production Build

```bash
# Build the frontend
npm run build

# The built files will be in frontend/dist/
# Serve them via Express or a CDN/static host
```

To serve the frontend from Express in production, add this to `server.js`:
```js
import path from 'path';
app.use(express.static(path.join(__dirname, '../frontend/dist')));
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/dist/index.html'));
});
```

---

## ⚙️ Environment Variables Reference

```env
PORT=5000                                         # Server port
MONGODB_URI=mongodb://localhost:27017/classy-limo # MongoDB connection string
ADMIN_SECRET=change-me-in-production              # Admin dashboard password
NODE_ENV=development                              # development | production
FRONTEND_URL=http://localhost:5173                # CORS allowed origin
```

---

## 📝 Notes

- The Inquiry Form uses **Redux Toolkit** (`querySlice`) for state management and async POST request handling
- Admin state uses `adminSlice` with `createAsyncThunk` for all admin API calls
- The admin route is **not** a nested route — it renders without Navbar/Footer
- All form validation runs both client-side (HTML5) and server-side (Mongoose)
- Images use Unsplash for demo purposes; replace with actual fleet photography in production
