# Day 8 (Copy) — User Management App with LocalStorage (React Hook Form)

A React + Vite user management application built with `react-hook-form`, Tailwind CSS, and `localStorage` persistence. It lets you create, view, update, and delete user profile cards with live form validation.

## Features

- **LocalStorage Persistence (`App.jsx`, `Form.jsx`)**:
  - Initializes the `users` list from `localStorage.getItem('users')` on startup.
  - Saves user entries to `localStorage` on form submission.
- **Create & Update Users (`Form.jsx`)**:
  - Uses `react-hook-form` (`mode: "onChange"`) for real-time validation.
  - Validates `name` (required), `email` (required & email pattern), `mobile` (required, 10 digits), and `image` (required URL).
  - Pre-fills the form when editing an existing user (`editingIndex`).
- **View Toggle (`Navbar.jsx`)**:
  - Toggles between the user creation/update form and the user cards list.
- **User Cards (`Usercard.jsx`)**:
  - Displays each user's avatar image, name, email, and mobile number.
  - Supports **Update** (loads user data back into the form) and **Delete** (removes the user from state).

## Tech Stack

- **React** (`^19.1.1`)
- **Vite** (`^7.1.7`)
- **React Hook Form** (`^7.81.0`)
- **Tailwind CSS** (`^4.3.2` via `@tailwindcss/vite`)

## Project Structure

```text
day-8_useRef_RHF - Copy/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── index.css
    └── components/
        ├── Form.jsx
        ├── Navbar.jsx
        └── Usercard.jsx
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
