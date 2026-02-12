import React from 'react';
import { View } from 'react-native';
import { Text } from '../../primitives/Text';
import { GradientText } from './GradientText';
import { Button } from './Button';
import { SectionBadge } from './SectionBadge';
import { marketing } from '../../tokens/colors';

export interface HeroProps {
  /** First headline line (Figtree semibold white) */
  headlineSans: string;
  /** Second headline line (Butler gradient) */
  headlineSerif: string;
  /** Description text below headline */
  description: string;
  /** Optional badge above headline */
  badge?: {
    label: string;
    icon?: React.ReactNode;
  };
  /** Primary CTA config */
  primaryCta?: {
    label: string;
    onPress?: () => void;
    icon?: React.ReactNode;
  };
  /** Secondary CTA config */
  secondaryCta?: {
    label: string;
    onPress?: () => void;
  };
  /** Content below CTAs (e.g. TrustedBy) */
  footer?: React.ReactNode;
}

/**
 * Split headline hero section.
 * Line 1: Figtree semibold 72px white
 * Line 2: Butler 72px gradient (purple→cyan)
 * Description + dual CTA buttons.
 */
export const Hero: React.FC<HeroProps> = ({
  headlineSans,
  headlineSerif,
  description,
  badge,
  primaryCta,
  secondaryCta,
  footer,
}) => (
  <View
    style={{
      alignItems: 'center',
      paddingHorizontal: 80,
      paddingTop: 96,
      paddingBottom: 80,
      gap: 32,
    }}
  >
    {badge && (
      <SectionBadge label={badge.label} icon={badge.icon} />
    )}
    <Text
      size={72}
      weight="600"
      color={marketing.textHeading}
      fontFamily="Figtree"
      letterSpacing={-1}
      lineHeight={72 * 1.1}
      align="center"
    >
      {headlineSans}
    </Text>
    <GradientText
      size={72}
      fontFamily="Butler"
      weight="300"
      letterSpacing={-1}
      lineHeight={1.1}
      style={{ textAlign: 'center' }}
    >
      {headlineSerif}
    </GradientText>
    <Text
      size={18}
      color={marketing.textMuted}
      fontFamily="Figtree"
      lineHeight={18 * 1.6}
      align="center"
      style={{ maxWidth: 576 }}
    >
      {description}
    </Text>
    {(primaryCta || secondaryCta) && (
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16, marginTop: 8 }}>
        {primaryCta && (
          <Button
            label={primaryCta.label}
            variant="primary"
            onPress={primaryCta.onPress}
            icon={primaryCta.icon}
          />
        )}
        {secondaryCta && (
          <Button
            label={secondaryCta.label}
            variant="secondary"
            onPress={secondaryCta.onPress}
          />
        )}
      </View>
    )}
    {footer}
  </View>
);

Hero.displayName = 'Hero';
