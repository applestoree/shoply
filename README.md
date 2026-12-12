# Shoply

Starter online store built with React, Vite and TypeScript.

## Requirements
- Node.js 20+
- npm

## Development
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## GitHub Pages
The Vite base path is configured for the repository name: `/shoply/`.
1. Push to the `main` branch.
2. In GitHub, open **Settings → Pages**.
3. Set **Build and deployment → Source** to **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` builds and deploys the app.

Published URL: https://applestoree.github.io/shoply/

If using a custom domain or a user/organization site, update `base` in `vite.config.ts`.
