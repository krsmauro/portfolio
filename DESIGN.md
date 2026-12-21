# Design brief: portfolio

Draft by the agent, from the web design guide's template. Mauro approves or changes it.

## Purpose and audience
- What this site must do in one sentence: show a hiring team at a creative agency, in under two minutes, that Mauro builds careful interactive front ends, and what Mauro did on each project.
- Who visits, and what they already know: recruiters and front-end leads. They have the CV, little time, and often a phone. Some will walk the gallery; most will skim the list.

## Point of view
- Three adjectives: tactile, quiet, exact.
- One thing this site should feel like that a typical developer portfolio does not: a real room with real paint in it. The paintings are Mauro's, and the walls are the color of plaster, not of a code editor.

## References (what to take from each)
- Mauro's four launch paintings: take the whole palette (ink navy and gold from Storm Under Gold, the ember red from Embers at Nightfall, the ridge teal from Five Ridges at Dusk).
- Museum wall labels: take the plaque layout (title, year, technique, size, in a small sans).
- Swiss editorial print layouts: take the left-aligned grid, the very large name and the plain rules between entries.
- Anti-references: dark "IDE" portfolios with neon accents and terminal type, because they all look alike; glassy 3D landing pages, because the effect replaces the content.

## Decisions (fixed, do not change)
- Display and UI font: Bricolage Grotesque (variable, weights 200 to 800). Body font: Source Serif 4 (variable). No mono.
- Type scale: 14 / 18 / 24 / 40 / 72 / 160 px. The name is the one huge element.
- Colors (oklch), defined once in `src/styles/tokens.css`:
  - plaster `oklch(0.955 0.012 85)`: background and gallery walls
  - ink `oklch(0.23 0.035 262)`: text, buttons, picture frames
  - ink-soft `oklch(0.43 0.03 262)`: secondary text
  - ember `oklch(0.53 0.17 38)`: links, focus, the one sharp accent
  - ochre `oklch(0.74 0.12 78)` and ridge `oklch(0.52 0.04 215)`: grounds of the project posters only
  - rule `oklch(0.85 0.015 85)`: hairlines
- Contrast, checked: ink on plaster 14.8:1, ink-soft 7.1:1, ember 5.0:1, plaster on ridge 4.8:1, ink on ochre 7.2:1.
- Spacing scale: 4 / 8 / 16 / 24 / 40 / 64 / 104 px.
- Corner radius: 2px everywhere.
- Grid: 12 columns from 768px. Text starts on column 1 and never runs wider than 68 characters.
- Imagery: Mauro's own paintings, photographed and cropped. Project "posters" are type on a flat ground, drawn in a canvas. No stock, no screenshots of client data.

## Forbidden defaults
- No Inter, Roboto, Arial, Space Grotesk, Satoshi or system-ui for headings
- No purple, indigo or blue-to-purple gradients
- No glass cards, glows, aurora or spotlight effects in the page (gallery spotlights are real lights)
- No centered hero with three equal feature cards below it
- No emoji as icons; no same shadow on every card; no shadows at all in the page
- No animation without a prefers-reduced-motion fallback

## Motion
- One sequence in the gallery: the camera flies to a work when it's chosen, then back. GSAP, 1.1 s, `power3.inOut`. With reduced motion, the camera cuts.
- The page itself has no scroll effects.

## Constraints
- WCAG 2.2 AA contrast; keyboard usable; works at 320px wide
- The list works without WebGL and without JavaScript-heavy code; the 3D scene loads only on request
- Max two font families, max four font files
- Largest Contentful Paint under 2.5 s on a mid-range phone
