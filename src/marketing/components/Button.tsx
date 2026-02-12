import React from 'react';
import { Pressable, type ViewStyle, type TextStyle, Platform } from 'react-native';
import { Text } from '../../primitives/Text';
import { brand, marketing } from '../../tokens/colors';
import { radii } from '../../tokens/radii';
import { shadows } from '../../tokens/shadows';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'small';

export interface ButtonProps {
  label: string;
  variant?: ButtonVariant;
  onPress?: () => void;
  icon?: React.ReactNode;
  disabled?: boolean;
}

const transition = Platform.select({
  web: { transitionProperty: 'background-color, border-color, box-shadow, opacity', transitionDuration: '200ms', transitionTimingFunction: 'ease' } as any,
  default: {},
});

const variantStyles: Record<ButtonVariant, { container: ViewStyle; text: TextStyle; hover: ViewStyle }> = {
  primary: {
    container: {
      backgroundColor: brand.purple,
      paddingHorizontal: 36,
      paddingVertical: 16,
      borderRadius: radii.md,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 10,
      ...Platform.select({
        web: { boxShadow: shadows.purpleGlow } as any,
        default: {},
      }),
      ...transition,
    },
    text: {
      color: brand.white,
      fontFamily: 'Figtree',
      fontWeight: '600',
      fontSize: 16,
      textTransform: 'uppercase',
    },
    hover: {
      backgroundColor: brand.purpleHover,
      ...Platform.select({
        web: { boxShadow: shadows.purpleGlowLg } as any,
        default: {},
      }),
    },
  },
  secondary: {
    container: {
      borderWidth: 1,
      borderColor: marketing.surface,
      paddingHorizontal: 36,
      paddingVertical: 16,
      borderRadius: radii.md,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 10,
      ...transition,
    },
    text: {
      color: marketing.textBody,
      fontFamily: 'Figtree',
      fontWeight: '500',
      fontSize: 16,
      textTransform: 'uppercase',
    },
    hover: {
      borderColor: marketing.textMuted,
      backgroundColor: `${marketing.surface}80`,
    },
  },
  outline: {
    container: {
      borderWidth: 1,
      borderColor: brand.purple,
      paddingHorizontal: 36,
      paddingVertical: 16,
      borderRadius: radii.md,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 10,
      ...transition,
    },
    text: {
      color: marketing.textBody,
      fontFamily: 'Figtree',
      fontWeight: '500',
      fontSize: 17,
      textTransform: 'uppercase',
    },
    hover: {
      borderColor: brand.purpleHover,
      backgroundColor: `${brand.purple}14`,
    },
  },
  small: {
    container: {
      backgroundColor: brand.purple,
      paddingHorizontal: 24,
      paddingVertical: 12,
      borderRadius: radii.lg,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      ...transition,
    },
    text: {
      color: brand.white,
      fontFamily: 'Figtree',
      fontWeight: '600',
      fontSize: 14,
      textTransform: 'uppercase',
    },
    hover: {
      backgroundColor: brand.purpleHover,
    },
  },
};

export const Button: React.FC<ButtonProps> = ({
  label,
  variant = 'primary',
  onPress,
  icon,
  disabled,
}) => {
  const styles = variantStyles[variant];
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed, hovered }: any) => [
        styles.container,
        hovered && styles.hover,
        pressed && { opacity: 0.9 },
        disabled && { opacity: 0.5 },
      ]}
    >
      <Text style={styles.text}>{label}</Text>
      {icon}
    </Pressable>
  );
};

Button.displayName = 'Button';
