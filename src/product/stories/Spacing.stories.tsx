import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { View } from 'react-native';
import { Text } from '../../primitives/Text';
import { Divider } from '../../primitives/Divider';
import { product } from '../../tokens/colors';
import { productSpacing, productButtonSizes } from '../../tokens/spacing';

const meta = {
  title: 'Product/Spacing',
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Grid8px: Story = {
  render: () => (
    <View style={{ padding: 48, backgroundColor: product.canvas, minHeight: '100%' as any }}>
      <Text size={36} weight="700" color="#E6E9F0" fontFamily="Figtree">
        Product Spacing
      </Text>
      <Text size={17} color="#828282" fontFamily="Figtree" style={{ marginTop: 8, marginBottom: 32 }}>
        Strict 8px grid — all values snap to multiples of the base unit.
      </Text>

      <View style={{ marginBottom: 40 }}>
        {(Object.entries(productSpacing) as [string, number][]).map(([name, value]) => (
          <View key={name} style={{ flexDirection: 'row', alignItems: 'center', gap: 16, marginBottom: 10 }}>
            <View style={{ width: 80 }}>
              <Text size={13} weight="600" color="#E6E9F0" fontFamily="Figtree">{name}</Text>
              <Text size={11} color="#828282" fontFamily="Figtree">
                {value}px {name !== 'unit' ? `(${value / 8}×)` : '(base)'}
              </Text>
            </View>
            <View style={{ height: 28, width: value, backgroundColor: '#6E3CF5', borderRadius: 4, minWidth: 4 }} />
          </View>
        ))}
      </View>

      <Divider color="#333333" />

      <Text size={22} weight="600" color="#E6E9F0" fontFamily="Figtree" style={{ marginTop: 32, marginBottom: 16 }}>
        8px Grid Visual
      </Text>
      <View style={{ flexDirection: 'row', gap: 1 }}>
        {Array.from({ length: 20 }).map((_, i) => (
          <View
            key={i}
            style={{
              width: 8,
              height: 100,
              backgroundColor: i % 2 === 0 ? '#6E3CF518' : '#6E3CF508',
            }}
          />
        ))}
      </View>
      <Text size={12} color="#828282" fontFamily="Figtree" style={{ marginTop: 8 }}>
        Each column = 8px (1 unit). All product spacing snaps to this grid.
      </Text>

      <Divider color="#333333" />

      <Text size={22} weight="600" color="#E6E9F0" fontFamily="Figtree" style={{ marginTop: 32, marginBottom: 16 }}>
        Button Sizes (from Figma)
      </Text>
      <Text size={14} color="#828282" fontFamily="Figtree" style={{ marginBottom: 24 }}>
        Three button sizes with padding, height, icon size, and radius.
      </Text>

      <View style={{ gap: 16 }}>
        {(Object.entries(productButtonSizes) as [string, (typeof productButtonSizes)[keyof typeof productButtonSizes]][]).map(
          ([size, spec]) => (
            <View key={size} style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
              <View style={{ width: 40 }}>
                <Text size={14} weight="600" color="#E6E9F0" fontFamily="Figtree">{size}</Text>
              </View>
              <View
                style={{
                  height: spec.height,
                  paddingHorizontal: spec.paddingX,
                  borderRadius: spec.radius,
                  backgroundColor: '#6E3CF5',
                  justifyContent: 'center',
                }}
              >
                <Text size={14} weight="600" color="#FFFFFF" fontFamily="Figtree" transform="uppercase">Button</Text>
              </View>
              <Text size={12} color="#828282" fontFamily="Figtree">
                h={spec.height} px={spec.paddingX} py={spec.paddingY} icon={spec.iconSize} r={spec.radius} gap={spec.gap}
              </Text>
            </View>
          ),
        )}
      </View>
    </View>
  ),
};
