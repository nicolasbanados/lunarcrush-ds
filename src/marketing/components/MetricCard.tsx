import React from 'react';
import { Text } from '../../primitives/Text';
import { Card } from './Card';
import { brand, marketing } from '../../tokens/colors';

export interface MetricCardProps {
  /** The metric value (e.g. "4,000+") */
  value: string;
  /** Label below the value */
  label: string;
  /** Accent color for the value text */
  color?: string;
}

/**
 * Stat display card with large metric value and label.
 * Matches the Key Metrics section pattern.
 */
export const MetricCard: React.FC<MetricCardProps> = ({
  value,
  label,
  color = brand.purple,
}) => (
  <Card
    gap={12}
    style={{
      flex: 1,
      alignItems: 'center',
    }}
  >
    <Text
      size={36}
      weight="500"
      color={color}
      fontFamily="Figtree"
      letterSpacing={-0.5}
    >
      {value}
    </Text>
    <Text
      size={14}
      weight="500"
      color={marketing.textMuted}
      fontFamily="Figtree"
    >
      {label}
    </Text>
  </Card>
);

MetricCard.displayName = 'MetricCard';
