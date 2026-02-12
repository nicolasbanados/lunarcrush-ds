# @lunarcrush/ds — LunarCrush Design System

## Overview

TypeScript design system with **two visual languages** sharing one brand:

- **Marketing** (Framer landing pages): purple accents, Figtree + Butler fonts, navy canvas `#0F1A2A`
- **Product** (Expo app): teal accents, Fakt + Space Grotesk fonts, near-black canvas `#0A0D0D`

Built with React Native primitives (View, Text, Pressable) for cross-platform use via `react-native-web`.

## Quick Start

```tsx
// Tokens only (no React dependency)
import { brand, marketing, product, marketingTheme } from '@lunarcrush/ds/tokens';

// Marketing components
import { Hero, Section, Button, Card, MarketingPage } from '@lunarcrush/ds/marketing';

// Product (placeholder)
import { productTheme } from '@lunarcrush/ds/product';
```

## Architecture

```
src/
├── tokens/          # Pure data, no React — colors, typography, spacing, etc.
├── primitives/      # Box, Text, Pressable, Spacer, Divider
├── marketing/       # Theme, components, layouts, examples
│   ├── theme.ts     # MarketingThemeProvider + useMarketingTheme
│   ├── components/  # Container, Section, Button, Card, Hero, etc.
│   ├── layouts/     # MarketingPage shell
│   └── examples/    # HomePage (full page example)
└── product/         # Product theme placeholder
```

## Color Tokens

### Brand (shared)
| Token | Value | Usage |
|-------|-------|-------|
| `brand.purple` | `#6E3CF5` | Primary accent, CTAs |
| `brand.purpleHover` | `#936DF8` | Hover state |
| `brand.cyan` | `#6EC6F8` | Secondary accent |
| `brand.green` | `#22C55E` | Success, pricing |
| `brand.amber` | `#F59E0B` | Warning, enterprise |
| `brand.teal` | `#13F3C9` | Product primary |

### Marketing Surfaces
| Token | Value | Usage |
|-------|-------|-------|
| `marketing.canvas` | `#0F1A2A` | Page background |
| `marketing.card` | `#0E1120` | Card background |
| `marketing.cardHighlight` | `#152338` | Highlighted card |
| `marketing.footer` | `#060912` | Footer background |
| `marketing.surface` | `#1A1D2E` | Nav, borders |
| `marketing.textHeading` | `#FFFFFF` | Headings |
| `marketing.textBody` | `#A0A5B8` | Body text |
| `marketing.textMuted` | `#6B7090` | Descriptions |
| `marketing.textSubtle` | `#4A4E66` | Captions |
| `marketing.border` | `#1A1D2E` | Card borders |
| `marketing.purpleTint` | `#6E3CF512` | Badge/icon bg |
| `marketing.cyanTint` | `#6EC6F818` | Cyan badge bg |
| `marketing.greenTint` | `#22C55E18` | Green badge bg |
| `marketing.amberTint` | `#F59E0B12` | Amber badge bg |

### Product Surfaces
| Token | Value | Usage |
|-------|-------|-------|
| `product.canvas` | `#0A0D0D` | App background |
| `product.textBody` | `#F5FAFA` | Body text |
| `product.primary` | `#13F3C9` | Teal accent |
| `product.secondary` | `#8267E3` | Purple accent |
| `product.border` | `#2D3131` | Borders |

## Typography

### Marketing
- **Figtree** (sans): body, headings, UI text. Weights: 400, 500, 600, 700
- **Butler** (serif): hero lines, section headings. Weight: 300

### Type Scale (marketing)
| Name | Size | Usage |
|------|------|-------|
| `hero` | 72px | Hero headline |
| `display` | 56px | Final CTA heading |
| `h1` | 48px | Section headings |
| `h2` | 24px | Sub-headings |
| `h3` | 20px | Card titles |
| `bodyLarge` | 17px | Section descriptions |
| `body` | 14px | Card body, default |
| `small` | 13px | Checklist, footer links |
| `caption` | 12px | Badges, labels |
| `metric` | 36px | Stat display numbers |

### Product
- **faktnormal**: body (400)
- **faktsemibold**: bold (600)
- **spacegrotesk**: numbers

## Spacing

### Marketing (organic)
`10 → 14 → 20 → 24 → 40 → 60 → 80 → 120`px

### Product (8px grid)
`8 → 16 → 24 → 32 → 40 → 48 → 64`px

## Component Reference

### Primitives

**Box** — Layout wrapper
```tsx
<Box direction="row" align="center" gap={16} padding={24} bg="#0E1120" borderRadius={16}>
```
Props: direction, align, justify, wrap, gap, padding, paddingX, paddingY, flex, bg, borderRadius, borderWidth, borderColor, width, height, maxWidth, overflow, position, zIndex

**Text** — Text renderer
```tsx
<Text size={18} weight="600" color="#FFFFFF" fontFamily="Figtree">Hello</Text>
```
Props: size, color, fontFamily, weight, align, lineHeight, letterSpacing, transform, decoration

### Marketing Components

**MarketingPage** — Full page shell (ScrollView with dark canvas bg)
```tsx
<MarketingPage>{children}</MarketingPage>
```

**Navbar** — Top navigation
```tsx
<Navbar
  logo={<Text>LunarCrush</Text>}
  links={[{ label: 'Pricing' }]}
  cta={{ label: 'Sign Up', onPress: () => {} }}
/>
```

**Hero** — Split headline hero
```tsx
<Hero
  badge={{ label: 'New Feature' }}
  headlineSans="Real-Time Social & Market"
  headlineSerif="Intelligence Powered by AI"
  description="Build smarter with..."
  primaryCta={{ label: 'Get Started Free' }}
  secondaryCta={{ label: 'View Products' }}
  footer={<TrustedBy names={['ANTHROPIC', 'CURSOR']} />}
/>
```

