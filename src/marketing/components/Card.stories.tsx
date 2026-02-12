import type { Meta, StoryObj } from '@storybook/react';
import { Card } from './Card';
import { Text } from '../../primitives/Text';
import { marketing, brand } from '../../tokens/colors';

const meta = {
  title: 'Marketing/Atoms/Card',
  component: Card,
  argTypes: {
    bg: { control: 'color' },
    borderColor: { control: 'color' },
    radius: { control: { type: 'range', min: 0, max: 32, step: 2 } },
    padding: { control: { type: 'range', min: 0, max: 64, step: 4 } },
    gap: { control: { type: 'range', min: 0, max: 40, step: 4 } },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
  render: (args) => (
    <Card {...args} style={{ width: 320 }}>
      <Text size={18} weight="600" color={marketing.textHeading} fontFamily="Figtree">
        Card Title
      </Text>
      <Text size={14} color={marketing.textMuted} fontFamily="Figtree">
        This is a dark card with a 1px border, matching the marketing card pattern used across the design system.
      </Text>
    </Card>
  ),
};

export const Highlighted: Story = {
  args: { bg: marketing.cardHighlight },
  render: (args) => (
    <Card {...args} style={{ width: 320 }}>
      <Text size={18} weight="600" color={marketing.textHeading} fontFamily="Figtree">
        Highlighted Card
      </Text>
      <Text size={14} color={marketing.textMuted} fontFamily="Figtree">
        Uses the cardHighlight background for emphasis.
      </Text>
    </Card>
  ),
};

export const CustomStyling: Story = {
  render: () => (
    <Card bg={marketing.card} borderColor={brand.purple} radius={20} padding={40} gap={16} style={{ width: 320 }}>
      <Text size={20} weight="600" color={brand.purple} fontFamily="Figtree">
        Custom Card
      </Text>
      <Text size={14} color={marketing.textBody} fontFamily="Figtree">
        Purple border, extra padding, custom radius.
      </Text>
    </Card>
  ),
};
