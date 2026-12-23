# Day 15 — React Router Data Mode & Nested Layout

A React + Vite starter project demonstrating **Data Routing** in React Router v7 using `createBrowserRouter`, `RouterProvider`, and nested layout routes with `<Outlet />`.

## Features

- **Data Router Setup (`routes/AppRoutes.jsx`, `main.jsx`)**:
  - Configures routes with `createBrowserRouter` and renders them via `RouterProvider` in `main.jsx`.
  - Uses a root `/` layout route (`MainLayout`) with nested child routes for `Home`, `About`, and `Services`.
- **Shared Layout (`layout/MainLayout.jsx`, `components/Navbar.jsx`)**:
  - Renders a shared `Navbar` (`NavLink` links to `/`, `/about`, and `/services`) above the active child route via `<Outlet />`.
- **Pages (`pages/`)**:
  - `Home.jsx`, `About.jsx`, and `Services.jsx`.

## Tech Stack

- **React** (`^19.1.1`)
- **React Router** (`^7.18.1`)
- **Tailwind CSS** (`^4.3.3` via `@tailwindcss/vite`)
- **Vite** (`^7.1.7`)

## Project Structure

```text
day-15,data-routing/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── index.css
    ├── components/
    │   └── Navbar.jsx
    ├── layout/
    │   └── MainLayout.jsx
    ├── pages/
    │   ├── About.jsx
    │   ├── Home.jsx
    │   └── Services.jsx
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
