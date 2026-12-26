# Day 16 — Axios Interceptors & Protected Auth Dashboard

A React + Vite dashboard application (`skymart-project`) combining **Axios custom instances and response interceptors**, **React Router v7** public/protected route guards, **React Hook Form** authentication flows, and **FakeStore API** data fetching.

## Features

- **Axios Instance & Interceptors (`config/axiosInstance.jsx`)**:
  - Creates a preconfigured `axiosInstance` (`baseURL: "https://fakestoreapi.com"`).
  - Attaches a response interceptor to log API responses and catch/log errors centrally.
- **Authentication & Persistence (`context/AuthContext.jsx`, `hooks/useAuth.jsx`)**:
  - Stores `registeredUsers` and `loggedInUser` in `localStorage`.
  - Uses `react-hook-form` for user registration (`RegisterPage.jsx`) and login (`LoginPage.jsx`) validation.
- **Public & Protected Routes (`routes/`)**:
  - `PublicRoutes.jsx` wraps `/` and `/register` (`AuthLayout`) and redirects authenticated users to `/main`.
  - `ProtectedRoutes.jsx` guards `/main`, `/main/products`, and `/main/users` (`MainLayout`), redirecting unauthenticated users to `/`.
- **Dashboard Pages (`components/`, `pages/`)**:
  - `Navbar.jsx` provides sidebar navigation (`Home`, `Products`, `Users`) and a **Log Out** button.
  - `Products.jsx` fetches `/products` and renders `ProdcutsCard.jsx`.
  - `UserPage.jsx` fetches `/users` via `axiosInstance` with a loading indicator and renders `UserCard.jsx`.

## Tech Stack

- **React** (`^19.1.1`)
- **React Router** (`^7.18.1`)
- **React Hook Form** (`^7.82.0`)
- **Axios** (`^1.18.1`)
- **Lucide React** (`^1.26.0`)
- **Tailwind CSS** (`^4.3.3` via `@tailwindcss/vite`)
- **Vite** (`^7.1.7`)

## Project Structure

```text
day-16, axios_interceptors/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── index.css
    ├── components/
    │   ├── Navbar.jsx
    │   ├── ProdcutsCard.jsx
    │   └── UserCard.jsx
    ├── config/
    │   └── axiosInstance.jsx
    ├── context/
    │   └── AuthContext.jsx
    ├── hooks/
    │   └── useAuth.jsx
    ├── layouts/
    │   ├── AuthLayout.jsx
    │   └── MainLayout.jsx
    ├── pages/
    │   ├── Home.jsx
    │   ├── LoginPage.jsx
    │   ├── Products.jsx
    │   ├── RegisterPage.jsx
    │   └── UserPage.jsx
    └── routes/
        ├── AppRoutes.jsx
        ├── ProtectedRoutes.jsx
        └── PublicRoutes.jsx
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
