/**
 * Product Theme — placeholder for Phase 2
 *
 * Composed from token files, matching the Expo app's Theme.js + Styles.js.
 */

import { brand, product } from './colors';
import { fonts, productTypeScale } from './typography';
import { productSpacing } from './spacing';
import { radii } from './radii';
import { shadows } from './shadows';
import { motion } from './motion';
import { productBreakpoints, maxWidths } from './breakpoints';

export const productTheme = {
  colors: {
    ...brand,
    ...product,
  },
  fonts: fonts.product,
  typeScale: productTypeScale,
  spacing: productSpacing,
  radii,
  shadows,
  motion,
  breakpoints: productBreakpoints,
  maxWidth: maxWidths.product,
} as const;

export type ProductTheme = typeof productTheme;
