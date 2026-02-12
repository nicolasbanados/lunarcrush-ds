/**
 * LunarCrush Spacing Tokens
 *
 * Marketing: organic spacing derived from Framer pages
 * Product: strict 8px grid
 */

/** Marketing spacing values (px) from Framer landing pages */
export const marketingSpacing = {
  xs: 10,
  sm: 14,
  md: 20,
  lg: 24,
  xl: 40,
  '2xl': 60,
  '3xl': 80,
  '4xl': 120,
} as const;

/** Product spacing — 8px grid. Use multiples: spacing * N */
export const productSpacing = {
  unit: 8,
  xs: 4,    // 0.5x
  sm: 8,    // 1x
  md: 16,   // 2x
  lg: 24,   // 3x
  xl: 32,   // 4x
  '2xl': 48, // 6x
  '3xl': 64, // 8x
} as const;

/** Section vertical rhythm for marketing pages (source: Framer CSS) */
export const sectionSpacing = {
  /** Padding-top/bottom for standard sections (Framer: 120px) */
  section: 120,
  /** Gap between section badge → heading → description */
  sectionGap: 56,
  /** Gap inside card grids (uniform horizontal & vertical) */
  cardGap: 24,
  /** Internal card padding (Framer: 60px) */
  cardPadding: 60,
  /** Nav height (Framer: 112px) */
  navHeight: 112,
} as const;

/** Product button sizes (source: Figma Storm DS component "button primary") */
export const productButtonSizes = {
  lg: { height: 56, paddingX: 24, paddingY: 16, iconSize: 24, gap: 8, radius: 6 },
  md: { height: 36, paddingX: 16, paddingY: 8, iconSize: 20, gap: 8, radius: 6 },
  sm: { height: 26, paddingX: 8, paddingY: 4, iconSize: 16, gap: 8, radius: 6 },
} as const;

export const spacing = {
  marketing: marketingSpacing,
  product: productSpacing,
  section: sectionSpacing,
  productButtons: productButtonSizes,
} as const;
