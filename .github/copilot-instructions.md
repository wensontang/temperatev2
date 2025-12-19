# Copilot instructions for Temperate (temperatev2)

## Quick context
Temperate is a small client/server prototype for a luxury design shop. Frontend is a React + Vite app in `/frontend`; backend is an Express API in `/backend` serving product data and a customization save endpoint.

## Primary workflows
- Start backend: cd `backend` → `npm install` → `npm run dev` (listens on port 4000)
- Start frontend: cd `frontend` → `npm install` → `npm run dev` (Vite dev server; proxied `/api` to backend in `vite.config.js`).
  - Note: If Vite reports "Cannot find module '@vitejs/plugin-react'", run `npm install` in `/frontend` (or `npm install --save-dev @vitejs/plugin-react`) and retry `npm run dev`.

## Key files & patterns
- Backend
  - `backend/src/data/products.js` — canonical product data used by the API.
  - `backend/src/routes/products.js` — exposes `/api/products` and `/api/products/:id`.
  - `backend/src/index.js` — server entrypoint; `/api/customizations` accepts JSON and returns a created stub object.

- Frontend
  - `frontend/src/shared/ThreePreview.jsx` — minimal three.js preview component to render products/customizations. Avoiding glTF for now; geometry is programmatically generated.
    - `frontend/src/shared/ForestBackground.jsx` — procedural, instanced-tree forest scene used as the homepage hero background. Uses instanced meshes for trunk and foliage and subtle camera/animation for parallax and wind sway.
  - `frontend/src/pages/Home.jsx` — homepage with hero + three.js preview and featured product grid.
  - `frontend/src/pages/Product.jsx` — product detail page showing image, info and `ThreePreview`.
  - `frontend/src/pages/Customize.jsx` — shared customization portal that POSTs to `/api/customizations`.
    - `frontend/src/pages/Cart.jsx` and `frontend/src/pages/Checkout.jsx` — cart and checkout pages. The cart is implemented in `frontend/src/store/CartContext.jsx` (persistent to `localStorage`).
    - Orders: backend exposes `POST /api/orders` to create an order and `GET /api/orders/:id` to fetch it (see `backend/src/routes/orders.js`).

## Project-specific conventions
- The demo product images are referenced as `/images/<id>1.jpg` and expected under `frontend/public/images/`.
- `ThreePreview` accepts an `options` object (e.g., `{ metal: 'brass' }`) and renders a simple box mesh; this is the integration point for future glTF/3D assets.
- API behavior is intentionally simple: product data is static; customization saves return an in-memory stub with an `id`.

## Tasks Copilot can do confidently
- Replace the box mesh in `ThreePreview` with a GLTF loader and per-product assets (add `three/examples/jsm/loaders/GLTFLoader`).
- Add persistence for customizations (create a small sqlite file or JSON store in `/backend/src/store`).
- Replace static images with S3/Cloudinary hooks and signed upload flow.
- Improve product pages (thumbnails, gallery, price formats).

## When editing, prefer small incremental commits
- Keep changes isolated to a single concern (API, 3D asset, or UI) and include a short README note for any new external dependency (GLTF loaders, storage SDKs).

## Examples
- To add a GLTF preview, edit `frontend/src/shared/ThreePreview.jsx` and import `GLTFLoader` from `three/examples/jsm/loaders/GLTFLoader`. Use `options` to choose which model to load for each product id.
- To persist saves, create `backend/src/store/jsonStore.js` and use it from `/api/customizations`.

---
If anything in these notes is unclear or you'd like the instructions expanded (examples for GLTF loading, commit message conventions, or a richer customization schema), tell me what you'd like clarified and I'll update this file.
