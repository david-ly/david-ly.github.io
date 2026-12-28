# Copilot instructions

## Project overview
This is a static personal portfolio and blog built with Astro 7, React 19 islands, Tailwind CSS 4, DaisyUI 5, and MD/MDX content collections. It is hosted as a custom-domain GitHub Pages site at `https://davidmacly.dev`.

- `src/pages/` contains filesystem routes. Dynamic blog routes use Astro `getStaticPaths`.
- `src/layouts/BaseLayout.astro` provides the shared drawer, header, sidebar, footer, and main content shell.
- `src/layouts/PostLayout.astro` adds the blog article wrapper around `BaseLayout`.
- `src/components/` contains shared Astro components and React islands.
- `src/content/blog/` contains blog Markdown files; `src/content/config.ts` defines and validates the `blog` collection schema.
- `src/content/games.ts` is the data source for the games/machines table.
- `public/` contains files served from the site root, such as `/profile.jpg`, `/resume.pdf`, and images referenced by page frontmatter.
- `src/styles/global.css` imports Tailwind and the DaisyUI and typography plugins. There is no separate Tailwind config file.
- `src/config.ts` is the shared home for site-wide URLs and recurring text/class constants.

## Commands
Use npm and the package lockfile:
```bash
npm install
npm run dev
npm run build
npm run preview
npm run lint
npm run lint:fix
npx eslint src/pages/index.astro
npx eslint src/components/ArcadeCabs.tsx
npx prettier --check src/pages/index.astro
npx prettier --write src/pages/index.astro
```
- `npm run dev` or `npm start` starts the Astro development server.
- `npm run build` is the primary production/build check.
- `npm run preview` serves the generated `dist/` output.
- `npm run lint` runs ESLint across the repository.
- `npm run lint:fix` applies configured ESLint fixes.
- To lint one file, pass its path to `npx eslint <path>`.
- There is currently no test-runner script or checked-in unit-test suite. Do not report test success unless a test command was actually added and run.

The deployment workflow in `.github/workflows/deploy.yml` runs on pushes to `main`, uses Node 22 and npm through `withastro/action@v3`, then deploys `dist/` to GitHub Pages.
TODO: Update this section once the deps bump + conflict resolution is recovered --> commited to the main branch.

## Content and route conventions

- Add blog posts as Markdown or MDX files under `src/content/blog/`.
- Blog frontmatter must satisfy `src/content/config.ts`: `title`, `description`, and `pub_date` are required; `updated_date` and `hero_img` are optional. `pub_date` is coerced to a `Date`.
- Astro 7 currently reports `src/content/config.ts` as a legacy content config. A future content migration must move it to `src/content.config.ts` and define collection loaders; do not treat the existing config location as the Astro 7 target.
- Public assets referenced in content should normally use root-relative paths such as `/post_img.webp`.
- Use `getCollection('blog')` for collection content and sort explicitly when presentation order is required.
- Static paths are generated with `getStaticPaths`; blog pagination uses Astro's `paginate` helper with 10 posts per page.
- The RSS route in `src/pages/rss.xml.js` is an Astro endpoint and imports the collection through `import.meta.glob('./blog/**/*.md')`.

## Component conventions

- Use Astro components for page shells and mostly static markup.
- Use React islands for interactive UI. Pages (ex: game table / calibration tools) hydrate via `client:only="react"` & import the React component
- Preserve the existing shared layout rather than recreating page chrome.
- Reuse constants from `src/config.ts` for repeated URLs and standard link classes.
- Keep route-specific interactive state in its React component; keep static personal/CV content in the Astro page or supporting data file.
- Public images and PDFs are served directly from `public/` and should not be imported through `src/`.

## Formatting and lint conventions

- ESLint forbids semicolons and enforces single quotes, Unix line endings, and a final newline.
- Existing code uses first-item comma style (commas at the start of continuation lines), a focused edit should follow the surrounding file's exact style.
- Use double quotes only for HTML/JSX attributes with that established local style; JavaScript and imports follow the single-quote and no-semicolon rules.
- Prettier is configured with `prettier-plugin-tailwindcss` and `./src/styles/global.css`; run Prettier when changing mixed JSX/Astro/Tailwind markup.
- The base TypeScript configuration is strict for null checks and defines `@components/*` and `@layouts/*` path aliases.
