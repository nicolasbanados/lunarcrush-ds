import type { Meta, StoryObj } from '@storybook/react';
import { View } from 'react-native';
import { GradientText } from './GradientText';

const meta = {
  title: 'Marketing/Atoms/GradientText',
  component: GradientText,
  argTypes: {
    size: { control: { type: 'range', min: 16, max: 96, step: 2 } },
    fontFamily: { control: 'select', options: ['Butler', 'Figtree'] },
    weight: { control: 'select', options: ['300', '400', '500', '600', '700'] },
    letterSpacing: { control: { type: 'range', min: -2, max: 2, step: 0.25 } },
    from: { control: 'color' },
    to: { control: 'color' },
  },
} satisfies Meta<typeof GradientText>;

export default meta;
type Story = StoryObj<typeof meta>;

export const HeroSize: Story = {
  args: {
    size: 72,
    fontFamily: 'Butler',
    weight: '300',
    children: 'Intelligence Powered by AI',
  },
};

export const SectionHeading: Story = {
  args: {
    size: 48,
    fontFamily: 'Butler',
    weight: '300',
    children: 'Gradient Section Heading',
  },
};

export const CustomColors: Story = {
  args: {
    size: 48,
    fontFamily: 'Butler',
    weight: '300',
    from: '#22C55E',
    to: '#F59E0B',
    children: 'Green to Amber Gradient',
  },
};

export const FigtreeSans: Story = {
  args: {
    size: 36,
    fontFamily: 'Figtree',
    weight: '700',
    children: 'Sans-Serif Gradient Text',
  },
};

export const Sizes: Story = {
  render: () => (
    <View style={{ gap: 16 }}>
      <GradientText size={72}>72px Hero</GradientText>
      <GradientText size={56}>56px Display</GradientText>
      <GradientText size={48}>48px Section Heading</GradientText>
      <GradientText size={36}>36px Sub-heading</GradientText>
      <GradientText size={24}>24px Small Heading</GradientText>
    </View>
  ),
};
