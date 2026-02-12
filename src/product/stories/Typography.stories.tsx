import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { View } from 'react-native';
import { Text } from '../../primitives/Text';
import { product } from '../../tokens/colors';
import { productTypeScale, fonts } from '../../tokens/typography';

const meta = {
  title: 'Product/Typography',
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const TypeScale: Story = {
  render: () => (
    <View style={{ padding: 48, backgroundColor: product.canvas, minHeight: '100%' as any }}>
      <Text size={36} weight="700" color="#E6E9F0" fontFamily="Figtree">
        Product Type Scale
      </Text>
      <Text size={17} color="#828282" fontFamily="Figtree" style={{ marginTop: 8, marginBottom: 40 }}>
        Fakt + Fakt TT + Roboto Mono — Source: Figma Storm Design System
      </Text>

      <View style={{ gap: 24 }}>
        {(Object.entries(productTypeScale) as [string, (typeof productTypeScale)[keyof typeof productTypeScale]][]).map(
          ([name, scale]) => (
            <View key={name} style={{ gap: 6 }}>
              <View style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}>
                <View
                  style={{
                    backgroundColor: '#6E3CF520',
                    paddingHorizontal: 8,
                    paddingVertical: 2,
                    borderRadius: 4,
                  }}
                >
                  <Text size={11} weight="600" color="#6E3CF5" fontFamily="Figtree">
                    {name}
                  </Text>
                </View>
                <Text size={11} color="#4F4F4F" fontFamily="Figtree">
                  {scale.fontSize}px · {scale.fontFamily} · w{scale.fontWeight} · lh {scale.lineHeight}px · ls {scale.letterSpacing}
                </Text>
              </View>
              <Text
                size={scale.fontSize}
                weight={scale.fontWeight as any}
                color="#E6E9F0"
                fontFamily="Figtree"
                letterSpacing={scale.letterSpacing}
              >
                {name === 'code' ? 'const score = getGalaxyScore();' : 'LunarCrush Social Intelligence'}
              </Text>
              <View style={{ height: 1, backgroundColor: '#333333', marginTop: 8 }} />
            </View>
          ),
        )}
      </View>
    </View>
  ),
};

export const FontFamilies: Story = {
  render: () => (
    <View style={{ padding: 48, backgroundColor: product.canvas, minHeight: '100%' as any }}>
      <Text size={36} weight="700" color="#E6E9F0" fontFamily="Figtree">
        Product Fonts
      </Text>
      <Text size={17} color="#828282" fontFamily="Figtree" style={{ marginTop: 8, marginBottom: 40 }}>
        Three font families from the Storm Design System.
      </Text>

      <View style={{ gap: 40 }}>
        {[
          {
            family: fonts.product.bold,
            label: 'Fakt (Semibold)',
            desc: 'Used for Display, H1, Body Large Bold — weight 600',
            sample: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ 0123456789',
          },
          {
            family: fonts.product.body,
            label: 'Fakt TT (Regular/Medium)',
            desc: 'Used for H2-H4, Body, Caption, Small, XSmall — weights 400/500',
            sample: 'The quick brown fox jumps over the lazy dog',
          },
          {
            family: fonts.product.mono,
            label: 'Roboto Mono',
            desc: 'Used for Code blocks — weight 400',
            sample: 'const data = await fetch("/api/v2/coins");',
          },
        ].map((item) => (
          <View key={item.family} style={{ gap: 8 }}>
            <Text size={14} weight="600" color="#6E3CF5" fontFamily="Figtree">{item.label}</Text>
            <Text size={12} color="#828282" fontFamily="Figtree">{item.desc}</Text>
            <View
              style={{
                backgroundColor: '#050A14',
                padding: 24,
                borderRadius: 12,
                borderWidth: 1,
                borderColor: '#333333',
                marginTop: 4,
              }}
            >
              <Text size={24} color="#E6E9F0" fontFamily="Figtree">{item.sample}</Text>
            </View>
            <Text size={11} color="#4F4F4F" fontFamily="Figtree">font-family: {item.family}</Text>
          </View>
        ))}
      </View>
    </View>
  ),
};
