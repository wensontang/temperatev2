Temperate — prototype storefront

This repository contains a minimal client/server prototype for a luxury design shop.

Structure
- /frontend: React + Vite app. Uses three.js for preview components in `src/shared/ThreePreview.jsx`.
- /backend: Express API serving product data and a customization endpoint.

Run (development)
1) Start backend: open a terminal in `/backend` and run `npm install` then `npm run dev` (listens on port 4000).
2) Start frontend: open a terminal in `/frontend` and run `npm install` then `npm run dev` (Vite dev server).

Notes
- The frontend proxies API calls to the same host in dev; when deploying you should set the API base url in axios or host the frontend behind the backend.
- Static demo images can be placed in `/frontend/public/images`.

Cart & Orders
- The frontend includes a simple cart stored in `frontend/src/store/CartContext.jsx` (persists to `localStorage`).
- Pages: `/cart` and `/checkout` (see `frontend/src/pages/Cart.jsx` and `frontend/src/pages/Checkout.jsx`).
- The backend exposes `POST /api/orders` to create an order and `GET /api/orders/:id` to fetch it (in-memory store at `backend/src/routes/orders.js`).

Troubleshooting
- If `vite` fails with "Cannot find module '@vitejs/plugin-react'", run `npm install` in the `/frontend` directory or run `npm install --save-dev @vitejs/plugin-react` and retry `npm run dev`.
