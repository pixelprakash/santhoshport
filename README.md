# Santhosh Esram — Portfolio

Single-page portfolio built with React (JavaScript) and Vite.

## Run

```bash
npm install
npm run dev      # local development
npm run build    # production build in dist/
```

## Edit content

All text, links, videos and press items are in `src/content.js`.

- **Email:** set `profile.email` to show it in the contact section.
- **Photos:** add files to `public/gallery/` and list them in `gallery`. The section and its menu link appear automatically.
- **Portrait:** replace `public/santhosh.jpg` (a larger original will look sharper on big screens).

## Deploy

Host the `dist/` folder on any static host, such as Vercel, Netlify or GitHub Pages. GitHub Pages needs a build step; it cannot serve the source files directly.
