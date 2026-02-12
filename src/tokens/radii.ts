/**
 * LunarCrush Border Radius Tokens
 */

export const radii = {
  /** Framer default rounding (nav items, small cards) */
  xs: 6,
  /** Subtle rounding (icons, small elements) */
  sm: 8,
  /** Buttons */
  md: 10,
  /** Dropdown / small cards */
  lg: 12,
  /** Cards */
  xl: 16,
  /** Large panels / hero cards */
  '2xl': 20,
  /** Pill / badges */
  full: 9999,
} as const;

export type Radii = typeof radii;
