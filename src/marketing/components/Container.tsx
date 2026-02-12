import React from 'react';
import { View, type ViewProps } from 'react-native';
import { maxWidths } from '../../tokens/breakpoints';

export interface ContainerProps extends ViewProps {
  /** Override max-width (default: 1280px) */
  maxWidth?: number;
  /** Horizontal padding in px (default: 80 matching px-20) */
  paddingX?: number;
}

/**
 * Centered max-width container for marketing pages.
 * Default 1280px max-width with horizontal padding.
 */
export const Container: React.FC<ContainerProps> = ({
  maxWidth: mw = maxWidths.marketing,
  paddingX = 80,
  style,
  children,
  ...rest
}) => (
  <View
    style={[
      {
        width: '100%',
        maxWidth: mw,
        alignSelf: 'center',
        paddingHorizontal: paddingX,
      },
      style,
    ]}
    {...rest}
  >
    {children}
  </View>
);

Container.displayName = 'Container';
