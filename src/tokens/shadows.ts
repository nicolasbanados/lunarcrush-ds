/**
 * LunarCrush Shadow Tokens
 */

export const shadows = {
  /** Purple glow for primary CTA buttons */
  purpleGlow: '0 0 40px rgba(147,109,248,0.27)',
  /** Stronger purple glow for large CTAs */
  purpleGlowLg: '0 0 48px rgba(147,109,248,0.25)',
  /** Purple dot glow (status indicator) */
  purpleDot: '0 0 8px rgba(147,109,248,0.53)',
  /** Card elevation shadow */
  card: '0 16px 40px rgba(0,0,0,0.35)',
  /** Dropdown shadow */
  dropdown: '0 25px 50px rgba(0,0,0,0.5)',
  /** Enterprise card multi-layer shadow (Framer /enterprise page) */
  enterpriseCard: '0 4px 6px rgba(0,0,0,0.1), 0 10px 30px rgba(0,0,0,0.25), 0 0 60px rgba(110,60,245,0.08)',
  /** Subtle inner highlight for glass-morphism cards */
  cardInner: 'inset 0 1px 0 rgba(255,255,255,0.04)',
} as const;

export type Shadows = typeof shadows;
