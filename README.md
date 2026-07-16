# LearnSphere

A responsive student learning dashboard built with React, Vite, JavaScript, and Tailwind CSS v4.

## Run locally

```bash
npm install
npm run dev
```

Open the local address shown by Vite. To create a production build, run `npm run build`.

## Features

- Responsive desktop and mobile navigation with hamburger menu
- Welcome hero, learning statistics, and continue-learning area
- Eight course cards across Development, Cloud, Design, and DevOps
- Case-insensitive live search and category filters
- Conditional category buttons and course-status badges
- Course progress bars and working course action feedback
- Responsive grid layouts: 1 column on mobile, 2 on tablet, 3 on desktop
- Custom Google Fonts: Outfit for headings and DM Sans for body text

## Project structure

```
src/
  components/   Reusable UI components
  data/         Course data
  App.jsx       State and page composition
  index.css     Tailwind import and small design tokens
```

## Tailwind demonstration notes

- Tailwind is configured through the `@tailwindcss/vite` plugin in `vite.config.js` and imported in `src/index.css` with `@import 'tailwindcss'`.
- Flexbox is used in the navbar, hero, filters, and footer for one-dimensional alignment.
- CSS Grid is used for statistics and course cards because those sections need consistent rows and columns.
- The mobile-first grids begin with one column, then use `md:grid-cols-2` and `xl:grid-cols-3` for wider screens.
- Status badges and active filters use safe, explicit conditional Tailwind class strings.
