# BMS Angular Dynamic Dashboard

A modern Angular (standalone) UI shell for **bmsnodeapi** with:
- dynamic cards/table/feed data
- responsive layout
- light/dark theme switch with persistence
- module mapping based on backend route structure

## API reference used
From `jaivin92/bmsnodeapi` (`server.js`) route prefixes:
- `/health`
- `/api/auth`
- `/api/buildings`
- `/api/users`
- `/api/billing`
- `/api/parking`
- `/api/visitors`
- `/api/canteen`
- `/api/complaints`
- `/api/voting`
- `/api/notices`
- `/api/dashboard`

## Step-by-step component architecture
1. **App shell + routing** (`app.component`, `app.routes`).
2. **Theme system** (`ThemeService` + `ThemeToggleComponent`).
3. **API integration layer** (`BmsApiService`) with graceful fallback mode.
4. **Dashboard page container** for data orchestration.
5. **Reusable UI components**:
   - KPI cards
   - Module data grid
   - Activity feed
   - Quick actions panel
6. **Responsive + theme tokens** in global SCSS.

## Run (when npm registry access is available)
```bash
npm install
npm start
```

By default it expects backend at `http://localhost:3000`.
