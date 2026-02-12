/**
 * Marketing Theme — composed from token files
 *
 * This is the complete, static theme object for marketing landing pages.
 * No runtime switching needed; import and use directly.
 */

import { brand, marketing } from './colors';
import { fonts, fontWeights, marketingTypeScale } from './typography';
import { marketingSpacing, sectionSpacing } from './spacing';
import { radii } from './radii';
import { shadows } from './shadows';
import { motion } from './motion';
import { marketingBreakpoints, maxWidths } from './breakpoints';

export const marketingTheme = {
  colors: {
    ...brand,
    ...marketing,
  },
  fonts: fonts.marketing,
  fontWeights,
  typeScale: marketingTypeScale,
  spacing: marketingSpacing,
  sectionSpacing,
  radii,
  shadows,
  motion,
  breakpoints: marketingBreakpoints,
  maxWidth: maxWidths.marketing,
} as const;

export type MarketingTheme = typeof marketingTheme;
