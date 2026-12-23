# Day 14 — React Router & FakeStore Product Explorer

A React + Vite e-commerce product browsing application built with React Router (`react-router` v7), Context API, Axios, and Tailwind CSS. Fetches products from the FakeStore API and supports navigating to individual product detail pages.

## Features

- **Routing (`AppRoutes.jsx`, `main.jsx`)**:
  - Uses `BrowserRouter`, `Routes`, and `Route` from `react-router` (`^7.18.1`).
  - Configured routes: `/` (`Home`), `/products` (`Products`), `/about` (`About`), and `/detail/:id` (`ProductDetail`).
- **Context Store (`Mystore.jsx`)**:
  - Provides `productsData` and `setProductsData` via React Context (`MystoreProvider`).
- **API Fetching & Product Cards (`Home.jsx`, `ProductsCard.jsx`)**:
  - Fetches the product catalog from `https://fakestoreapi.com/products` using `axios` on mount.
  - Renders product cards with image, category, title, description, price, and rating, and navigates to `/detail/:id` on clicking a card image via `useNavigate`.
- **Dynamic Product Details (`ProductDetail.jsx`)**:
  - Reads the `:id` route parameter with `useParams` and fetches `https://fakestoreapi.com/products/${id}` to display full product details.
- **Navigation (`Navbar.jsx`)**:
  - Uses `NavLink` for top-level navigation.

## Tech Stack

- **React** (`^19.1.1`)
- **React Router** (`^7.18.1`)
- **Axios** (`^1.18.1`)
- **Tailwind CSS** (`^4.3.3` via `@tailwindcss/vite`)
- **Vite** (`^7.1.7`)

## Project Structure

```text
day-14,react-router/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── index.css
    ├── components/
    │   ├── Cart.jsx
    │   ├── Navbar.jsx
    │   └── ProductsCard.jsx
    ├── context/
    │   └── Mystore.jsx
    ├── pages/
    │   ├── About.jsx
    │   ├── Home.jsx
    │   ├── ProductDetail.jsx
    │   └── Products.jsx
    └── routes/
        └── AppRoutes.jsx
```

## Getting Started

```bash
npm install
npm run dev
```

### Other Scripts

- `npm run build` — Build for production
- `npm run preview` — Preview the production build
- `npm run lint` — Run ESLint
