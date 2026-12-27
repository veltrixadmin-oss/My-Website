# Veltrix Group Fleet Portal

Vanilla HTML/CSS/JS progressive web app (PWA) for fleet dispatch, trip logs, expenses, party ledger, and live GPS tracking.

## Tech Stack
- **Frontend:** Vanilla HTML5, Modular CSS (`tokens`, `base`, `layout`, `components`), Vanilla JS
- **Backend / Database:** Supabase (`@supabase/supabase-js@2`)
- **Icons & PWA:** Lucide Icons, Web App Manifest, Service Worker (`sw.js`)
- **Hosting:** Vercel (auto-deployed from GitHub `main` branch)

## Folder Structure
- `assets/icons/` — PWA app icons (`192x192`, `512x512`)
- `css/` — Design tokens, base reset, layout grids, reusable components
- `js/core/` — Config, utilities, Supabase client, auth roles, offline sync queue
- `js/ui/` — Slide-out drawer, notification bell & expiry alerts, profile menu
- `*.html` — Root routing pages (`index`, `trips`, `expenses`, `ledger`, `fleet`, `tracking`, `login`, `about`, `contact`)

## Local Development
1. Open the folder in VS Code.
2. Start a local server (e.g., Live Server or `python -m http.server 8000`).
3. Visit `http://localhost:8000/login.html`.