import type { Meta, StoryObj } from '@storybook/react';
import { Box } from './Box';
import { Text } from './Text';
import { marketing, brand } from '../tokens/colors';

const meta = {
  title: 'Primitives/Box',
  component: Box,
  argTypes: {
    direction: {
      control: 'select',
      options: ['row', 'column', 'row-reverse', 'column-reverse'],
    },
    align: {
      control: 'select',
      options: ['flex-start', 'center', 'flex-end', 'stretch'],
    },
    justify: {
      control: 'select',
      options: ['flex-start', 'center', 'flex-end', 'space-between', 'space-around', 'space-evenly'],
    },
    gap: { control: { type: 'range', min: 0, max: 64, step: 4 } },
    padding: { control: { type: 'range', min: 0, max: 64, step: 4 } },
    bg: { control: 'color' },
    borderRadius: { control: { type: 'range', min: 0, max: 32, step: 2 } },
    borderWidth: { control: { type: 'range', min: 0, max: 4, step: 1 } },
    borderColor: { control: 'color' },
  },
} satisfies Meta<typeof Box>;

export default meta;
type Story = StoryObj<typeof meta>;

const Swatch = ({ color, label }: { color: string; label: string }) => (
  <Box bg={color} padding={16} borderRadius={8} align="center" justify="center" width={80} height={80}>
    <Text size={11} color={brand.white} fontFamily="Figtree" weight="500">{label}</Text>
  </Box>
);

export const Row: Story = {
  args: {
    direction: 'row',
    gap: 16,
    padding: 24,
    bg: marketing.card,
    borderRadius: 16,
  },
  render: (args) => (
    <Box {...args}>
      <Swatch color={brand.purple} label="Purple" />
      <Swatch color={brand.cyan} label="Cyan" />
      <Swatch color={brand.green} label="Green" />
    </Box>
  ),
};

export const Column: Story = {
  args: {
    direction: 'column',
    gap: 12,
    padding: 24,
    bg: marketing.card,
    borderRadius: 16,
  },
  render: (args) => (
    <Box {...args}>
      <Swatch color={brand.purple} label="Purple" />
      <Swatch color={brand.cyan} label="Cyan" />
      <Swatch color={brand.green} label="Green" />
    </Box>
  ),
};

export const WithBorder: Story = {
  args: {
    direction: 'row',
    gap: 16,
    padding: 32,
    bg: marketing.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: marketing.border,
  },
  render: (args) => (
    <Box {...args}>
      <Swatch color={brand.purple} label="1" />
      <Swatch color={brand.cyan} label="2" />
      <Swatch color={brand.green} label="3" />
      <Swatch color={brand.amber} label="4" />
    </Box>
  ),
};

export const Nested: Story = {
  render: () => (
    <Box direction="column" gap={16} padding={24} bg={marketing.card} borderRadius={16}>
      <Box direction="row" gap={12} padding={16} bg={marketing.cardHighlight} borderRadius={8}>
        <Swatch color={brand.purple} label="A" />
        <Swatch color={brand.cyan} label="B" />
      </Box>
      <Box direction="row" gap={12} padding={16} bg={marketing.cardHighlight} borderRadius={8}>
        <Swatch color={brand.green} label="C" />
        <Swatch color={brand.amber} label="D" />
      </Box>
    </Box>
  ),
};
