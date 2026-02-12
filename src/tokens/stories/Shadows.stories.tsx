import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { View, Platform } from 'react-native';
import { Text } from '../../primitives/Text';
import { marketing, brand } from '../colors';
import { shadows } from '../shadows';

const meta = {
  title: 'Foundations/Shadows',
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const ShadowDemo = ({
  name,
  shadow,
  description,
}: {
  name: string;
  shadow: string;
  description: string;
}) => (
  <View style={{ alignItems: 'center', gap: 12, width: 220 }}>
    <View
      style={[
        {
          width: 160,
          height: 80,
          borderRadius: 12,
          backgroundColor: marketing.card,
          borderWidth: 1,
          borderColor: marketing.border,
          justifyContent: 'center',
          alignItems: 'center',
        },
        Platform.OS === 'web'
          ? ({ boxShadow: shadow } as any)
          : {},
      ]}
    >
      <Text size={12} color={marketing.textMuted} fontFamily="Figtree">Preview</Text>
    </View>
    <Text size={13} weight="600" color="#FFFFFF" fontFamily="Figtree">{name}</Text>
    <Text size={11} color="#6B7090" fontFamily="Figtree" align="center">{description}</Text>
    <Text size={10} color={marketing.textSubtle} fontFamily="Figtree" align="center" style={{ maxWidth: 200 }}>
      {shadow}
    </Text>
  </View>
);

export const AllShadows: Story = {
  render: () => (
    <View style={{ padding: 48, backgroundColor: marketing.canvas, minHeight: '100%' as any }}>
      <Text size={36} weight="700" color="#FFFFFF" fontFamily="Figtree">
        Shadows & Glows
      </Text>
      <Text size={17} color="#6B7090" fontFamily="Figtree" style={{ marginTop: 8, marginBottom: 40 }}>
        Purple glow effects from Framer CTAs, plus card and dropdown elevation shadows.
      </Text>

      <View style={{ flexDirection: 'row', gap: 32, flexWrap: 'wrap' }}>
        <ShadowDemo
          name="purpleGlow"
          shadow={shadows.purpleGlow}
          description="Primary CTA buttons"
        />
        <ShadowDemo
          name="purpleGlowLg"
          shadow={shadows.purpleGlowLg}
          description="Large CTA emphasis"
        />
        <ShadowDemo
          name="purpleDot"
          shadow={shadows.purpleDot}
          description="Status indicator dot"
        />
        <ShadowDemo
          name="card"
          shadow={shadows.card}
          description="Card elevation"
        />
        <ShadowDemo
          name="dropdown"
          shadow={shadows.dropdown}
          description="Dropdown/popover"
        />
        <ShadowDemo
          name="enterpriseCard"
          shadow={shadows.enterpriseCard}
          description="Enterprise multi-layer"
        />
        <ShadowDemo
          name="cardInner"
          shadow={shadows.cardInner}
          description="Inner highlight / glass"
        />
      </View>

      <View style={{ marginTop: 56 }}>
        <Text size={20} weight="600" color="#FFFFFF" fontFamily="Figtree" style={{ marginBottom: 16 }}>
          Button Glow in Context
        </Text>
        <View style={{ flexDirection: 'row', gap: 24, alignItems: 'center' }}>
          <View
            style={[
              {
                backgroundColor: brand.purple,
                paddingHorizontal: 36,
                paddingVertical: 16,
                borderRadius: 10,
              },
              Platform.OS === 'web'
                ? ({ boxShadow: shadows.purpleGlow } as any)
                : {},
            ]}
          >
            <Text size={16} weight="600" color="#FFFFFF" fontFamily="Figtree" transform="uppercase">
              Get Started Free
            </Text>
          </View>
          <View
            style={{
              borderWidth: 1,
              borderColor: marketing.surface,
              paddingHorizontal: 36,
              paddingVertical: 16,
              borderRadius: 10,
            }}
          >
            <Text size={16} weight="500" color={marketing.textBody} fontFamily="Figtree" transform="uppercase">
              View Products
            </Text>
          </View>
        </View>
        <Text size={12} color={marketing.textSubtle} fontFamily="Figtree" style={{ marginTop: 12 }}>
          Primary button has purpleGlow shadow; secondary has no shadow (border only).
        </Text>
      </View>
    </View>
  ),
};
