import React from 'react';
import { View } from 'react-native';
import { Text } from '../../primitives/Text';
import { marketing } from '../../tokens/colors';

export interface TrustedByProps {
  /** Label text (default: "Trusted by") */
  label?: string;
  /** List of company names to display */
  names: string[];
  /** Optional custom logo elements instead of text names */
  logos?: React.ReactNode[];
}

/**
 * "Trusted by" logo/name bar shown below the hero.
 * Renders company names in dim tracking-wide uppercase.
 */
export const TrustedBy: React.FC<TrustedByProps> = ({
  label = 'Trusted by',
  names,
  logos,
}) => (
  <View
    style={{
      flexDirection: 'row',
      alignItems: 'center',
      gap: 48,
      paddingTop: 40,
    }}
  >
    <Text
      size={12}
      color={marketing.textSubtle}
      fontFamily="Figtree"
      weight="500"
      letterSpacing={1}
    >
      {label}
    </Text>
    {logos
      ? logos.map((logo, i) => (
          <View key={i}>{logo}</View>
        ))
      : names.map((name) => (
          <Text
            key={name}
            size={14}
            color={marketing.textDim}
            fontFamily="Figtree"
            weight="500"
            letterSpacing={3}
          >
            {name}
          </Text>
        ))}
  </View>
);

TrustedBy.displayName = 'TrustedBy';
