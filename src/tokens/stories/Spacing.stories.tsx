import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { View } from 'react-native';
import { Text } from '../../primitives/Text';
import { Box } from '../../primitives/Box';
import { Divider } from '../../primitives/Divider';
import { marketing } from '../colors';
import { marketingSpacing, productSpacing, sectionSpacing } from '../spacing';

const meta = {
  title: 'Foundations/Spacing',
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const SpacingBar = ({ name, value }: { name: string; value: number }) => (
  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16, marginBottom: 8 }}>
    <View style={{ width: 80 }}>
      <Text size={13} weight="600" color="#FFFFFF" fontFamily="Figtree">{name}</Text>
      <Text size={11} color="#6B7090" fontFamily="Figtree">{value}px</Text>
    </View>
    <View
      style={{
        height: 32,
        width: value,
        backgroundColor: '#6E3CF5',
        borderRadius: 4,
        minWidth: 4,
      }}
    />
  </View>
);

export const MarketingSpacing: Story = {
  render: () => (
    <View style={{ padding: 48, backgroundColor: marketing.canvas, minHeight: '100%' as any }}>
      <Text size={36} weight="700" color="#FFFFFF" fontFamily="Figtree">
        Marketing Spacing
      </Text>
      <Text size={17} color="#6B7090" fontFamily="Figtree" style={{ marginTop: 8, marginBottom: 32 }}>
        Organic spacing derived from Framer landing pages. Not a strict grid — values increase non-linearly.
      </Text>

      <Text size={20} weight="600" color="#FFFFFF" fontFamily="Figtree" style={{ marginBottom: 16 }}>
        Base Scale
      </Text>
      <View style={{ marginBottom: 40 }}>
        {(Object.entries(marketingSpacing) as [string, number][]).map(([name, value]) => (
          <SpacingBar key={name} name={name} value={value} />
        ))}
      </View>

      <Divider />

      <Text size={20} weight="600" color="#FFFFFF" fontFamily="Figtree" style={{ marginTop: 32, marginBottom: 16 }}>
        Section Rhythm
      </Text>
      <Text size={14} color="#6B7090" fontFamily="Figtree" style={{ marginBottom: 24 }}>
        Vertical spacing that creates consistent rhythm between marketing page sections.
      </Text>
      <View style={{ marginBottom: 40 }}>
        {(Object.entries(sectionSpacing) as [string, number][]).map(([name, value]) => (
          <SpacingBar key={name} name={name} value={value} />
        ))}
      </View>

      <Divider />

      <Text size={20} weight="600" color="#FFFFFF" fontFamily="Figtree" style={{ marginTop: 32, marginBottom: 16 }}>
        Visual Example — Section Padding
      </Text>
      <View
        style={{
          borderWidth: 1,
          borderColor: '#6E3CF530',
          borderRadius: 12,
          borderStyle: 'dashed' as any,
          overflow: 'hidden',
        }}
      >
        {/* Top padding indicator */}
        <View style={{ height: 120, backgroundColor: '#6E3CF510', justifyContent: 'center', alignItems: 'center' }}>
          <Text size={12} color="#6E3CF5" fontFamily="Figtree">paddingY: 120px (sectionPadding)</Text>
        </View>
        {/* Content area */}
        <View style={{ backgroundColor: marketing.card, padding: 32, gap: 56, alignItems: 'center' }}>
          <View style={{ backgroundColor: '#6EC6F815', paddingHorizontal: 16, paddingVertical: 6, borderRadius: 9999 }}>
            <Text size={12} weight="600" color="#6EC6F8" fontFamily="Figtree">BADGE</Text>
          </View>
          <View
            style={{
              height: 1,
              width: 56,
              backgroundColor: '#6EC6F830',
              position: 'absolute',
              top: 44,
              transform: [{ rotate: '90deg' }] as any,
            }}
          />
          <Text size={14} color="#6B7090" fontFamily="Figtree" align="center">
            gap: 56px{'\n'}(sectionGap between elements)
          </Text>
          <Text size={24} weight="500" color="#FFFFFF" fontFamily="Butler">Section Heading</Text>
        </View>
        {/* Bottom padding indicator */}
        <View style={{ height: 120, backgroundColor: '#6E3CF510', justifyContent: 'center', alignItems: 'center' }}>
          <Text size={12} color="#6E3CF5" fontFamily="Figtree">paddingY: 120px (sectionPadding)</Text>
        </View>
      </View>
    </View>
  ),
};

export const ProductSpacing: Story = {
  parameters: {
    backgrounds: { default: 'Product Canvas' },
  },
  render: () => (
    <View style={{ padding: 48, backgroundColor: '#0F1A2A', minHeight: '100%' as any }}>
      <Text size={36} weight="700" color="#E6E9F0" fontFamily="Figtree">
        Product Spacing
      </Text>
      <Text size={17} color="#828282" fontFamily="Figtree" style={{ marginTop: 8, marginBottom: 32 }}>
        Strict 8px grid — all values are multiples of the base unit.
      </Text>

      <View style={{ marginBottom: 32 }}>
        {(Object.entries(productSpacing) as [string, number][]).map(([name, value]) => (
          <View key={name} style={{ flexDirection: 'row', alignItems: 'center', gap: 16, marginBottom: 8 }}>
            <View style={{ width: 80 }}>
              <Text size={13} weight="600" color="#E6E9F0" fontFamily="Figtree">{name}</Text>
              <Text size={11} color="#828282" fontFamily="Figtree">
                {value}px {name !== 'unit' ? `(${value / 8}x)` : '(base)'}
              </Text>
            </View>
            <View
              style={{
                height: 32,
                width: value * (name === 'unit' ? 1 : 1),
                backgroundColor: '#13F3C9',
                borderRadius: 4,
                minWidth: 4,
              }}
            />
          </View>
        ))}
      </View>

      <Divider color="#333333" />

      <Text size={20} weight="600" color="#E6E9F0" fontFamily="Figtree" style={{ marginTop: 32, marginBottom: 16 }}>
        8px Grid Visual
      </Text>
      <View style={{ flexDirection: 'row', gap: 2 }}>
        {Array.from({ length: 16 }).map((_, i) => (
          <View
            key={i}
            style={{
              width: 8,
              height: 120,
              backgroundColor: i % 2 === 0 ? '#13F3C910' : '#13F3C906',
            }}
          />
        ))}
      </View>
      <Text size={12} color="#828282" fontFamily="Figtree" style={{ marginTop: 8 }}>
        Each column = 8px (1 unit). Product spacing snaps to this grid.
      </Text>
    </View>
  ),
};
