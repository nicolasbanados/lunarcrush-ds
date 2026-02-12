import React from 'react';
import {
  Pressable as RNPressable,
  type PressableProps as RNPressableProps,
  type ViewStyle,
} from 'react-native';

export interface PressableProps extends RNPressableProps {
  bg?: string;
  borderRadius?: number;
  padding?: number;
  paddingX?: number;
  paddingY?: number;
  align?: ViewStyle['alignItems'];
  justify?: ViewStyle['justifyContent'];
  direction?: ViewStyle['flexDirection'];
  gap?: number;
  flex?: number;
  width?: ViewStyle['width'];
  height?: ViewStyle['height'];
  borderWidth?: number;
  borderColor?: string;
}

export const Pressable = React.forwardRef<React.ElementRef<typeof RNPressable>, PressableProps>(
  (
    {
      bg,
      borderRadius,
      padding,
      paddingX,
      paddingY,
      align,
      justify,
      direction,
      gap,
      flex,
      width,
      height,
      borderWidth,
      borderColor,
      style,
      ...rest
    },
    ref,
  ) => {
    const baseStyle: ViewStyle = {
      ...(bg && { backgroundColor: bg }),
      ...(borderRadius !== undefined && { borderRadius }),
      ...(padding !== undefined && { padding }),
      ...(paddingX !== undefined && { paddingHorizontal: paddingX }),
      ...(paddingY !== undefined && { paddingVertical: paddingY }),
      ...(align && { alignItems: align }),
      ...(justify && { justifyContent: justify }),
      ...(direction && { flexDirection: direction }),
      ...(gap !== undefined && { gap }),
      ...(flex !== undefined && { flex }),
      ...(width !== undefined && { width }),
      ...(height !== undefined && { height }),
      ...(borderWidth !== undefined && { borderWidth }),
      ...(borderColor && { borderColor }),
    };

    return (
      <RNPressable
        ref={ref}
        style={(state) => [
          baseStyle,
          typeof style === 'function' ? style(state) : style,
        ]}
        {...rest}
      />
    );
  },
);

Pressable.displayName = 'Pressable';
