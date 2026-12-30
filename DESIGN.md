# Homepage visual system

## Experience

The homepage treats the portfolio as a well-kept technical field record: an instrument-panel frame introduces David's cross-disciplinary background, then real work samples and career context follow. The command prompt is an optional alternate route, never the only source of information.

## Palette

- Background: deep blue-green `#0b1c22`.
- Console surface: `#12282e`; raised surface: `#18343a`.
- Primary type: mineral white `#f0f3eb`.
- Supporting type: pale green-gray `#bdccc6`; subdued labels: `#91a59f`.
- Signal accent: soft chartreuse `#d7ed79`, with dark text `#162016` on filled controls.
- Rules: blue-green `#385158`.

Use the accent for clear actions, terminal prompts, and small instrumentation details. Avoid glows and broad accent washes.

## Typography

Use a system sans-serif for reading and display text. Reserve the platform monospace stack for terminal content, compact metadata, and small system labels. Maintain high contrast and compact but readable headings.

## Composition

- A centered, fluid-width frame has a direct navigation bar and visible contact link.
- The opening pairs a large left-aligned introduction with a compact profile readout.
- Selected work uses image-and-description rows rather than generic cards.
- Career context and education close the content before a direct resume/email action.
- The dark grid is a restrained structural texture; thin rules and sharp corners recall equipment documentation without imitating a full-screen shell.

## Interaction and accessibility

The terminal uses native `details` disclosure and a standard form. Commands are keyboard-submittable, results use a polite live region, and visitor input is inserted as text. Core information remains in ordinary HTML. Keep visible keyboard focus, sufficient contrast, and a reduced-motion media query. Avoid remote font dependencies.

## Responsive behavior

At tablet widths, stack the opening copy and profile readout. At phone widths, navigation wraps, project rows become single-column, and all controls retain comfortable tap targets. Prevent horizontal overflow and keep long terminal output wrapped.
