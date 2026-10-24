# Personal Portfolio Website

Adapted from [@manuelernestog](https://twitter.com/manuelernestog)'s [Astrofy](https://github.com/manuelernestog/astrofy) template and tailored with personalized information. My site (<https://davidmacly.dev>) is hosted on GitHub Pages in this very repository and configured with a custom domain registered via [Squarespace](https://squarespace.com).

## Tech Stack

- [Astro](https://astro.build)
- [DaisyUI](https://daisyui.com/)
- [React](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com/)

## Testing

Run `npm test` to lint, build the static site, and run browser integration tests against the built output. Install the Playwright browser once with `npx playwright install chromium`.

`npm run test:e2e:built` runs the browser tests without rebuilding, for use after a separate build step.

<!-- ## Project Structure

``` php
├── src/
│   ├── components/
│   │   ├── cs/
│   │   │   ├── TimeLine
│   │   ├── BaseHead.astro
│   │   ├── Card.astro
│   │   ├── Footer.astro
│   │   ├── Header.astro
│   │   └── HorizontalCard.jsx
│   │   └── SideBar.jsx
│   ├── content/
│   │   ├── blog/
│   │   │   ├── post1.md
│   │   │   ├── post2.md
│   │   │   └── post3.md
│   │   ├── store/
│   │   │   ├── item1.md
│   │   │   ├── item2.md
│   ├── layouts/
│   │   └── BaseLayout.astro
│   │   └── PostLayout.astro
│   └── pages/
│   │   ├── blog/
│   │   │   ├── [...page].astro
│   │   │   ├── [slug].astro
│   │   └── cv.astro
│   │   └── index.astro
│   │   └── projects.astro
│   │   └── rss.xml.js
│   └── styles/
│       └── global.css
├── public/
│   ├── favicon.svg
│   └── social-image.png
│   └── sprofile.jpg
│   └── social_img.webp
├── astro.config.mjs
├── tailwind.config.cjs
├── package.json
└── tsconfig.json
``` -->

## License

Astrofy is licensed under the MIT license — see the [LICENSE](https://github.com/manuelernestog/astrofy/blob/main/LICENSE) file for details.

## Contributors

<a href="https://github.com/manuelernestog/astrofy/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=manuelernestog/astrofy" />
</a>

Made with [contrib.rocks](https://contrib.rocks).
