import type { Meta, StoryObj } from '@storybook/react';
import { View } from 'react-native';
import { Text } from './Text';
import { brand, marketing } from '../tokens/colors';
import { fonts, marketingTypeScale } from '../tokens/typography';

const meta = {
  title: 'Primitives/Text',
  component: Text,
  argTypes: {
    size: { control: { type: 'range', min: 10, max: 80, step: 1 } },
    color: { control: 'color' },
    fontFamily: { control: 'select', options: ['Figtree', 'Butler'] },
    weight: { control: 'select', options: ['300', '400', '500', '600', '700'] },
    align: { control: 'select', options: ['left', 'center', 'right'] },
    letterSpacing: { control: { type: 'range', min: -2, max: 4, step: 0.25 } },
    transform: { control: 'select', options: [undefined, 'uppercase', 'lowercase', 'capitalize'] },
    decoration: { control: 'select', options: [undefined, 'underline', 'line-through'] },
  },
} satisfies Meta<typeof Text>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    size: 16,
    color: marketing.textBody,
    fontFamily: 'Figtree',
    weight: '400',
    children: 'The quick brown fox jumps over the lazy dog.',
  },
};

export const TypeScale: Story = {
  render: () => (
    <View style={{ gap: 20 }}>
      {(Object.entries(marketingTypeScale) as [string, { fontSize: number }][]).map(([name, scale]) => (
        <View key={name} style={{ flexDirection: 'row', alignItems: 'baseline', gap: 16 }}>
          <Text size={12} color={marketing.textSubtle} fontFamily="Figtree" style={{ width: 80 }}>
            {name}
          </Text>
          <Text
            size={Math.min(scale.fontSize, 48)}
            color={marketing.textHeading}
            fontFamily={name === 'hero' || name === 'display' ? 'Butler' : 'Figtree'}
            weight="600"
          >
            {scale.fontSize}px
          </Text>
        </View>
      ))}
    </View>
  ),
};

export const FontFamilies: Story = {
  render: () => (
    <View style={{ gap: 16 }}>
      <Text size={32} color={marketing.textHeading} fontFamily="Figtree" weight="600">
        Figtree — Sans-Serif
      </Text>
      <Text size={32} color={marketing.textHeading} fontFamily="Butler" weight="300">
        Butler — Display Serif
      </Text>
    </View>
  ),
};

export const Weights: Story = {
  render: () => (
    <View style={{ gap: 12 }}>
      {(['300', '400', '500', '600', '700'] as const).map((w) => (
        <Text key={w} size={20} color={marketing.textHeading} fontFamily="Figtree" weight={w}>
          Weight {w} — LunarCrush Design System
        </Text>
      ))}
    </View>
  ),
};

export const Colors: Story = {
  render: () => (
    <View style={{ gap: 10 }}>
      <Text size={16} color={marketing.textHeading} fontFamily="Figtree">textHeading — #FFFFFF</Text>
      <Text size={16} color={marketing.textBody} fontFamily="Figtree">textBody — #A0A5B8</Text>
      <Text size={16} color={marketing.textMuted} fontFamily="Figtree">textMuted — #6B7090</Text>
      <Text size={16} color={marketing.textSubtle} fontFamily="Figtree">textSubtle — #4A4E66</Text>
      <Text size={16} color={brand.purple} fontFamily="Figtree">brand.purple — #6E3CF5</Text>
      <Text size={16} color={brand.cyan} fontFamily="Figtree">brand.cyan — #6EC6F8</Text>
      <Text size={16} color={brand.green} fontFamily="Figtree">brand.green — #22C55E</Text>
      <Text size={16} color={brand.amber} fontFamily="Figtree">brand.amber — #F59E0B</Text>
    </View>
  ),
};
