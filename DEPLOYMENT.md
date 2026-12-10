# Deployment guide

## Build

Use Node.js 22.12.0 or newer, as required by `package.json`.

```bash
npm ci
npm run build
```

Production files are generated in `dist/`.

## Site URL

Update the public URL in `site.config.mjs`:

```js
export const SITE_URL = 'https://example.com';
```

The URL is used by canonical links, sitemap generation and Open Graph metadata.
The production domain is configured as `https://p4mahakalsolution.com.np/` in
`site.config.mjs` and `src/data/global/company.json`.

## WebScale preview

The current Nova demo is published independently from the main WebScale site at:

```text
https://webscale.pl/preview/nova/
```

Build the preview with its isolated URL and path prefix:

```bash
npm run build:preview
```

The generated `dist/` directory is uploaded only to `preview/nova/`. It does not replace the main WebScale build.

## Cloudflare Pages from GitHub

The project is a static Astro site. Cloudflare Pages can build it from GitHub and deploy each production-branch push automatically.

1. Push this project to a GitHub repository.
2. In Cloudflare, open **Workers & Pages**, create a Pages application, and connect the GitHub repository.
3. Use the repository root as the root directory, `npm run build` as the build command, and `dist` as the build output directory.
4. Set the production branch (normally `main`). Other branches and pull requests can receive preview deployments.
5. Add `p4mahakalsolution.com.np` as a custom domain to the Pages project and follow Cloudflare's DNS instructions.

`.node-version` pins the build environment to Node.js 22.12.0. `wrangler.jsonc` records the Pages project name and output directory. Cloudflare response headers and the `/ne` trailing-slash redirect are in `public/_headers` and `public/_redirects`.

## Contact options

The website is a static frontend and has no server-side contact form or backend. Visitors can contact the business using the phone and WhatsApp links.

## Final checks

After deployment, verify both language versions, mobile navigation, canonical URL, sitemap.xml, robots.txt, favicon, Open Graph image, phone and WhatsApp links, and custom domain.
