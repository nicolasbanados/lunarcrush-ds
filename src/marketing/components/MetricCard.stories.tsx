import type { Meta, StoryObj } from '@storybook/react';
import { View } from 'react-native';
import { MetricCard } from './MetricCard';
import { brand } from '../../tokens/colors';

const meta = {
  title: 'Marketing/Compositions/MetricCard',
  component: MetricCard,
  argTypes: {
    value: { control: 'text' },
    label: { control: 'text' },
    color: { control: 'color' },
  },
  decorators: [
    (Story) => (
      <View style={{ width: 240 }}>
        <Story />
      </View>
    ),
  ],
} satisfies Meta<typeof MetricCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { value: '4,000+', label: 'Coins Tracked', color: brand.purple },
};

export const Cyan: Story = {
  args: { value: '2B+', label: 'Social Posts Analyzed', color: brand.cyan },
};

export const Green: Story = {
  args: { value: '50K+', label: 'NFTs Monitored', color: brand.green },
};

export const Amber: Story = {
  args: { value: 'Real-Time', label: 'Data Processing', color: brand.amber },
};

export const Grid: Story = {
  args: { value: '4,000+', label: 'Coins Tracked' },
  decorators: [],
  render: () => (
    <View style={{ flexDirection: 'row', gap: 20, width: 800 }}>
      <MetricCard value="4,000+" label="Coins Tracked" color={brand.purple} />
      <MetricCard value="2B+" label="Social Posts" color={brand.cyan} />
      <MetricCard value="50K+" label="NFTs Monitored" color={brand.green} />
      <MetricCard value="Real-Time" label="Data Processing" color={brand.amber} />
    </View>
  ),
};
