import React from 'react';
import { View } from 'react-native';
import { marketing } from '../tokens/colors';

export interface DividerProps {
  color?: string;
  thickness?: number;
  vertical?: boolean;
}

export const Divider: React.FC<DividerProps> = ({
  color = marketing.border,
  thickness = 1,
  vertical,
}) => (
  <View
    style={
      vertical
        ? { width: thickness, backgroundColor: color, alignSelf: 'stretch' }
        : { height: thickness, backgroundColor: color, width: '100%' }
    }
  />
);

Divider.displayName = 'Divider';
