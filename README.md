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

## Advanced Tailwind CSS Assignment

- **Feature 1 — Course Details Modal:** Every course card now opens an accessible responsive dialog. It has a fixed full-screen overlay, Escape and overlay-click dismissal, an icon-only labelled close control, internal vertical scrolling, visible keyboard focus, and responsive width/spacing.
- **Feature 2 — Notification Center:** The sticky navbar includes an accessible bell button with an unread badge and a responsive, scrollable notification panel. Six notifications demonstrate safe conditional read/unread Tailwind styles and can be marked read.
- **Branch:** `feature/advanced-tailwind-ui`

### UI problems identified and fixed

1. **Spacing/alignment:** Course actions previously occupied a single full-width row. They now use a responsive two-button grid, so Continue and View Details align consistently.
2. **Responsive layout:** The navbar container previously spanned the full window without breakpoint padding. It now uses the shared max-width and responsive gutter scale, while the notification panel is constrained to the viewport.
3. **Overflow/layering:** Long dialog content could be inaccessible. The modal now has a `max-h` viewport boundary with `overflow-y-auto` and a `z-50` fixed overlay above the sticky `z-40` header.

### Tailwind concepts practiced

`fixed`, `sticky`, `relative`, `absolute`, z-index layers, mobile-first breakpoints, `max-h-*`, `overflow-y-auto`, conditional class strings, `sr-only`, and hover/focus/active variants. Styling remains utility-first; the small global CSS file only defines fonts and shared typography tokens rather than component-style replacements.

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
