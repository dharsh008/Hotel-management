# Hotel Management System (Frontend)

A responsive ReactJS + Redux Toolkit Single Page Application (SPA) for managing hotel records with full CRUD operations.

## Implemented Features

- **Hotel Listing Dashboard (`/`)**:
  - Card-based hotel listing (clickable cards navigating to detail view, with isolated **Edit** and **Delete** buttons).
  - Real-time case-insensitive **Search by Title**.
  - **Price Range Filter** with Minimum price, Maximum price, **Apply**, and **Reset / Clear All** controls.
  - Reusable **Pagination** with Previous/Next buttons, active page highlighting, automatic reset to page 1 on search/filter changes, and empty-state handling.
  - Accessible **Delete Confirmation Dialog** and **Success Toast** notification.
- **Reusable Add / Edit Hotel Form (`/hotels/new`, `/hotels/:id/edit`)**:
  - Single reusable `HotelForm` component for both adding and editing hotel records.
  - Field-level validation for **Title** (required, trimmed, 3–120 chars), **Description** (required, 20–1000 chars with live counter), **Latitude** (-90 to 90), **Longitude** (-180 to 180), **Price** (> 0), and **Image Upload** (JPG/PNG/WEBP/GIF, max 2 MB, preview + placeholder + replace/remove).
- **Hotel Detail Page (`/hotels/:id`)**:
  - Displays full hotel image, title, description, price, latitude, longitude, and optional location.
  - Interactive **Leaflet + OpenStreetMap** map centered on the hotel's coordinates with marker popup and zoom controls, plus graceful fallback for invalid/missing coordinates.
  - Optional browser **Geolocation API** (`My Location`) button that never blocks the hotel map.
- **State Management & Persistence**:
  - Redux Toolkit store (`addHotel`, `updateHotel`, `deleteHotel`, `setHotels`, `loadHotelsFromStorage`) with centralized selectors and `LocalStorage` persistence (`hotel-management-v1`).
  - Seeded with 10 realistic dummy hotel records on first visit; edits, additions, and deletions persist across page refreshes.
- **SEO & Accessibility**:
  - Dynamic page titles and meta descriptions via `react-helmet-async`.
  - Semantic landmarks, accessible labels, keyboard-navigable cards, visible focus rings, and image `alt` attributes.

## Tech Stack

- React 18, Vite 6
- Redux Toolkit & React Redux
- React Router DOM v6
- React Helmet Async
- Lucide React
- Leaflet & React Leaflet (OpenStreetMap)
- Modular CSS (`global.css`, `components.css`, `responsive.css`)

## Getting Started

Requires **Node.js 18+** and **npm**.

```bash
npm install
npm run dev
```

Open the local development URL printed by Vite (typically `http://localhost:5173`).

### Production Build

```bash
npm run build
npm run preview
```

## Notes

- This project implements the frontend requirements with Redux Toolkit and `LocalStorage` persistence (no backend server or database required).
- Uploaded images are stored as browser data URLs (up to 2 MB per image to respect browser `LocalStorage` limits).
- External sample images and OpenStreetMap tiles require an active internet connection; a built-in SVG fallback image renders automatically if an image fails to load.
