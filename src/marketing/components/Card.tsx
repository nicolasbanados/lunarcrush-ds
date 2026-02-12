import React from 'react';
import { View, type ViewProps } from 'react-native';
import { marketing } from '../../tokens/colors';
import { radii } from '../../tokens/radii';

export interface CardProps extends ViewProps {
  /** Background color (default: card surface) */
  bg?: string;
  /** Border color (default: border) */
  borderColor?: string;
  /** Border radius (default: 16px) */
  radius?: number;
  /** Padding (default: 32px) */
  padding?: number;
  /** Gap between children (default: 20px) */
  gap?: number;
}

/**
 * Dark card with 1px border, matching the marketing card pattern.
 * bg-card border border-border rounded-2xl p-8 flex-col gap-5
 */
export const Card: React.FC<CardProps> = ({
  bg = marketing.card,
  borderColor = marketing.border,
  radius = radii.xl,
  padding = 32,
  gap = 20,
  style,
  children,
  ...rest
}) => (
  <View
    style={[
      {
        backgroundColor: bg,
        borderWidth: 1,
        borderColor,
        borderRadius: radius,
        padding,
        gap,
        flexDirection: 'column',
      },
      style,
    ]}
    {...rest}
  >
    {children}
  </View>
);

Card.displayName = 'Card';
