# R&J Window Company

Five static pages built with React, TypeScript and Vite. React renders HTML during the build. Only the menu, photo slider and gallery controls run in the browser.

## Local development

Use Node 22.12 or newer and run `npm ci`, then `npm run dev`. Use the URL Vite prints. Reload the page after editing a server-rendered component.

- `npm run lint` checks TypeScript and React code.
- `npm test` type-checks, builds and tests the production pages, sitemap, local links and compressed asset budget.
- `npm run test:browser` tests the built pages at six widths, keyboard interactions, no-script navigation and axe accessibility rules. Run `npx playwright install chromium` once, or set `BROWSER_CHANNEL=chrome` to use installed Chrome.
- `npm run preview` serves the latest build locally. Run the build or tests first.
- For a local review without a server, run `npm run build:offline` and open `build/preview/index.html`. Publish only the standard `dist` output.

## Editing and deployment

Edit business details, navigation and search metadata in `src/site.ts`. Register each route in `src/App.tsx` and update the route checks in `scripts/site.test.mjs`. Keep the five original public URLs stable. The photo gallery expects matching thumbnail and large JPEG files in `public/images/photogallery`.

The build writes static HTML, a custom 404, robots.txt and sitemap.xml to `dist`. It publishes only referenced JPG and PNG images under /images. Other source artwork stays in the repository. Vercel uses clean URLs and caches the hashed CSS and JS for a year. Use `npm run build` with `dist` as the output directory and no catch-all SPA rewrite.

Before publishing, verify the license number and issuing authority with the business. The site does not include a tracking tag. The previous Universal Analytics ID was removed.
