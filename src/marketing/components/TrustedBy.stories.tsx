import type { Meta, StoryObj } from '@storybook/react';
import { TrustedBy } from './TrustedBy';

const meta = {
  title: 'Marketing/Compositions/TrustedBy',
  component: TrustedBy,
  argTypes: {
    label: { control: 'text' },
  },
} satisfies Meta<typeof TrustedBy>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    names: ['ANTHROPIC', 'CURSOR', 'WINDSURF', 'VERCEL', 'STRIPE'],
  },
};

export const CustomLabel: Story = {
  args: {
    label: 'Used by',
    names: ['COINBASE', 'BINANCE', 'KRAKEN'],
  },
};

export const FewNames: Story = {
  args: {
    names: ['ANTHROPIC', 'OPENAI'],
  },
};
