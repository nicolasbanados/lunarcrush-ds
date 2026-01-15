# LunarCrush-Inspired Design Guidelines

Design-direction JSON to replicate the dark, data-forward LunarCrush aesthetic across apps and AI tooling.

## What’s Inside
- `design-guidelines.json`: creative-direction source of truth (principles, palette, typography, layout, motion, component patterns).
- Covers hero, cards, chips, tables, charts, buttons, nav, feed, badges, and tone guidance.

## How to Use
- Point your design/AI tooling to `design-guidelines.json` as the style contract.
- Map keys directly into tokens (colors, radii, spacing, typography) and component defaults.
- Keep an 8px grid, generous breathing room, soft corners, and dotted/textured dark backgrounds.
- Use accent blue and mint sparingly for actions/highlights; neutrals do most of the work.

## Quick Reference
- Palette: deep navy canvas (`#0B1424`), layered panels (`#0F1B2E`+), light text (`#E8EDF5`), accents blue (`#3C7CFF`) and mint (`#35D389`), soft borders (`rgba(255,255,255,0.06)`).
- Typography: modern sans (Inter/Space Grotesk) for primaries; elegant serif (Playfair/Cormorant) for secondary hero lines; tight display leading.
- Form/shape: radii 8–16px, pill chips/buttons, translucent dividers; subtle glows over hard shadows.
- Motion: fast/quiet; emphasize hover glows and clean focus rings.

## Suggested Workflow
- Import JSON → generate tokens → apply to your components (CTA, chips, tables, cards, charts).
- Start from patterns: hero with two-line headline + search, stat cards with badges, dotted/glow line charts, dense but breathable tables.
- Validate screens against principles: data-first hierarchy, dark breathable canvas, luminous accents used sparingly.

## License
Add a license of your choice (MIT recommended) before publishing.
