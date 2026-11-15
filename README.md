This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Cloudflare Pages

This site is a **static export** (`output: "export"` in `next.config.ts`), so Pages
serves plain HTML — no Workers runtime, no adapter, no `wrangler.toml` needed.

### Pages project settings

| Setting                  | Value           |
| ------------------------ | --------------- |
| Framework preset         | `Next.js (Static HTML Export)` |
| Build command            | `npm run build` |
| Build output directory   | `out`           |
| Root directory           | *(leave empty)* |
| Node version             | `20` or higher  |

The build command must **not** be `npx opennextjs-cloudflare build`. That
adapter expects a Next.js server build; this project is a static export, so the
OpenNext build fails. Use `npm run build`.

On a Pages project, leave the deploy command empty — the Git integration
uploads `out` itself.

### If the project is a Worker, not Pages

If the dashboard shows a *deploy command* (`wrangler deploy`), it is a Worker
project. That works too, using `wrangler.jsonc` in this repo:

| Setting        | Value             |
| -------------- | ----------------- |
| Build command  | `npm run build`   |
| Deploy command | `npx wrangler deploy` |

`wrangler.jsonc` declares an assets-only Worker pointing at `./out`, so no
Worker script is needed.

To deploy by hand instead of via Git:

```bash
npm run build
npx wrangler pages deploy out
```

### Environment variables

Add these in **Pages → Settings → Environment variables**, for both
*Production* and *Preview*. They are baked in at build time, so they must exist
**before** the build runs — adding them later requires a redeploy.

- `NEXT_PUBLIC_SHEET_WEBAPP_URL`
- `NEXT_PUBLIC_GOOGLE_SHEET_URL`

See `env.example` for what each one is and how to obtain it.

### Notes for static export

- Image optimisation is off (`images.unoptimized`), since Pages has no image server.
- `trailingSlash: true` keeps clean URLs working without redirect rules.
- API routes, server actions and `next/headers` will **not** work. If you add
  any of those later, switch to `@opennextjs/cloudflare` and deploy as a Worker.

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js. Vercel supports SSR, so `output: "export"` can be removed there.
