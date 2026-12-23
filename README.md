# Finora — Personal Finance Tracker

A premium, responsive full-stack personal finance tracker built with React, Tailwind CSS, Express, MongoDB, JWT and Recharts.

## Features
- JWT registration, login and protected API routes
- User-specific income and expense transactions
- Create, list and delete transactions
- Search, type/category filters and date sorting
- Dashboard totals, savings rate and recent activity
- Category expense donut chart and monthly income/expense chart
- Monthly category budgets with progress indicators
- CSV export
- Responsive dark fintech interface

## Requirements
- Node.js 18+ and npm
- MongoDB local instance or MongoDB Atlas connection string

## Setup
1. Install dependencies from the project root:
   ```bash
   npm run install:all
   ```
2. Create `server/.env` using `server/.env.example` and set `MONGO_URI` and `JWT_SECRET`.
3. Start both applications from the project root:
   ```bash
   npm run dev
   ```
4. Open http://localhost:5173

Backend API runs at http://localhost:5000/api. The Vite development server proxies `/api` to the backend.

## Environment
See `server/.env.example`. Never commit real secrets.

## API
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/transactions`
- `POST /api/transactions`
- `DELETE /api/transactions/:id`
- `GET /api/budgets`
- `PUT /api/budgets`

All transaction and budget routes require `Authorization: Bearer <token>`.
