import type { Meta, StoryObj } from '@storybook/react';
import { Section } from './Section';
import { SectionBadge } from './SectionBadge';
import { Text } from '../../primitives/Text';
import { brand, marketing } from '../../tokens/colors';

const meta = {
  title: 'Marketing/Compositions/Section',
  component: Section,
  parameters: { layout: 'fullscreen' },
  argTypes: {
    bg: { control: 'color' },
    paddingY: { control: { type: 'range', min: 0, max: 200, step: 8 } },
    gap: { control: { type: 'range', min: 0, max: 120, step: 8 } },
    center: { control: 'boolean' },
    paddingX: { control: { type: 'range', min: 0, max: 200, step: 8 } },
  },
} satisfies Meta<typeof Section>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {},
  render: (args) => (
    <Section {...args}>
      <SectionBadge label="Products" color={brand.purple} tint={marketing.purpleTint} />
      <Text
        size={48}
        fontFamily="Butler"
        color={marketing.textHeading}
        weight="300"
        align="center"
        letterSpacing={-0.5}
      >
        Everything You Need
      </Text>
      <Text
        size={17}
        color={marketing.textMuted}
        fontFamily="Figtree"
        align="center"
        style={{ maxWidth: 640 }}
      >
        From real-time social data to advanced market analytics, LunarCrush provides the tools
        you need to make informed decisions.
      </Text>
    </Section>
  ),
};

export const WithBackground: Story = {
  args: { bg: marketing.card },
  render: (args) => (
    <Section {...args}>
      <SectionBadge label="Metrics" color={brand.cyan} tint={marketing.cyanTint} />
      <Text
        size={48}
        fontFamily="Butler"
        color={marketing.textHeading}
        weight="300"
        align="center"
      >
        Key Metrics
      </Text>
      <Text size={17} color={marketing.textMuted} fontFamily="Figtree" align="center">
        The numbers that matter most.
      </Text>
    </Section>
  ),
};
