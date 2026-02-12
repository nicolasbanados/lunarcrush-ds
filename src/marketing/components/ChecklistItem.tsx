import React from 'react';
import { View } from 'react-native';
import { Text } from '../../primitives/Text';
import { brand, marketing } from '../../tokens/colors';

export interface ChecklistItemProps {
  /** Label text */
  label: string;
  /** Check icon color (default: purple) */
  color?: string;
  /** Custom icon to replace default checkmark */
  icon?: React.ReactNode;
}

/**
 * Checkmark + label row, matching marketing card feature lists.
 * flex items-center gap-2.5, check icon w-4 h-4, text-light 13px
 */
export const ChecklistItem: React.FC<ChecklistItemProps> = ({
  label,
  color = brand.purple,
  icon,
}) => (
  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
    {icon ?? (
      <View
        style={{
          width: 16,
          height: 16,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Text size={14} color={color} weight="700">
          {'\u2713'}
        </Text>
      </View>
    )}
    <Text
      size={13}
      color={marketing.textBody}
      fontFamily="Figtree"
    >
      {label}
    </Text>
  </View>
);

ChecklistItem.displayName = 'ChecklistItem';
