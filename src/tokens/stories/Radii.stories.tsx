import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { View } from 'react-native';
import { Text } from '../../primitives/Text';
import { marketing, brand } from '../colors';
import { radii } from '../radii';

const meta = {
  title: 'Foundations/Radii',
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const BorderRadius: Story = {
  render: () => (
    <View style={{ padding: 48, backgroundColor: marketing.canvas, minHeight: '100%' as any }}>
      <Text size={36} weight="700" color="#FFFFFF" fontFamily="Figtree">
        Border Radius
      </Text>
      <Text size={17} color="#6B7090" fontFamily="Figtree" style={{ marginTop: 8, marginBottom: 32 }}>
        Shared radius tokens used across marketing and product.
      </Text>

      <View style={{ flexDirection: 'row', gap: 32, flexWrap: 'wrap' }}>
        {(Object.entries(radii) as [string, number][]).map(([name, value]) => (
          <View key={name} style={{ alignItems: 'center', gap: 12 }}>
            <View
              style={{
                width: name === 'full' ? 80 : 80,
                height: 80,
                borderRadius: value,
                backgroundColor: marketing.card,
                borderWidth: 2,
                borderColor: brand.purple,
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <Text size={14} weight="600" color="#FFFFFF" fontFamily="Figtree">
                {value === 9999 ? '∞' : `${value}`}
              </Text>
            </View>
            <Text size={13} weight="600" color="#FFFFFF" fontFamily="Figtree">{name}</Text>
            <Text size={11} color="#6B7090" fontFamily="Figtree">{value}px</Text>
          </View>
        ))}
      </View>

      <Text size={20} weight="600" color="#FFFFFF" fontFamily="Figtree" style={{ marginTop: 48, marginBottom: 16 }}>
        Usage in Components
      </Text>

      <View style={{ gap: 16 }}>
        {[
          { name: 'xs (6px)', token: 'xs', usage: 'Framer nav items, small cards', radius: radii.xs },
          { name: 'sm (8px)', token: 'sm', usage: 'Icons, small elements, nav CTA', radius: radii.sm },
          { name: 'md (10px)', token: 'md', usage: 'Buttons (primary, secondary, outline)', radius: radii.md },
          { name: 'lg (12px)', token: 'lg', usage: 'Small button variant, icon boxes, dropdowns', radius: radii.lg },
          { name: 'xl (16px)', token: 'xl', usage: 'Cards, panels, feature cards', radius: radii.xl },
          { name: '2xl (20px)', token: '2xl', usage: 'Large panels, hero cards', radius: radii['2xl'] },
          { name: 'full (9999px)', token: 'full', usage: 'Badges, pills (SectionBadge)', radius: radii.full },
        ].map((item) => (
          <View key={item.token} style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
            <View
              style={{
                width: 48,
                height: 32,
                borderRadius: item.radius,
                backgroundColor: brand.purple,
              }}
            />
            <View>
              <Text size={14} weight="600" color="#FFFFFF" fontFamily="Figtree">{item.name}</Text>
              <Text size={12} color="#6B7090" fontFamily="Figtree">{item.usage}</Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  ),
};
