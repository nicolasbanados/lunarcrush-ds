/**
 * LunarCrush Breakpoint Tokens
 *
 * Marketing pages use wider breakpoints matching Framer layout.
 * Product app uses standard mobile-first breakpoints.
 */

export const marketingBreakpoints = {
  /** Mobile (< 810px) */
  sm: 810,
  /** Tablet / small desktop (< 1200px) */
  md: 1200,
  /** Desktop (< 1680px) */
  lg: 1680,
} as const;

export const productBreakpoints = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
} as const;

/** Max content widths */
export const maxWidths = {
  /** Marketing page max-width */
  marketing: 1280,
  /** Product app max-width */
  product: 1440,
} as const;

export const breakpoints = {
  marketing: marketingBreakpoints,
  product: productBreakpoints,
  maxWidths,
} as const;
