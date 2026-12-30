# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Assumption for review: visitors evaluating David's professional background and projects, including potential employers or collaborators. Exact audience priorities have not been confirmed.

## Product Purpose

A personal portfolio for sharing David Ly's work experience, projects, and technical writing. Success means visitors can understand his background and reach the relevant details without needing to use an interactive feature.

## Positioning

No comparative or market-positioning claim is established. The confirmed professional background spans IT, software engineering, and electromechanical troubleshooting.

## Operating Context

The site is a public, static Astro website. Visitors can read the portfolio, browse the CV and projects, download a resume, or use the blog and other existing tools.

## Capabilities and Constraints

- The site includes a CV, resume PDFs, blog, games list, and monitor calibration tool.
- The homepage may offer an optional terminal-style interaction, but its information and navigation must remain available through standard page content and links.
- Personal claims must be grounded in existing site content or directly confirmed by David. Do not invent employers, projects, results, metrics, or availability.

## Brand Commitments

- The portfolio belongs to David Ly.
- The requested homepage direction is terminal-inspired.
- The terminal is an optional way to explore, not a requirement for using the site.

## Evidence on Hand

- Career and education history: `src/pages/cv.astro`.
- Existing project descriptions and links: `src/pages/index.astro` before its redesign.
- Existing project images: `public/monitor_calibration.png`, `public/win-cursor-scheme-inf-template.png`, and `public/ancv_example.png`.
- Public profile, resume, and contact links: `src/config.ts` and `public/resume.pdf`.

## Product Principles

- Present confirmed professional facts accurately; leave unknown details unstated.
- Keep core portfolio content usable without terminal interaction.
- Make navigation, content, and controls usable across screen sizes and input methods.

## Accessibility & Inclusion

The homepage must have semantic structure, keyboard-operable controls, visible focus, sufficient text contrast, responsive layouts, and reduced-motion support. The interactive terminal is optional and its commands and status must be accessible to assistive technology.
