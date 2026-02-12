import React from 'react';
import { View } from 'react-native';
import { Text } from '../../primitives/Text';
import { Button } from './Button';
import { Card } from './Card';
import { Divider } from '../../primitives/Divider';
import { brand, marketing } from '../../tokens/colors';

export interface PricingFeature {
  title: string;
  description: string;
}

export interface PricingCardProps {
  /** Plan name */
  name: string;
  /** Plan description */
  description: string;
  /** Price display (e.g. "$72") or null for custom */
  price?: string;
  /** Price suffix (e.g. "/month") */
  priceSuffix?: string;
  /** Custom price label (e.g. "Contact Sales") for enterprise */
  priceLabel?: string;
  /** CTA button label */
  ctaLabel: string;
  /** CTA press handler */
  onCtaPress?: () => void;
  /** Feature list */
  features: PricingFeature[];
  /** Accent color for plan name */
  accentColor?: string;
}

/**
 * Pricing tier card matching the marketing pricing section.
 */
export const PricingCard: React.FC<PricingCardProps> = ({
  name,
  description,
  price,
  priceSuffix = '/month',
  priceLabel,
  ctaLabel,
  onCtaPress,
  features,
  accentColor = brand.green,
}) => (
  <Card gap={24} style={{ flex: 1 }}>
    <Text
      size={20}
      weight="600"
      color={accentColor}
      fontFamily="Figtree"
    >
      {name}
    </Text>
    <Text
      size={14}
      color={marketing.textMuted}
      fontFamily="Figtree"
      lineHeight={14 * 1.6}
    >
      {description}
    </Text>
    <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 4 }}>
      <Text
        size={36}
        weight="600"
        color={marketing.textHeading}
        fontFamily="Figtree"
      >
        {price ?? priceLabel ?? name}
      </Text>
      {price && (
        <Text
          size={14}
          color={marketing.textMuted}
          fontFamily="Figtree"
        >
          {priceSuffix}
        </Text>
      )}
    </View>
    <Button
      label={ctaLabel}
      variant="small"
      onPress={onCtaPress}
    />
    <Divider />
    <View style={{ gap: 20 }}>
      {features.map((feat) => (
        <View key={feat.title}>
          <Text
            size={15}
            weight="600"
            color={marketing.textHeading}
            fontFamily="Figtree"
          >
            {feat.title}
          </Text>
          <Text
            size={12}
            color={marketing.textMuted}
            fontFamily="Figtree"
            style={{ marginTop: 4 }}
          >
            {feat.description}
          </Text>
        </View>
      ))}
    </View>
  </Card>
);

PricingCard.displayName = 'PricingCard';
