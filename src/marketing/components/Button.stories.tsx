import type { Meta, StoryObj } from '@storybook/react';
import { View } from 'react-native';
import { Button } from './Button';
import { Text } from '../../primitives/Text';
import { brand } from '../../tokens/colors';

const meta = {
  title: 'Marketing/Atoms/Button',
  component: Button,
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'outline', 'small'],
    },
    label: { control: 'text' },
    disabled: { control: 'boolean' },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: { label: 'Get Started Free', variant: 'primary' },
};

export const Secondary: Story = {
  args: { label: 'View Products', variant: 'secondary' },
};

export const Outline: Story = {
  args: { label: 'Learn More', variant: 'outline' },
};

export const Small: Story = {
  args: { label: 'CHOOSE BUILDER', variant: 'small' },
};

export const Disabled: Story = {
  args: { label: 'Unavailable', variant: 'primary', disabled: true },
};

export const WithIcon: Story = {
  args: {
    label: 'Get Started',
    variant: 'primary',
    icon: <Text size={16} color={brand.white}>&#x2192;</Text>,
  },
};

export const AllVariants: Story = {
  args: { label: 'Primary Button' },
  render: () => (
    <View style={{ gap: 16, alignItems: 'flex-start' }}>
      <Button label="Primary Button" variant="primary" />
      <Button label="Secondary Button" variant="secondary" />
      <Button label="Outline Button" variant="outline" />
      <Button label="SMALL BUTTON" variant="small" />
      <Button label="Disabled" variant="primary" disabled />
    </View>
  ),
};
