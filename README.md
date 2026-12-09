# Harsha Kalinga — Portfolio

Personal portfolio site built with **React 19**, **Vite 8**, **TypeScript** and **Tailwind CSS v4**, deployed to **GitHub Pages** through a GitHub Actions pipeline.

## Run locally

```bash
pnpm install
cp .env.example .env.local   # optional: add your Web3Forms key
pnpm dev                     # http://localhost:5173
```

| Script | What it does |
| --- | --- |
| `pnpm dev` | Local dev server with hot reload |
| `pnpm typecheck` | TypeScript check only |
| `pnpm build` | Typecheck + production build into `dist/` |
| `pnpm preview` | Serve the production build locally |

## Edit your details

Everything personal lives in **`src/site.ts`**: email, GitHub, LinkedIn, CV file, profile photo, project repository links and certification credential links. Anything left empty is hidden on the site.

Put files such as `profile.jpg` or `Harsha-Kalinga-CV.pdf` in **`public/`** and reference them by file name in `src/site.ts`.

## Contact form

The form sends messages through [Web3Forms](https://web3forms.com) (free, no backend needed).

1. Get an access key at web3forms.com (it's emailed to you).
2. Locally: put it in `.env.local` as `VITE_WEB3FORMS_KEY=...`
3. In production: GitHub repo → **Settings → Secrets and variables → Actions → New repository secret** → name `VITE_WEB3FORMS_KEY`.

Without a key, the form falls back to opening the visitor's email app (if an email is set in `src/site.ts`).

## Deploy (GitHub Pages)

The workflow in `.github/workflows/deploy.yml` typechecks and builds every push and pull request, and deploys `main` to GitHub Pages.

One-time setup:

1. GitHub repo → **Settings → Pages → Build and deployment → Source: GitHub Actions**.
2. Push to `main`. The site appears at `https://<username>.github.io/hmk-portfolio/`.

The pipeline works out the URL and sub-path automatically. To override them, add repository **variables** (not secrets): `SITE_URL` (e.g. `https://harshakalinga.dev`) and `BASE_PATH` (e.g. `/`).

### Custom domain (optional)

1. Settings → Pages → **Custom domain** → enter your domain and tick **Enforce HTTPS**.
2. At your DNS provider, add a `CNAME` record for `www` pointing to `<username>.github.io`, or for an apex domain the four `A` records GitHub lists in its docs.

### Other hosts

The output in `dist/` is a plain static site, so Vercel, Netlify and Cloudflare Pages also work: build command `pnpm run build`, output directory `dist`, and set `VITE_WEB3FORMS_KEY` and `VITE_SITE_URL` as environment variables there.
