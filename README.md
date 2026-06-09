# Weather App

Small React app that displays current weather information and a representative image.

## Live Demo
- **Deployed URL:** https://weatherapp-one-pied.vercel.app/ 


## Features
- Shows city, temperature, humidity, min/max temps, and feels-like temperature.
- Displays a default image on initial load/refresh, then weather-based images.

## Prerequisites
- Node.js (>=14) and npm

## Setup
1. Install dependencies

```bash
npm install
```

2. Start development server

```bash
npm run dev
```


## Important files
- `src/WeatherApp.jsx` — main app component
- `src/InfoBox.jsx` — weather details and image display
- `src/SearchBox.jsx` — search input

## Notes
- On initial mount or when the app refreshes with no weather data, the component shows a default image. When weather data is available the image updates based on conditions (hot/cold/rain).

## Tech Stack
- **Framework:** React 19
- **Bundler / Dev Server:** Vite
- **UI Library:** Material UI (`@mui/material`, `@mui/icons-material`)
- **Styling:** CSS, `@emotion/react` & `@emotion/styled`
- **Language:** JavaScript (with TypeScript types in dev dependencies)
- **Linting:** ESLint



