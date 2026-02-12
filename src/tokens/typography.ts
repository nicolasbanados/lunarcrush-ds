/**
 * LunarCrush Typography Tokens
 *
 * Marketing: Figtree (sans) + Butler (display serif)
 * Product: Fakt (body) + Space Grotesk (numbers)
 */

// ─── Font Families ───────────────────────────────────────────────────────────

export const fonts = {
  marketing: {
    /** Primary sans-serif for body and headings */
    sans: 'Figtree',
    /** Display serif for hero lines and section headings */
    display: 'Butler',
    /** Fallback stack */
    sansFallback: 'Figtree, system-ui, -apple-system, sans-serif',
    displayFallback: 'Butler, Georgia, serif',
  },
  product: {
    /** Body text font (Figma: "Fakt TT") */
    body: 'Fakt TT',
    /** Semibold variant (Figma: "Fakt") */
    bold: 'Fakt',
    /** Numeric display font */
    numbers: 'spacegrotesk',
    /** Monospace for code blocks (Figma: "Roboto Mono") */
    mono: 'Roboto Mono',
  },
} as const;

// ─── Font Weights ────────────────────────────────────────────────────────────

export const fontWeights = {
  light: '300' as const,
  regular: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
};

// ─── Marketing Type Scale ────────────────────────────────────────────────────

export const marketingTypeScale = {
  /** Hero headline (72px Figtree semibold or Butler light) */
  hero: {
    fontSize: 72,
    lineHeight: 1.1,
    letterSpacing: -1,
  },
  /** Section heading (48px Butler) */
  h1: {
    fontSize: 48,
    lineHeight: 1.2,
    letterSpacing: -0.5,
  },
  /** Large heading (56px Butler, used in final CTA) */
  display: {
    fontSize: 56,
    lineHeight: 1.15,
    letterSpacing: -0.5,
  },
  /** Sub-heading (20-24px) */
  h2: {
    fontSize: 24,
    lineHeight: 1.3,
    letterSpacing: -0.25,
  },
  /** Card title (18-20px Figtree semibold) */
  h3: {
    fontSize: 20,
    lineHeight: 1.35,
    letterSpacing: 0,
  },
  /** Feature title (18px) */
  h4: {
    fontSize: 18,
    lineHeight: 1.4,
    letterSpacing: 0,
  },
  /** Body large (17px, used in section descriptions) */
  bodyLarge: {
    fontSize: 17,
    lineHeight: 1.6,
    letterSpacing: 0,
  },
  /** Body default (14-15px) */
  body: {
    fontSize: 14,
    lineHeight: 1.6,
    letterSpacing: 0,
  },
  /** Small text (13px) */
  small: {
    fontSize: 13,
    lineHeight: 1.5,
    letterSpacing: 0,
  },
  /** Caption / label (12px) */
  caption: {
    fontSize: 12,
    lineHeight: 1.5,
    letterSpacing: 0.5,
  },
  /** Metric display (36px Figtree medium) */
  metric: {
    fontSize: 36,
    lineHeight: 1.2,
    letterSpacing: -0.5,
  },
  /** Price display (36px Figtree semibold) */
  price: {
    fontSize: 36,
    lineHeight: 1.2,
    letterSpacing: -0.5,
  },
} as const;

// ─── Product Type Scale ──────────────────────────────────────────────────────

/** Product type scale — source: Figma Storm Design System */
export const productTypeScale = {
  /** 48px Fakt semibold — large display headings */
  display: { fontSize: 48, fontWeight: '600' as const, fontFamily: 'Fakt' as const, letterSpacing: -4, lineHeight: 56 },
  /** 34px Fakt semibold — page titles */
  h1: { fontSize: 34, fontWeight: '600' as const, fontFamily: 'Fakt' as const, letterSpacing: -1, lineHeight: 40 },
  /** 32px Fakt TT regular — section headings */
  h2: { fontSize: 32, fontWeight: '400' as const, fontFamily: 'Fakt TT' as const, letterSpacing: -1, lineHeight: 32 },
  /** 20px Fakt TT medium — card titles */
  h3: { fontSize: 20, fontWeight: '500' as const, fontFamily: 'Fakt TT' as const, letterSpacing: -1, lineHeight: 28 },
  /** 18px Fakt TT medium — sub-headings */
  h4: { fontSize: 18, fontWeight: '500' as const, fontFamily: 'Fakt TT' as const, letterSpacing: -1, lineHeight: 24 },
  /** 16px Fakt TT regular — large body text */
  bodyLarge: { fontSize: 16, fontWeight: '400' as const, fontFamily: 'Fakt TT' as const, letterSpacing: 0, lineHeight: 28 },
  /** 16px Fakt semibold — bold large body */
  bodyLargeBold: { fontSize: 16, fontWeight: '600' as const, fontFamily: 'Fakt' as const, letterSpacing: -1, lineHeight: 28 },
  /** 14px Fakt TT regular — default body */
  body: { fontSize: 14, fontWeight: '400' as const, fontFamily: 'Fakt TT' as const, letterSpacing: 0, lineHeight: 20 },
  /** 14px Fakt TT regular — captions (tighter line-height) */
  caption: { fontSize: 14, fontWeight: '400' as const, fontFamily: 'Fakt TT' as const, letterSpacing: 0, lineHeight: 18 },
  /** 14px Roboto Mono regular — code blocks */
  code: { fontSize: 14, fontWeight: '400' as const, fontFamily: 'Roboto Mono' as const, letterSpacing: 0, lineHeight: 18 },
  /** 12px Fakt TT regular — small text */
  small: { fontSize: 12, fontWeight: '400' as const, fontFamily: 'Fakt TT' as const, letterSpacing: 0, lineHeight: 14 },
  /** 10px Fakt TT regular — extra-small labels */
  xsmall: { fontSize: 10, fontWeight: '400' as const, fontFamily: 'Fakt TT' as const, letterSpacing: 0, lineHeight: 12 },
} as const;

export const typography = {
  fonts,
  fontWeights,
  marketingTypeScale,
  productTypeScale,
} as const;
