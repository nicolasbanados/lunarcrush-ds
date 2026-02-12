import type { Meta, StoryObj } from '@storybook/react';
import { View } from 'react-native';
import { Divider } from './Divider';
import { Text } from './Text';
import { brand, marketing } from '../tokens/colors';

const meta = {
  title: 'Primitives/Divider',
  component: Divider,
  argTypes: {
    color: { control: 'color' },
    thickness: { control: { type: 'range', min: 1, max: 8, step: 1 } },
    vertical: { control: 'boolean' },
  },
} satisfies Meta<typeof Divider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Horizontal: Story = {
  args: {},
  decorators: [
    (Story) => (
      <View style={{ width: 400 }}>
        <Story />
      </View>
    ),
  ],
};

export const Vertical: Story = {
  args: { vertical: true },
  decorators: [
    (Story) => (
      <View style={{ height: 100 }}>
        <Story />
      </View>
    ),
  ],
};

export const CustomColor: Story = {
  args: { color: brand.purple, thickness: 2 },
  decorators: [
    (Story) => (
      <View style={{ width: 400 }}>
        <Story />
      </View>
    ),
  ],
};

export const BetweenContent: Story = {
  render: () => (
    <View style={{ width: 400, gap: 16 }}>
      <Text size={14} color={marketing.textBody} fontFamily="Figtree">
        Content above the divider
      </Text>
      <Divider />
      <Text size={14} color={marketing.textBody} fontFamily="Figtree">
        Content below the divider
      </Text>
    </View>
  ),
};
