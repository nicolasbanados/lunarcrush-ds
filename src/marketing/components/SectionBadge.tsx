import React from 'react';
import { View } from 'react-native';
import { Text } from '../../primitives/Text';
import { brand, marketing } from '../../tokens/colors';
import { radii } from '../../tokens/radii';

export interface SectionBadgeProps {
  /** Badge label text */
  label: string;
  /** Accent color for text and icon (default: purple) */
  color?: string;
  /** Background tint color (default: purpleTint) */
  tint?: string;
  /** Optional icon node rendered before the label */
  icon?: React.ReactNode;
}

/**
 * Pill badge used above section headings.
 * Matches: flex items-center gap-1.5 bg-[tint] rounded-full px-4 py-1.5
 */
export const SectionBadge: React.FC<SectionBadgeProps> = ({
  label,
  color = brand.purple,
  tint = marketing.purpleTint,
  icon,
}) => (
  <View
    style={{
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      backgroundColor: tint,
      borderRadius: radii.full,
      paddingHorizontal: 16,
      paddingVertical: 6,
    }}
  >
    {icon}
    <Text
      size={12}
      weight="600"
      color={color}
      letterSpacing={0.5}
      fontFamily="Figtree"
    >
      {label}
    </Text>
  </View>
);

SectionBadge.displayName = 'SectionBadge';
