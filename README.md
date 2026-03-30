# PowerStation.Guide — Portable Power Station Comparison Site

An affiliate comparison site helping people find the right portable power station for camping, home backup, van life, and emergencies. Features an interactive power calculator, detailed reviews, and head-to-head comparisons.

## Tech Stack

- **Astro** — Static site generator
- **Preact** — Interactive components (Power Calculator, Comparison Table)
- **Tailwind CSS** — Utility-first styling
- **Netlify** — Hosting and deployment

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── components/       # Reusable UI components
├── data/            # Product and device JSON data
├── layouts/         # Base page layout
└── pages/
    ├── compare/     # Comparison and best-of pages
    ├── reviews/     # Individual product review pages
    ├── use-cases/   # Use-case guide pages
    └── go/          # Affiliate redirect pages
```

## Key Features

- **Power Calculator** — Interactive tool to calculate runtime based on selected devices
- **Product Comparisons** — Side-by-side spec comparison tables
- **Detailed Reviews** — In-depth reviews with pros/cons and ratings
- **Use-Case Guides** — Tailored recommendations for camping, home backup, van life, emergency
- **SEO Optimized** — Schema markup, meta tags, sitemap, clean URLs

## Deployment

Push to your connected Git repo and Netlify will auto-deploy, or run:

```bash
npm run build
# Upload dist/ folder to any static hosting
```
