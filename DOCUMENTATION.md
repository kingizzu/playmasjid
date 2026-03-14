# PlayMasjid / E-MMKB Full Documentation

This document describes the current system in this repo for all audiences: end users, developers, and operations. It covers the modern Next.js app and the legacy PHP app.

## 1. System Overview

PlayMasjid (also referred to as E-MMKB in legacy files) is a mosque community platform for Masjid Jamek Muhammadi, Kota Bharu. The repo contains two separate implementations.

1. Modern web app (Next.js, React) located in `src/` and `public/`.
2. Legacy PHP web app located in `legacy-php/`.

The modern app is the primary UI and includes a small Next.js API route for prayer times. It uses client-side state and localStorage for authentication and profile data. A Prisma schema exists for a future PostgreSQL backend but is not wired into the Next.js app yet.

The legacy PHP app includes MySQL database integration, server-side rendering, and a DB setup script. It is kept for reference or for running the older system.

## 2. User Guide (Modern App)

### 2.1 Public Pages

Routes are defined by the Next.js App Router in `src/app`.

1. `/` Home
   - Hero section, prayer times (via `/api/prayer-times`), next prayer countdown, mosque info, location map, qibla teaser, and social links.
2. `/about`
   - Mosque history and mission summary.
3. `/contact`
   - Contact form (front-end only, no backend submission yet).
4. `/login`
   - Mock login page with localStorage-based session.
5. `/signup`
   - Mock signup page, no backend integration.

### 2.2 Authenticated Area

Routes are grouped under `src/app/(authenticated)`. Access is controlled by `AuthenticatedLayout` which checks localStorage and redirects to `/login` if not logged in.

Key modules:

1. `/dashboard`
   - Central navigation hub for all features.
2. `/my-infaq`
   - Infaq planner with categories, frequency selection, and summary calculations.
3. `/my-waqf`
   - Waqf category cards (edit/update actions are UI-only).
4. `/my-kuliah`
   - Kuliah listing with featured item and edit links.
5. `/my-kuliah/new`
   - Add new kuliah form with validation and image preview.
6. `/my-kuliah/edit/[id]`
   - Edit kuliah form with prefilled mock data.
7. `/activity`
   - Activity list with edit/delete (delete is client-only state).
8. `/activity/new`
   - Add activity form with validation and image preview.
9. `/activity/edit/[id]`
   - Edit activity form with prefilled mock data.
10. `/next-prayer`
    - Next prayer countdown, daily schedule, audio adhan, and notification prompt.
11. `/qibla`
    - Qibla direction using device orientation, optional geolocation, and angle calculation.
12. `/quran`
    - Quran reader with search, translations, and per-ayah audio playback.
13. `/tasbih`
    - Tasbih counter with round tracking and phrase rotation.
14. `/zakat`
    - Zakat calculator for gold, silver, shares, and savings.
15. `/dua`
    - Dua collection with category filters and expandable details.
16. `/pengurusan-jenazah`
    - Jenazah services guide with steps, requirements, and contact info.
17. `/profile`
    - Profile view/edit, avatar upload, and localStorage persistence.

### 2.3 Authentication Behavior

Authentication is purely client-side.

1. Login accepts only two hard-coded credential pairs in `src/app/login/page.tsx`:
   - `admin` / `admin123`
   - `rajaizzudin990@gmail.com` / `chelseafc10`
2. On successful login, an auth object is stored in localStorage under `playmasjid_auth`.
3. `AuthProvider` and `AutoLogout` clear `playmasjid_auth` on every app start. This means sessions do not persist across page reloads.
4. Avatar data is stored in localStorage under `playmasjid_avatar`.
5. Remembered username is stored under `remembered_username`.

### 2.4 Theme and UI

1. Bootstrap 5.3 and Font Awesome 6.4 are loaded via CDN in `src/app/layout.tsx`.
2. Theme colors and CSS live in `src/app/globals.css`.
3. A script in `src/app/layout.tsx` sets `data-theme="dark"` if localStorage or system prefers dark mode.
4. The `ThemeToggle` component currently returns `null`, so the UI button is removed but theme logic remains in the page head.

## 3. Developer Guide (Modern App)

### 3.1 Tech Stack

1. Next.js 16 App Router
2. React 19
3. TypeScript
4. Bootstrap 5 + Font Awesome (CDN)
5. Prisma (schema only, not integrated)
6. Playwright for E2E testing

### 3.2 Project Structure (Modern App)

Key directories:

1. `src/app` for routes, layouts, and pages.
2. `src/components` for reusable UI elements.
3. `src/context` for global state (auth, sidebar).
4. `public/` for static assets and PWA artifacts.
5. `prisma/` for schema and migrations (no migrations currently committed).

### 3.3 Important Files

1. `src/app/layout.tsx`
   - Root layout, CDN styles, theme script, PWA manifest, and service worker registration.
2. `src/app/api/prayer-times/route.ts`
   - Server route calling Aladhan prayer times API.
3. `src/context/AuthContext.tsx`
   - Login, logout, avatar handling, localStorage sync.
