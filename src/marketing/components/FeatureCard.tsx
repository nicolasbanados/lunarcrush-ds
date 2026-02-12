import React from 'react';
import { View, Platform } from 'react-native';
import { Text } from '../../primitives/Text';
import { Pressable } from '../../primitives/Pressable';
import { Card } from './Card';
import { DotGrid } from './DotGrid';
import { brand, marketing } from '../../tokens/colors';
import { radii } from '../../tokens/radii';

export interface FeatureCardProps {
  /** Card title */
  title: string;
  /** Card description */
  description: string;
  /** Icon node rendered inside a tinted box */
  icon?: React.ReactNode;
  /** Icon box tint color (default: purpleTint) */
  iconTint?: string;
  /** Accent color for buttons and dot grid (default: brand.purple) */
  accentColor?: string;
  /** Secondary button label (default: "Preview") */
  previewLabel?: string;
  /** Secondary button press handler — navigates to product */
  onPreviewPress?: () => void;
  /** Tertiary link label (default: "Learn more") */
  linkLabel?: string;
  /** Tertiary link press handler */
  onLinkPress?: () => void;
  /** Hide the animated dot grid background (default: false) */
  hideDotGrid?: boolean;
  /** Hover border color (web only, pass as style override) */
  hoverBorderColor?: string;
}

const transition = Platform.select({
  web: { transitionProperty: 'background-color, border-color, opacity', transitionDuration: '200ms', transitionTimingFunction: 'ease' } as any,
  default: {},
});

/**
 * Feature card with icon box, title, description, and up to two action buttons.
 * Includes an animated dot grid background that uses the accent color.
 *
 * - **Preview** (secondary) — bordered pill button, navigates to the product.
 * - **Learn more** (tertiary) — text-only uppercase link.
 */
export const FeatureCard: React.FC<FeatureCardProps> = ({
  title,
  description,
  icon,
  iconTint = marketing.purpleTint,
  accentColor = brand.purple,
  previewLabel = 'Preview',
  onPreviewPress,
  linkLabel = 'Learn more',
  onLinkPress,
  hideDotGrid = false,
}) => {
  const hasActions = onPreviewPress || onLinkPress;

  return (
    <Card
      style={{
        flex: 1,
        position: 'relative' as any,
        overflow: 'hidden' as any,
      }}
    >
      {/* Animated dot grid background */}
      {!hideDotGrid && (
        <DotGrid color={`${accentColor}55`} />
      )}

      {/* Card content — sits above the dot grid */}
      <View style={{ zIndex: 1, gap: 20 }}>
        {icon && (
          <View
            style={{
              width: 48,
              height: 48,
              borderRadius: 12,
              backgroundColor: iconTint,
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            {icon}
          </View>
        )}
        <Text
          size={18}
          weight="600"
          color={marketing.textHeading}
          fontFamily="Figtree"
        >
          {title}
        </Text>
        <Text
          size={14}
          color={marketing.textMuted}
          fontFamily="Figtree"
          lineHeight={14 * 1.6}
        >
          {description}
        </Text>

        {hasActions && (
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16, marginTop: 'auto' as any }}>
            {/* Secondary — bordered pill */}
            {onPreviewPress && (
              <Pressable
                onPress={onPreviewPress}
                style={({ hovered }: any) => [
                  {
                    borderWidth: 1,
                    borderColor: accentColor,
                    borderRadius: radii.lg,
                    paddingHorizontal: 20,
                    paddingVertical: 8,
                    ...transition,
                  },
                  hovered && {
                    backgroundColor: `${accentColor}14`,
                  },
                ]}
              >
                <Text
                  size={12}
                  weight="600"
                  color={accentColor}
                  fontFamily="Figtree"
                  style={{ textTransform: 'uppercase', letterSpacing: 0.5 }}
                >
                  {previewLabel}
                </Text>
              </Pressable>
            )}

            {/* Tertiary — text-only link */}
            {onLinkPress && (
              <Pressable
                onPress={onLinkPress}
                style={({ hovered }: any) => [
                  { ...transition },
                  hovered && { opacity: 0.8 },
                ]}
              >
                {({ hovered }: any) => (
                  <Text
                    size={12}
                    weight="600"
                    color={hovered ? marketing.textBody : marketing.textMuted}
                    fontFamily="Figtree"
                    style={{ textTransform: 'uppercase', letterSpacing: 0.5 }}
                  >
                    {linkLabel}
                  </Text>
                )}
              </Pressable>
            )}
          </View>
        )}
      </View>
    </Card>
  );
};

FeatureCard.displayName = 'FeatureCard';
