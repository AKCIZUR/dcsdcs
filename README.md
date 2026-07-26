# API Reference — VitePress remake

Dark documentation remake based on the uploaded API docs site, rebuilt for VitePress.

## Requirements

- Node.js 22+
- npm, pnpm, yarn, or bun

## One-command setup

```bash
npm run setup
```

The setup script auto-detects the package manager and installs dependencies.

## Run locally

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Preview the production build

```bash
npm run preview
```

## Deploy to GitHub Pages

1. Push the repository to GitHub.
2. In **Settings → Pages**, choose **GitHub Actions** as the source.
3. The workflow in `.github/workflows/deploy.yml` builds from `src/.vitepress/dist` and deploys automatically on pushes to `main`.

For GitHub Pages, the site base is set automatically from `VITEPRESS_BASE_URL` in the workflow.
