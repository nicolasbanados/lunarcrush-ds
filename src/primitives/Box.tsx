import React from 'react';
import { View, type ViewStyle, type ViewProps } from 'react-native';

export interface BoxProps extends ViewProps {
  direction?: ViewStyle['flexDirection'];
  align?: ViewStyle['alignItems'];
  justify?: ViewStyle['justifyContent'];
  wrap?: ViewStyle['flexWrap'];
  gap?: number;
  padding?: number;
  paddingX?: number;
  paddingY?: number;
  flex?: number;
  bg?: string;
  borderRadius?: number;
  borderWidth?: number;
  borderColor?: string;
  width?: ViewStyle['width'];
  height?: ViewStyle['height'];
  maxWidth?: number;
  minHeight?: number;
  overflow?: ViewStyle['overflow'];
  position?: ViewStyle['position'];
  top?: number;
  bottom?: number;
  left?: number;
  right?: number;
  zIndex?: number;
  opacity?: number;
}

export const Box = React.forwardRef<View, BoxProps>(
  (
    {
      direction,
      align,
      justify,
      wrap,
      gap,
      padding,
      paddingX,
      paddingY,
      flex,
      bg,
      borderRadius,
      borderWidth,
      borderColor,
      width,
      height,
      maxWidth,
      minHeight,
      overflow,
      position,
      top,
      bottom,
      left,
      right,
      zIndex,
      opacity,
      style,
      ...rest
    },
    ref,
  ) => {
    const boxStyle: ViewStyle = {
      ...(direction && { flexDirection: direction }),
      ...(align && { alignItems: align }),
      ...(justify && { justifyContent: justify }),
      ...(wrap && { flexWrap: wrap }),
      ...(gap !== undefined && { gap }),
      ...(padding !== undefined && { padding }),
      ...(paddingX !== undefined && {
        paddingHorizontal: paddingX,
      }),
      ...(paddingY !== undefined && {
        paddingVertical: paddingY,
      }),
      ...(flex !== undefined && { flex }),
      ...(bg && { backgroundColor: bg }),
      ...(borderRadius !== undefined && { borderRadius }),
      ...(borderWidth !== undefined && { borderWidth }),
      ...(borderColor && { borderColor }),
      ...(width !== undefined && { width }),
      ...(height !== undefined && { height }),
      ...(maxWidth !== undefined && { maxWidth }),
      ...(minHeight !== undefined && { minHeight }),
      ...(overflow && { overflow }),
      ...(position && { position }),
      ...(top !== undefined && { top }),
      ...(bottom !== undefined && { bottom }),
      ...(left !== undefined && { left }),
      ...(right !== undefined && { right }),
      ...(zIndex !== undefined && { zIndex }),
      ...(opacity !== undefined && { opacity }),
    };

    return <View ref={ref} style={[boxStyle, style]} {...rest} />;
  },
);

Box.displayName = 'Box';
