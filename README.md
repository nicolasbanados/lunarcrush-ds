# @lunarcrush/ds

LunarCrush Design System — tokens, primitives, and components for marketing landing pages and the product app.

## Two Visual Languages, One Brand

| | Marketing | Product |
|---|---|---|
| **Canvas** | `#0F1A2A` (navy) | `#0A0D0D` (near-black) |
| **Primary accent** | `#6E3CF5` (purple) | `#13F3C9` (teal) |
| **Fonts** | Figtree + Butler | Fakt + Space Grotesk |
| **Spacing** | Organic (10–120px) | 8px grid |
| **Status** | Ready | Placeholder |

Both share brand DNA: purple `#6E3CF5` appears in product as `prompt_primary`, and marketing surfaces (`#0F1A2A`, `#152338`) appear as `prompt_bg` and `prompt_background_card`.

## Install

```bash
npm install @lunarcrush/ds
```

Peer dependencies: `react`, `react-native`, `react-native-web` (optional for web-only use).

## Usage

```tsx
// Import tokens (no React needed)
import { brand, marketing, marketingTheme } from '@lunarcrush/ds/tokens';

// Import marketing components
import { Hero, Section, Button, Card, MarketingPage } from '@lunarcrush/ds/marketing';

// Full page example
import { HomePage } from '@lunarcrush/ds/marketing';
```

## Build

```bash
npm run build       # CJS + ESM + .d.ts via tsup
npm run typecheck   # TypeScript check
npm run dev         # Watch mode
```

## Package Entrypoints

| Import | Contents |
|--------|----------|
| `@lunarcrush/ds/tokens` | Pure data tokens (colors, typography, spacing, themes) |
| `@lunarcrush/ds/marketing` | Marketing components + theme + layouts |
| `@lunarcrush/ds/product` | Product theme (placeholder) |
| `@lunarcrush/ds` | Everything |

## For AI/LLM Usage

See `CLAUDE.md` for complete component APIs, token tables, and page composition patterns. This file is designed to give Claude or other LLMs enough context to generate new landing pages using only design system components.

## License

MIT
