/**
 * LunarCrush Motion Tokens
 */

export const durations = {
  fast: 120,
  normal: 200,
  slow: 320,
} as const;

export const easings = {
  standard: 'cubic-bezier(0.4, 0.0, 0.2, 1)',
  emphasized: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
  /** Quick ease-out for hover effects */
  hover: 'ease',
} as const;

export const motion = { durations, easings } as const;