**Section** — Vertical section with rhythm
```tsx
<Section paddingY={96} gap={56} center>
  <SectionBadge label="Products" />
  <Text>...</Text>
</Section>
```
Props: bg, paddingY (default 96), gap (default 56), center (default true), paddingX (default 112)

**Button** — CTA button
```tsx
<Button label="Get Started" variant="primary" onPress={fn} />
```
Variants: `primary` (purple bg + glow), `secondary` (border only), `outline` (border), `small` (compact)

**Card** — Dark card with border
```tsx
<Card bg="#0E1120" borderColor="#1A1D2E" radius={16} padding={32} gap={20}>
```

**SectionBadge** — Pill badge above headings
```tsx
<SectionBadge label="Products" color={brand.purple} tint={marketing.purpleTint} icon={<Icon />} />
```

**GradientText** — Purple-to-cyan gradient text (web: CSS gradient, native: solid fallback)
```tsx
<GradientText size={72} fontFamily="Butler">Intelligence Powered by AI</GradientText>
```

**ChecklistItem** — Check + label row
```tsx
<ChecklistItem label="Galaxy Score™" color={brand.purple} />
```

**FeatureCard** — Card with icon, title, description, link
```tsx
<FeatureCard
  title="API"
  description="Programmatic access to..."
  accentColor={brand.green}
  iconTint={marketing.greenTint}
  onLinkPress={() => {}}
/>
```

**MetricCard** — Large stat display
```tsx
<MetricCard value="4,000+" label="Coins Tracked" color={brand.purple} />
```

**PricingCard** — Pricing tier
```tsx
<PricingCard
  name="Builder"
  description="Enhanced app access..."
  price="$240"
  ctaLabel="CHOOSE BUILDER"
  accentColor={brand.purple}
  features={[{ title: 'API', description: '100 req/min' }]}
/>
```

**TrustedBy** — Company name bar
```tsx
<TrustedBy names={['ANTHROPIC', 'CURSOR', 'WINDSURF']} />
```

**Footer** — Multi-column footer
```tsx
<Footer
  logo={<Text>LunarCrush</Text>}
  tagline="Real-time social intelligence"
  columns={[{ title: 'Product', links: [{ label: 'API' }] }]}
  copyright="© 2026 LunarCrush"
  socialLinks={[{ label: 'Twitter' }]}
/>
```

## Building a New Landing Page

### Pattern: Standard Marketing Page

```tsx
import {
  MarketingPage, Navbar, Hero, Section, SectionBadge,
  Button, Card, FeatureCard, MetricCard, Footer, TrustedBy,
  GradientText, ChecklistItem, Divider
} from '@lunarcrush/ds/marketing';
import { Text } from '@lunarcrush/ds';
import { brand, marketing } from '@lunarcrush/ds/tokens';

export const MyPage = () => (
  <MarketingPage>
    <Navbar logo={...} links={[...]} cta={{ label: 'Sign Up' }} />
    <Hero headlineSans="..." headlineSerif="..." description="..." ... />
    <Divider />
    <Section>
      <SectionBadge label="Features" />
      <Text size={48} fontFamily="Butler" color={brand.white}>...</Text>
      {/* Card grid */}
      <View style={{ flexDirection: 'row', gap: 20, width: '100%' }}>
        <FeatureCard title="..." description="..." />
      </View>
    </Section>
    <Divider />
    <Footer logo={...} columns={[...]} copyright="..." />
  </MarketingPage>
);
```

### Visual Rules

1. **Hero**: Line 1 Figtree 72px white, Line 2 Butler 72px gradient. Always include badge + dual CTAs.
2. **Section headings**: Butler 48px white, center-aligned. Always preceded by SectionBadge.
3. **Cards**: bg `#0E1120`, border `#1A1D2E`, rounded-2xl (16px), p-8 (32px).
4. **Buttons**: Primary = purple bg + glow shadow. Secondary = border only.
5. **Text hierarchy**: Headings white, body `#A0A5B8`, muted `#6B7090`, subtle `#4A4E66`.
6. **Accent colors**: Purple for primary, cyan for secondary, green for success/pricing, amber for enterprise.
7. **Dividers** between every major section.
8. **Tinted icon boxes**: 48x48, border-radius 12, background uses tint colors (purpleTint, cyanTint, etc.).

## Build Commands

```bash
npm run build       # tsup → CJS + ESM + .d.ts
npm run typecheck   # tsc --noEmit
npm run dev         # tsup --watch
```

## File Map

| File | Purpose |
|------|---------|
| `src/tokens/colors.ts` | All color tokens (brand, marketing, product) |
| `src/tokens/typography.ts` | Font families and type scales |
| `src/tokens/spacing.ts` | Spacing systems |
| `src/tokens/radii.ts` | Border radius |
| `src/tokens/shadows.ts` | Shadow/glow tokens |
| `src/tokens/motion.ts` | Animation durations/easings |
| `src/tokens/breakpoints.ts` | Responsive breakpoints |
| `src/tokens/marketing-theme.ts` | Composed marketing theme object |
| `src/tokens/product-theme.ts` | Composed product theme object |
| `src/primitives/*.tsx` | Box, Text, Pressable, Spacer, Divider |
| `src/marketing/theme.ts` | MarketingThemeProvider |
| `src/marketing/components/*.tsx` | All marketing components |
| `src/marketing/layouts/MarketingPage.tsx` | Page shell |
| `src/marketing/examples/HomePage.tsx` | Complete home page example |
| `design-guidelines.json` | Authoritative design reference |
