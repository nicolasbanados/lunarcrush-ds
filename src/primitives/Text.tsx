import React from 'react';
import { Text as RNText, type TextStyle, type TextProps as RNTextProps } from 'react-native';

export interface TextProps extends RNTextProps {
  size?: number;
  color?: string;
  fontFamily?: string;
  weight?: TextStyle['fontWeight'];
  align?: TextStyle['textAlign'];
  lineHeight?: number;
  letterSpacing?: number;
  transform?: TextStyle['textTransform'];
  decoration?: TextStyle['textDecorationLine'];
  opacity?: number;
}

export const Text = React.forwardRef<RNText, TextProps>(
  (
    {
      size,
      color,
      fontFamily,
      weight,
      align,
      lineHeight,
      letterSpacing,
      transform,
      decoration,
      opacity,
      style,
      ...rest
    },
    ref,
  ) => {
    const textStyle: TextStyle = {
      ...(size !== undefined && { fontSize: size }),
      ...(color && { color }),
      ...(fontFamily && { fontFamily }),
      ...(weight && { fontWeight: weight }),
      ...(align && { textAlign: align }),
      ...(lineHeight !== undefined && { lineHeight }),
      ...(letterSpacing !== undefined && { letterSpacing }),
      ...(transform && { textTransform: transform }),
      ...(decoration && { textDecorationLine: decoration }),
      ...(opacity !== undefined && { opacity }),
    };

    return <RNText ref={ref} style={[textStyle, style]} {...rest} />;
  },
);

Text.displayName = 'Text';