4. `src/context/SidebarContext.tsx`
   - Sidebar open/close state for authenticated layout.
5. `src/components/layout/Header.tsx`
   - Top navigation with login state controls.
6. `src/components/layout/Sidebar.tsx`
   - Left sidebar navigation for authenticated pages.
7. `public/manifest.json`
   - PWA metadata.
8. `public/sw.js`
   - Push notification handler and notification click routing.

### 3.4 External APIs

1. Prayer times: `http://api.aladhan.com/v1/timings/{timestamp}?latitude=...&longitude=...&method=...`
   - Used by `/api/prayer-times` and surfaced on Home and Next Prayer pages.
2. Quran data: `https://api.alquran.cloud/v1/surah` and related endpoints
   - Used directly in the Quran page.

No API keys are required for these endpoints in the current implementation.

### 3.5 Local Storage Keys

1. `playmasjid_auth` for login state.
2. `playmasjid_avatar` for user avatar.
3. `remembered_username` for login convenience.
4. `theme` for theme preference (if set by a toggle or external script).

### 3.6 Prisma Schema (Future Backend)

Defined in `prisma/schema.prisma`:

1. `User`
2. `PrayerTimes`
3. `Event`
4. `InfaqCategory`
5. `WaqfCategory`
6. `KuliahCategory`
7. `JenazahService`

This schema assumes PostgreSQL and is ready for future API integration.

### 3.7 Testing

Playwright tests are in `tests/` and run with `npm run test:e2e`.

Coverage areas:

1. Login flow and validation.
2. Dashboard navigation.
3. Next prayer page basic content.
4. Qibla page compass UI.
5. Quran audio playback basics.
6. Theme toggle UI (note: this test currently fails because the toggle button was removed).

There is also a default Playwright example test (`tests/example.spec.ts`) that hits an external site. It is unrelated to the app and can be removed if desired.

## 4. Operations and Deployment (Modern App)

### 4.1 Environment Requirements

1. Node.js and npm
2. Optional database connection string for Prisma in `.env`:
   - `DATABASE_URL=postgresql://...`

The current app does not require the database at runtime because Prisma is not used in any route or component.

### 4.2 Scripts

From `package.json`:

1. `npm run dev` starts the Next.js dev server with webpack.
2. `npm run build` builds the production app.
3. `npm run start` starts the production server.
4. `npm run lint` runs ESLint.
5. `npm run test:e2e` runs Playwright tests.
6. `npm run test:e2e:ui` opens Playwright UI.

### 4.3 PWA and Notifications

1. PWA manifest is included at `public/manifest.json`.
2. Service worker is registered in the root layout.
3. `public/sw.js` handles push notifications and focuses or opens `/next-prayer` on click.
4. No push subscription or server-side push sender is implemented yet.

### 4.4 Known Limitations and Gaps

1. Auth is client-only and resets on every load.
2. No server-side data persistence for CRUD forms.
3. External API dependencies for prayer times and Quran.
4. Theme toggle UI removed; theme logic still present.
5. Some files show encoding artifacts (e.g., Arabic text in UI may display incorrectly depending on file encoding).

## 5. Legacy PHP App

The legacy system is contained in `legacy-php/` and is a separate PHP + MySQL application.

### 5.1 Features (Legacy)

1. Prayer times from database with API fallback.
2. Qibla direction.
3. Mosque location and events.
4. User dashboard.
5. Infaq, waqf, kuliah, and jenazah management pages.

### 5.2 Setup (Legacy)

High-level steps from `legacy-php/README.md`:

1. Copy `legacy-php` into a PHP server root (XAMPP htdocs or PHP built-in server).
2. Create MySQL database `e_mmkb` using `legacy-php/db-setup.sql`.
3. Update DB config in `legacy-php/includes/db-connect.php` if needed.
4. Open the site in the browser.

### 5.3 Default Admin Login (Legacy)

1. Username: `admin`
2. Password: `admin123`

### 5.4 Legacy Database Access

`legacy-php/includes/db-functions.php` includes helper functions for:

1. Prayer time retrieval.
2. Weekly prayer time retrieval.
3. Event retrieval.

## 6. Suggested Next Steps

These are optional improvements that align the current codebase with production needs.

1. Wire Prisma into API routes or server actions for real data persistence.
2. Replace hard-coded login with real authentication and session management.
3. Add a theme toggle UI or remove the theme test to keep tests consistent.
4. Replace or remove the default Playwright example test.
5. Consolidate or archive the legacy PHP app if it is no longer used.

## 7. Reference Paths

Key paths for quick navigation:

1. `src/app/layout.tsx`
2. `src/app/api/prayer-times/route.ts`
3. `src/context/AuthContext.tsx`
4. `src/components/layout/Header.tsx`
5. `src/components/layout/Sidebar.tsx`
6. `src/app/(authenticated)`
7. `public/manifest.json`
8. `public/sw.js`
9. `prisma/schema.prisma`
10. `legacy-php/README.md`
