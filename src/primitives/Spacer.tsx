import React from 'react';
import { View } from 'react-native';

export interface SpacerProps {
  size: number;
  horizontal?: boolean;
}

export const Spacer: React.FC<SpacerProps> = ({ size, horizontal }) => (
  <View
    style={
      horizontal
        ? { width: size, height: 1 }
        : { height: size, width: 1 }
    }
  />
);

Spacer.displayName = 'Spacer';
