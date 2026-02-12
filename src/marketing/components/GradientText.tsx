import React from 'react';
import { Text as RNText, Platform, type TextStyle, type TextProps } from 'react-native';

export interface GradientTextProps extends TextProps {
  /** Font size (default: 72 for hero) */
  size?: number;
  /** Font family (default: Butler) */
  fontFamily?: string;
  /** Font weight (default: 300) */
  weight?: TextStyle['fontWeight'];
  /** Line height multiplier */
  lineHeight?: number;
  /** Letter spacing */
  letterSpacing?: number;
  /** Start color (default: purple) */
  from?: string;
  /** End color (default: cyan) */
  to?: string;
}

/**
 * Text with a purple-to-cyan gradient.
 * On web: uses backgroundClip for true gradient text.
 * On native: falls back to the `from` color as solid.
 */
export const GradientText: React.FC<GradientTextProps> = ({
  size = 72,
  fontFamily = 'Butler',
  weight = '300',
  lineHeight,
  letterSpacing = -1,
  from = '#6E3CF5',
  to = '#6EC6F8',
  style,
  children,
  ...rest
}) => {
  const computedLineHeight = lineHeight
    ? size * lineHeight
    : size * 1.1;

  const baseStyle: TextStyle = {
    fontSize: size,
    fontFamily,
    fontWeight: weight,
    lineHeight: computedLineHeight,
    letterSpacing,
  };

  if (Platform.OS === 'web') {
    return (
      <RNText
        style={[
          baseStyle,
          {
            // @ts-expect-error — web-only CSS properties via react-native-web
            backgroundImage: `linear-gradient(90deg, ${from}, ${to})`,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          },
          style,
        ]}
        {...rest}
      >
        {children}
      </RNText>
    );
  }

  // Native fallback: solid purple
  return (
    <RNText
      style={[baseStyle, { color: from }, style]}
      {...rest}
    >
      {children}
    </RNText>
  );
};

GradientText.displayName = 'GradientText';
