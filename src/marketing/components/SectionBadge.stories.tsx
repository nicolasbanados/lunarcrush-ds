import type { Meta, StoryObj } from '@storybook/react';
import { View } from 'react-native';
import { SectionBadge } from './SectionBadge';
import { brand, marketing } from '../../tokens/colors';

const meta = {
  title: 'Marketing/Atoms/SectionBadge',
  component: SectionBadge,
  argTypes: {
    label: { control: 'text' },
    color: { control: 'color' },
    tint: { control: 'color' },
  },
} satisfies Meta<typeof SectionBadge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Purple: Story = {
  args: { label: 'Products', color: brand.purple, tint: marketing.purpleTint },
};

export const Cyan: Story = {
  args: { label: 'Use Cases', color: brand.cyan, tint: marketing.cyanTint },
};

export const Green: Story = {
  args: { label: 'Pricing', color: brand.green, tint: marketing.greenTint },
};

export const Amber: Story = {
  args: { label: 'Enterprise', color: brand.amber, tint: marketing.amberTint },
};

export const AllVariants: Story = {
  args: { label: 'All variants' },
  render: () => (
    <View style={{ flexDirection: 'row', gap: 12, flexWrap: 'wrap' }}>
      <SectionBadge label="Products" color={brand.purple} tint={marketing.purpleTint} />
      <SectionBadge label="Use Cases" color={brand.cyan} tint={marketing.cyanTint} />
      <SectionBadge label="Pricing" color={brand.green} tint={marketing.greenTint} />
      <SectionBadge label="Enterprise" color={brand.amber} tint={marketing.amberTint} />
    </View>
  ),
};
