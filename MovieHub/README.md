# 🎬 MovieHub

A modern, responsive movie discovery web application built with React. Browse popular movies, search by title, filter by genre, watch trailers, and save your favorites — all powered by The Movie Database (TMDB) API.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![React Router](https://img.shields.io/badge/React_Router-6-CA4245?logo=react-router&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-0055FF?logo=framer&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

## Screenshots

### Home Page — Dark Mode
![Home Dark](./screenshots/MovieHub_home_dark.png)

### Home Page — Light Mode
![Home Light](./screenshots/MovieHub_home_light.png)

### Movie Details
![Movie Details](./screenshots/MovieHub_details.png)

### Favorites
![Favorites](./screenshots/MovieHub_favorites.png)

### Skeleton Loaders
![Skeleton Loaders](./screenshots/MovieHub_wireframe.png)

## Features

- **Browse Popular Movies** — Discover trending films from TMDB's popular movies list
- **Live Search** — Debounced search updates results as you type, with manual search button as fallback
- **Genre Filtering** — Filter movies by genre with interactive chips
- **Sort Options** — Sort by rating, release date, or title
- **Favorites System** — Save movies to your favorites list, persisted in localStorage
- **Movie Details Page** — View full overview, top cast, genres, runtime, and ratings
- **Trailer Playback** — Watch official YouTube trailers directly in the app
- **Similar Movies** — Discover related films based on what you're viewing
- **Dark/Light Mode** — Toggle between themes with preference saved across sessions
- **Fully Responsive** — Optimized for mobile, tablet, and desktop viewports
- **Smooth Animations** — Page transitions and skeleton loaders powered by Framer Motion
- **Toast Notifications** — Visual feedback when adding or removing favorites
- **Accessible** — Keyboard navigation, ARIA labels, and focus management
- **Error Boundaries** — Graceful error handling prevents app crashes
- **Pagination** — Load more movies on demand without reloading the page

## Tech Stack

- **[React 19](https://react.dev/)** — UI library
- **[Vite](https://vitejs.dev/)** — Build tool and development server
- **[React Router DOM](https://reactrouter.com/)** — Client-side routing with dynamic routes
- **[Framer Motion](https://www.framer.com/motion/)** — Animations and page transitions
- **[Context API](https://react.dev/reference/react/createContext)** — Global state management for favorites and theme
- **CSS3** — Custom styling with CSS variables for theming
- **[The Movie Database (TMDB) API](https://www.themoviedb.org/documentation/api)** — Movie data source

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/M-AlAteegi/moviehub.git
   cd moviehub
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Get a free API key from [TMDB](https://www.themoviedb.org/settings/api) and add it to `src/services/api.js`:
   ```javascript
   const API_KEY = "your_api_key_here";
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

The optimized production build will be in the `dist/` folder.

## Project Structure

```
moviehub/
├── public/
├── src/
│   ├── components/      # Reusable UI components
│   │   ├── ErrorBoundary.jsx
│   │   ├── MovieCard.jsx
│   │   ├── NavBar.jsx
│   │   ├── PageTransition.jsx
│   │   ├── SkeletonCard.jsx
│   │   └── Toast.jsx
│   ├── contexts/        # React Context providers
│   │   ├── MovieContext.jsx
│   │   └── ThemeContext.jsx
│   ├── pages/           # Route-level components
│   │   ├── Home.jsx
│   │   ├── Favorites.jsx
│   │   └── MovieDetails.jsx
│   ├── services/        # API integration
│   │   └── api.js
│   ├── css/             # Stylesheets
│   ├── App.jsx
│   └── main.jsx
├── screenshots/         # App screenshots
├── index.html
└── package.json
```

## Key Implementation Highlights

- **Debounced Search** — Prevents excessive API calls by waiting 500ms after the user stops typing
- **Skeleton Loaders** — Animated placeholders provide instant visual feedback while data fetches
- **Persistent State** — Favorites and theme preference saved to localStorage for cross-session continuity
- **Dynamic Routing** — Movie detail pages use URL parameters (`/movie/:id`) for shareable links
- **Parallel API Calls** — `Promise.all` used to fetch movie details, cast, similar movies, and trailers simultaneously
- **Responsive Grid** — CSS Grid with `auto-fill` and `minmax` adapts seamlessly across screen sizes
- **Theme System** — CSS custom properties (variables) enable instant theme switching without re-rendering
- **Keyboard Navigation** — All interactive elements accessible via Tab key with visible focus indicators

## Live Demo

> https://movie-hub-navy-zeta.vercel.app/

## Acknowledgments

This product uses the **TMDB API** but is not endorsed or certified by TMDB.

Special thanks to **[The Movie Database (TMDB)](https://www.themoviedb.org/)** for providing the free, comprehensive movie data API that makes this project possible. Please consider supporting them if you find their service valuable.

<p align="left">
  <a href="https://www.themoviedb.org/">
    <img src="https://www.themoviedb.org/assets/2/v4/logos/v2/blue_short-8e7b30f73a4020692ccca9c88bafe5dcb6f8a62a4c6bc55cd9ba82bb2cd95f6c.svg" alt="TMDB Logo" width="150"/>
  </a>
</p>

## Contact

**Mohammed Al-Ateegi**

- Email: [m7mdateegi@gmail.com](mailto:m7mdateegi@gmail.com)
- LinkedIn: [linkedin.com/in/mohammed-alateegi-2853b3248](https://linkedin.com/in/mohammed-alateegi-2853b3248/)
- GitHub: [@M-AlAteegi](https://github.com/M-AlAteegi)

## License

This project is open source and available under the [MIT License](LICENSE).

---

*Built with care as part of my React learning journey.*
