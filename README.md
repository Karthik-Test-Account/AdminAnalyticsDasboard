# Admin Dashboard - MERN Application

A full-stack Admin Dashboard application built with **MongoDB**, **Express.js**, **Angular**, and **Node.js**. This application provides user authentication, role-based access control, user management, and real-time analytics with interactive charts.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Prerequisites](#prerequisites)
- [Project Structure](#project-structure)
- [Local Setup Instructions](#local-setup-instructions)
- [Application Pages](#application-pages)
- [API Endpoints](#api-endpoints)
- [Screenshots](#screenshots)
- [Default Credentials](#default-credentials)

---

## 🎯 Overview

This Admin Dashboard application allows administrators to:
- Authenticate securely using JWT tokens
- Manage registered users (view, activate/deactivate, delete)
- View real-time analytics with interactive charts
- Monitor active users and revenue metrics
- Access role-based features (admin vs. regular user)

---

## ✨ Features

- **User Authentication**: JWT-based login and signup with password hashing (bcryptjs)
- **Role-Based Access Control**: Admin-only pages and API endpoints
- **User Management**: View all users, toggle active status, delete users with real-time UI updates
- **Analytics Dashboard**: 
  - Sales & Growth bar chart (6-month historical data)
  - Revenue distribution doughnut chart
  - Active users metric (real-time count from user list)
  - Total revenue metric
  - Real-time polling every 10 seconds
- **Responsive Design**: 
  - Mobile-friendly hamburger navigation
  - Tablet and desktop layouts
  - Responsive charts and tables
  - Horizontal scrolling for tables on mobile
- **Standalone Angular Components**: Modern Angular 21 with standalone APIs
- **Secure Backend**: Protected admin routes with middleware authentication

---

## 🛠️ Technology Stack

### Backend
| Technology | Version |
|------------|---------|
| Node.js | v18.x or higher |
| Express.js | ^4.18.0 |
| MongoDB | 5.0+ (local or cloud) |
| Mongoose | ^7.0.0 |
| bcryptjs | ^2.4.3 |
| jsonwebtoken | ^9.0.0 |
| dotenv | ^16.0.3 |
| nodemon | ^3.0.0+ |

### Frontend
| Technology | Version |
|------------|---------|
| Angular | ^21.0.0 |
| TypeScript | ~5.9.2 |
| Chart.js | ^4.5.1 |
| Tailwind CSS | ^4.1.18 |
| RxJS | ~7.8.0 |
| Angular CLI | ^21.0.4 |

### Tools & Environment
| Tool | Version |
|------|---------|
| npm | 11.1.0 or higher |
| Node | 18.x+ |
| Git | Latest |
| MongoDB | 5.0+ |

---

## 📦 Prerequisites

Before setting up the project, ensure you have the following installed:

1. **Node.js & npm**
   - Download from [nodejs.org](https://nodejs.org)
   - Verify: `node --version` and `npm --version`
   - Recommended: Node 18.x LTS

2. **MongoDB**
   - Local: [mongodb.com/try/download/community](https://www.mongodb.com/try/download/community)
   - Cloud: [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)

3. **Git** (optional)

4. **Code Editor** (VS Code recommended)

---

## 📁 Project Structure

```
AdminDashboard/
├── Backend/
│   ├── models/
│   │   ├── User.js                # User schema
│   │   └── Sale.js                # Sales schema
│   ├── routes/
│   │   ├── auth.js                # Auth endpoints
│   │   └── analytics.js           # Analytics endpoints
│   ├── middleware/
│   │   └── authMiddleware.js      # JWT & admin check
│   ├── server.js                  # Express server
│   ├── seed.js                    # Database seeding
│   ├── package.json               # Backend deps
│   └── .env                       # Environment vars
│
├── Frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/        # Navbar component
│   │   │   ├── pages/             # Login, Signup, Admin, Home
│   │   │   ├── services/          # Auth, API, Guard
│   │   │   ├── app.routes.ts      # Routes
│   │   │   └── app.ts             # Root component
│   │   ├── styles.css             # Global styles
│   │   └── main.ts                # Bootstrap
│   ├── package.json               # Frontend deps
│   ├── angular.json               # Angular config
│   └── tsconfig.json              # TS config
│
└── README.md                      # This file
```

---

## 🚀 Local Setup Instructions

### Step 1: Download Project

Clone or extract the project to your desired location.

### Step 2: Setup Backend

#### 2.1 Install Dependencies

```bash
cd Backend
npm install
```

#### 2.2 Create `.env` File

In `Backend/` folder, create `.env`:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/admin-dashboard
JWT_SECRET=your_secret_key_here
NODE_ENV=development
```

For **MongoDB Atlas**, use:
```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/admin-dashboard?retryWrites=true&w=majority
```

#### 2.3 Start MongoDB

```bash
# Local: Open another terminal and run
mongod

# Cloud: Ensure Atlas cluster is active
```

#### 2.4 Seed Database

```bash
node seed.js
```

Creates:
- Admin user: `admin` / `admin123`
- 4 sample users
- Sample sales data

### Step 3: Start Backend

```bash
npm run dev
```

Expected: `Server running on http://localhost:5000`

**Keep this terminal open!**

### Step 4: Setup & Start Frontend

Open **new terminal**:

```bash
cd Frontend
npm install
npm start
```

Expected: `Angular is running on http://localhost:4200/`

### Step 5: Open Application

Navigate to: **http://localhost:4200**

---

## 📄 Application Pages

### 1. 🔐 Login Page (`/login`)
- Public access
- Username & password input
- Error handling
- Auto-redirect based on role

### 2. 📝 Signup Page (`/signup`)
- Public access
- Username, password, role selection
- Auto-login after signup
- Role choices: USER or ADMIN

### 3. 🏠 User Home Page (`/home`)
- For non-admin users only
- Welcome message
- Logout functionality

### 4. 📊 Admin Analytics Dashboard (`/admin/dashboard`)
- Admin only
- **Metrics**: Active Users, Total Revenue
- **Charts**: 
  - Sales & Growth (bar chart, 6 months)
  - Revenue Distribution (doughnut chart, by category)
- Real-time polling (10s)
- Fully responsive

### 5. 👥 User Management (`/admin/users`)
- Admin only
- User table with: Username, Role, Status, Dates
- Actions: Deactivate/Activate, Delete
- Real-time UI updates
- Responsive table with mobile scrolling

### 6. 🧭 Navigation Bar
- **Desktop**: All links visible
- **Mobile**: Hamburger menu
- User info display
- Logout button

---

## 🔌 API Endpoints

### Auth Routes

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | No | Signup |
| POST | `/api/auth/login` | No | Login |
| GET | `/api/auth/users` | Admin | Get all users |
| PUT | `/api/auth/users/:id` | Admin | Update user |
| DELETE | `/api/auth/users/:id` | Admin | Delete user |

### Analytics

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/api/analytics/data` | Admin | Get analytics |

---

## 📸 Screenshots

Include these when submitting:

## 📸 Screenshots

## 📸 Screenshots

<p align="center">
  <img src="screenshots/Screenshot (17).png" width="45%" />
</p>



**How to capture**:
- Desktop: Full page screenshot
- Mobile: Use DevTools device emulation (F12 → Ctrl+Shift+M)
- Save as PNG in `/screenshots` folder

---

## 🔐 Default Credentials

| Username | Password | Role |
|----------|----------|------|
| admin | admin123 | ADMIN |
| firstUser | password123 | USER |
| secondUser | password123 | USER |
| thirdUser | password123 | USER |
| fifthUser | password123 | USER |

---

## 🔧 Troubleshooting

### MongoDB Connection Error
```bash
# Ensure MongoDB is running
mongod

# Check .env MONGO_URI
```

### Port Already in Use
```bash
# Change PORT in Backend/.env
PORT=5001
```

### CORS Error
- Backend CORS is configured
- Ensure both servers are running

### Token Invalid
- Check JWT_SECRET in .env
- Ensure token is in Authorization header

### Blank Page
- Clear browser cache (Ctrl+Shift+Delete)
- Check F12 console for errors
- Ensure backend running on 5000

---

## 📝 Assignment Submission

✅ Complete MERN application
✅ Comprehensive README
✅ Technology versions documented
✅ Step-by-step setup guide
✅ All pages described
✅ API endpoints documented
✅ Screenshots included
✅ Default credentials listed
✅ Troubleshooting guide

---

## 🎓 Technologies Learned

- ✅ MERN Stack
- ✅ JWT Authentication
- ✅ Role-Based Access Control
- ✅ RESTful APIs
- ✅ Chart.js Visualization
- ✅ Angular Standalone Components
- ✅ Responsive Design
- ✅ MongoDB & Mongoose
- ✅ Security Best Practices

---

**Date**: December 24, 2025
**Version**: 1.0
**Status**: Complete ✅

For questions, check console logs or refer to Troubleshooting section.

**Happy Learning! 🎓**
