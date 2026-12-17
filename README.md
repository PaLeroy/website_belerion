# Belerion Website

Corporate website for Belerion, built with [Next.js](https://nextjs.org) and deployed on [GitHub Pages](https://pages.github.com) at [belerion.ai](https://belerion.ai).

## Preview locally

1. **Clone the repository**

   ```bash
   git clone https://github.com/PaLeroy/belerion_website.git
   cd belerion_website
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser. The page auto-updates as you edit files.

## Build for production

```bash
npm run build
```

The static output is generated in the `out` directory.

## Deployment

The site is deployed automatically to GitHub Pages by the GitHub Actions workflow in `.github/workflows/deploy.yml` on every push to the `main` branch. The workflow builds the static export (`out/`) and publishes it with `actions/deploy-pages`.

The custom domain `belerion.ai` is set in the repository's Pages settings; `public/CNAME` is copied into the build output so the domain is also recorded in the published site.

## Tech stack

- [Next.js](https://nextjs.org) 16
- [Tailwind CSS](https://tailwindcss.com) 4
- [Framer Motion](https://www.framer.com/motion/)
- [Lucide Icons](https://lucide.dev)
