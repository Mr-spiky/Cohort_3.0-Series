# Day 10 — Shopping Cart App (`COntextAPI`)

A React + Vite e-commerce product catalog and shopping cart application styled with Tailwind CSS. Built as part of the Day 10 React module (`day-10_ContextAPI`), currently passing cart and view state via props (`App.jsx` → `Navbar`, `ProductCard`, `Cart`).

## Features

- **Product Catalog (`App.jsx`, `ProductCard.jsx`)**:
  - Displays a responsive grid of 20 products across categories (`men's clothing`, `women's clothing`, `jewelery`, `electronics`).
  - Shows product image, category badge, title, description, price, star rating, review count, and an **Add to Cart** button.
- **Navigation (`Navbar.jsx`)**:
  - Switches between the **Home** product listing and the **Cart** view using `isCartOpen` state.
- **Shopping Cart & Order Summary (`Cart.jsx`)**:
  - Shows an empty-cart state when no items have been added.
  - Lists added cart items and computes total item count, subtotal, and total price in the **Order Summary** panel.

## Tech Stack

- **React** (`^19.2.0`)
- **Vite** (`^7.3.1`)
- **Tailwind CSS** (`^4.3.2` via `@tailwindcss/vite`)

## Project Structure

```text
COntextAPI/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── index.css
    └── components/
        ├── Cart.jsx
        ├── Navbar.jsx
        └── ProductCard.jsx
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
