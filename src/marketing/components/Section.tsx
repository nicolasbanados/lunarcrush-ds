import React from 'react';
import { View, type ViewProps } from 'react-native';
import { marketing } from '../../tokens/colors';
import { sectionSpacing } from '../../tokens/spacing';

export interface SectionProps extends ViewProps {
  /** Background color (default: transparent / canvas) */
  bg?: string;
  /** Vertical padding (default: 96px) */
  paddingY?: number;
  /** Gap between children (default: 56px) */
  gap?: number;
  /** Center-align children horizontally */
  center?: boolean;
  /** Horizontal padding (default: 112px matching px-28) */
  paddingX?: number;
  /** Section id for anchor links */
  id?: string;
}

/**
 * Vertical section with consistent rhythm for marketing pages.
 * Centers children and applies section-level padding.
 */
export const Section: React.FC<SectionProps> = ({
  bg,
  paddingY = sectionSpacing.section,
  gap = sectionSpacing.sectionGap,
  center = true,
  paddingX = 112,
  style,
  children,
  ...rest
}) => (
  <View
    style={[
      {
        paddingVertical: paddingY,
        paddingHorizontal: paddingX,
        gap,
        ...(bg && { backgroundColor: bg }),
        ...(center && { alignItems: 'center' }),
      },
      style,
    ]}
    nativeID={(rest as any).id}
    {...rest}
  >
    {children}
  </View>
);

Section.displayName = 'Section';
