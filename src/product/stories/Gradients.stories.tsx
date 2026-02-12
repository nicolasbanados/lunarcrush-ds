import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { View, Platform } from 'react-native';
import { Text } from '../../primitives/Text';
import { product } from '../../tokens/colors';

const meta = {
  title: 'Product/Gradients',
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const AllGradients: Story = {
  render: () => (
    <View style={{ padding: 48, backgroundColor: product.canvas, minHeight: '100%' as any }}>
      <Text size={36} weight="700" color="#E6E9F0" fontFamily="Figtree">
        Product Gradients
      </Text>
      <Text size={17} color="#828282" fontFamily="Figtree" style={{ marginTop: 8, marginBottom: 40 }}>
        Named gradient styles from the Figma Storm Design System.
      </Text>

      <View style={{ gap: 32 }}>
        {/* Nebula */}
        <View style={{ gap: 8 }}>
          <Text size={18} weight="600" color="#E6E9F0" fontFamily="Figtree">Nebula</Text>
          <Text size={13} color="#828282" fontFamily="Figtree">Deep Space Blue → Lighter Navy — used for card/surface backgrounds</Text>
          <View
            style={[
              {
                height: 120,
                borderRadius: 12,
                justifyContent: 'center',
                alignItems: 'center',
              },
              Platform.OS === 'web'
                ? ({ background: product.gradientNebula } as any)
                : { backgroundColor: '#0F1A2A' },
            ]}
          >
            <Text size={12} color="#828282" fontFamily="Figtree">#0F1A2A → #1F2A3A</Text>
          </View>
          <Text size={11} color="#4F4F4F" fontFamily="Figtree">{product.gradientNebula}</Text>
        </View>

        {/* Cosmic */}
        <View style={{ gap: 8 }}>
          <Text size={18} weight="600" color="#E6E9F0" fontFamily="Figtree">Cosmic</Text>
          <Text size={13} color="#828282" fontFamily="Figtree">Cosmic Purple → Nebula Blue — used for accent highlights, text gradients</Text>
          <View
            style={[
              {
                height: 120,
                borderRadius: 12,
                justifyContent: 'center',
                alignItems: 'center',
              },
              Platform.OS === 'web'
                ? ({ background: product.gradientCosmic } as any)
                : { backgroundColor: '#6E3CF5' },
            ]}
          >
            <Text size={12} color="#FFFFFF" fontFamily="Figtree">#6E3CF5 → #2D9CDB</Text>
          </View>
          <Text size={11} color="#4F4F4F" fontFamily="Figtree">{product.gradientCosmic}</Text>
        </View>

        {/* In Context */}
        <View style={{ gap: 8, marginTop: 24 }}>
          <Text size={18} weight="600" color="#E6E9F0" fontFamily="Figtree">Cosmic Gradient in Context</Text>
          <View style={{ flexDirection: 'row', gap: 16, alignItems: 'center' }}>
            <View
              style={[
                {
                  paddingHorizontal: 32,
                  paddingVertical: 14,
                  borderRadius: 6,
                },
                Platform.OS === 'web'
                  ? ({ background: product.gradientCosmic } as any)
                  : { backgroundColor: '#6E3CF5' },
              ]}
            >
              <Text size={14} weight="600" color="#FFFFFF" fontFamily="Figtree" transform="uppercase">Gradient Button</Text>
            </View>
            <View
              style={[
                {
                  paddingHorizontal: 32,
                  paddingVertical: 14,
                  borderRadius: 6,
                  borderWidth: 1,
                },
                Platform.OS === 'web'
                  ? ({ borderImage: `${product.gradientCosmic} 1`, borderColor: 'transparent' } as any)
                  : { borderColor: '#6E3CF5' },
              ]}
            >
              <Text size={14} weight="600" color="#E6E9F0" fontFamily="Figtree" transform="uppercase">Gradient Border</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  ),
};
