/**
 * LunarCrush Color Tokens
 *
 * Brand colors shared across marketing + product.
 * Surface/semantic colors are split per visual language.
 */

// ─── Brand Palette (shared DNA) ──────────────────────────────────────────────

export const brand = {
  purple: '#6E3CF5',
  purpleHover: '#936DF8',
  purpleLight: '#B8A5E8',
  cyan: '#6EC6F8',
  green: '#22C55E',
  amber: '#F59E0B',
  teal: '#13F3C9',
  white: '#FFFFFF',
  black: '#000000',
} as const;

// ─── Marketing Surface Colors (source: Framer landing pages) ─────────────────

export const marketing = {
  /** Main page background */
  canvas: '#0F1A2A',
  /** Deep canvas (Framer --token) */
  canvasDeep: '#050A14',
  /** Card/panel background */
  card: '#0E1120',
  /** Highlighted card or hover surface */
  cardHighlight: '#152338',
  /** Footer background */
  footer: '#060912',
  /** Nav/card surface */
  surface: '#1A1D2E',
  /** Dark navy surface (Framer sections) */
  surfaceNavy: '#191F41',
  /** Mid-dark surface (Framer card bg alt) */
  surfaceDark: '#101C2D',
  /** Nav/card border accent (Framer --token) */
  surfaceAccent: '#182A43',

  /** Text hierarchy */
  textHeading: '#FFFFFF',
  textBody: '#A0A5B8',
  textMuted: '#6B7090',
  textSubtle: '#4A4E66',
  textDim: '#3A3E56',
  /** Light text on dark sections (Framer) */
  textLight: '#E6E9F0',
  /** Neutral placeholder / disabled (Framer) */
  textDisabled: '#828282',

  /** Borders */
  border: '#1A1D2E',
  borderSubtle: 'rgba(130,130,130,0.1)',

  /** Accent tints (for badge/icon backgrounds) */
  purpleTint: '#6E3CF512',
  cyanTint: '#6EC6F818',
  greenTint: '#22C55E18',
  amberTint: '#F59E0B12',

  /** Purple glow (for CTA buttons) */
  purpleGlow: 'rgba(147,109,248,0.27)',
  purpleGlowStrong: 'rgba(147,109,248,0.53)',

  /** Gradients */
  gradientPurpleToCyan: 'linear-gradient(90deg, #6E3CF5, #6EC6F8)',
  heroRadial: 'radial-gradient(ellipse at center, #1A1040 0%, #0D0F1A 50%, #0F1A2A 100%)',
} as const;

// ─── Product Surface Colors (source: Figma Storm Design System) ──────────────

export const product = {
  // ── Primitives ──────────────────────────────────────────────────────────────
  /** Deep Space Blue — primary background */
  canvas: '#0F1A2A',
  /** Dark Matter — secondary background, cards */
  canvasDeep: '#050A14',
  /** Lunar Silver — light text */
  lunarSilver: '#E6E9F0',
  /** Cosmic Purple — primary accent */
  cosmicPurple: '#6E3CF5',
  /** Nebula Blue — secondary accent */
  nebulaBlue: '#2D9CDB',
  /** Stellar Green — success */
  stellarGreen: '#27AE60',
  /** Solar Red — error, destructive */
  solarRed: '#EB5757',
  /** Orbit Orange — warning */
  orbitOrange: '#F2994A',
  /** Galaxy Gray */
  galaxyGray: '#4F4F4F',
  /** Asteroid Gray — secondary text */
  asteroidGray: '#828282',
  /** Meteor Gray — borders, disabled */
  meteorGray: '#333333',
  /** Comet White */
  cometWhite: '#FFFFFF',

  // ── Semantic ────────────────────────────────────────────────────────────────
  /** Text primary */
  textBody: '#E6E9F0',
  /** Text secondary / helper */
  textSecondary: '#828282',
  /** Text accent */
  textAccent: '#6E3CF5',

  /** Background primary */
  bgPrimary: '#0F1A2A',
  /** Background secondary (cards) */
  bgSecondary: '#050A14',

  /** Accent primary */
  primary: '#6E3CF5',
  /** Accent primary hover */
  primaryHover: '#926DF7',
  /** Accent secondary */
  secondary: '#2D9CDB',

  /** Status colors */
  success: '#27AE60',
  error: '#EB5757',
  warning: '#F2994A',

  /** Price / change */
  changeGreen: '#00B792',
  changeRed: '#F6506B',

  /** Borders */
  border: '#333333',
  /** Disabled bg (10% of meteor gray) */
  disabled: '#3333331A',
  /** Disabled text */
  disabledText: '#333333',

  // ── Gradients (Figma styles) ────────────────────────────────────────────────
  /** Nebula gradient: Deep Space Blue → #1F2A3A */
  gradientNebula: 'linear-gradient(180deg, #0F1A2A, #1F2A3A)',
  /** Cosmic gradient: Cosmic Purple → Nebula Blue */
  gradientCosmic: 'linear-gradient(90deg, #6E3CF5, #2D9CDB)',

  // ── Metrics (unique to LunarCrush product) ─────────────────────────────────
  metricGalaxyScore: '#FF6B6B',
  metricAltRank: '#FDB827',
  metricTopicRank: '#8D6E63',
  metricCreators: '#6D98F2',
  metricEngagements: '#FFA07A',
  metricCategoryRank: '#8D6E63',
  metricSentiment: '#FFD54F',
  metricSocialDominance: '#FF8A65',
  metricMarketCap: '#81C784',
  metricMarketDominance: '#4E8098',
  metric24hVolume: '#D97CF0',
  metricVolatility: '#A1887F',
  metricCirculatingSupply: '#9575CD',
  metricMentions: '#68BAC8',
  metricFollowers: '#BA68C8',

  // ── Button specs ────────────────────────────────────────────────────────────
  /** Secondary button fill (purple at 20%) */
  buttonSecondaryBg: '#6E3CF533',
  /** Secondary button hover fill */
  buttonSecondaryHoverBg: '#926DF733',
  /** Focus ring color */
  buttonFocusRing: '#6E3CF5',
} as const;

export const colors = { brand, marketing, product } as const;
export type Colors = typeof colors;
