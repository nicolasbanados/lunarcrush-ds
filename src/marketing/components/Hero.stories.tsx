import type { Meta, StoryObj } from '@storybook/react';
import { Hero } from './Hero';
import { TrustedBy } from './TrustedBy';
import { Icon } from '../../icons/Icon';
import { Sparkle, ArrowRight } from '@phosphor-icons/react';
import { brand } from '../../tokens/colors';

const meta = {
  title: 'Marketing/Compositions/Hero',
  component: Hero,
  parameters: { layout: 'fullscreen' },
  argTypes: {
    headlineSans: { control: 'text' },
    headlineSerif: { control: 'text' },
    description: { control: 'text' },
  },
} satisfies Meta<typeof Hero>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    badge: {
      label: 'The Future of Social Intelligence',
      icon: <Icon icon={Sparkle} color={brand.purple} size={14} weight="fill" />,
    },
    headlineSans: 'Real-Time Social & Market',
    headlineSerif: 'Intelligence Powered by AI',
    description:
      'Build smarter with the most comprehensive social and market intelligence platform. Track 4,000+ coins, 2B+ social posts, and real-time market data.',
    primaryCta: {
      label: 'Get Started Free',
      icon: <Icon icon={ArrowRight} color="#FFFFFF" size={16} weight="bold" />,
    },
    secondaryCta: { label: 'View Products' },
    footer: (
      <TrustedBy names={['ANTHROPIC', 'CURSOR', 'WINDSURF', 'VERCEL', 'STRIPE']} />
    ),
  },
};

export const Minimal: Story = {
  args: {
    headlineSans: 'Social Intelligence',
    headlineSerif: 'For Everyone',
    description: 'Track the pulse of crypto markets with real-time social data.',
  },
};

export const WithBadgeOnly: Story = {
  args: {
    badge: {
      label: 'New Feature',
      icon: <Icon icon={Sparkle} color={brand.purple} size={14} weight="fill" />,
    },
    headlineSans: 'Introducing Galaxy Score 2.0',
    headlineSerif: 'Smarter Rankings',
    description: 'Our most advanced social ranking algorithm yet.',
    primaryCta: {
      label: 'Try It Now',
      icon: <Icon icon={ArrowRight} color="#FFFFFF" size={16} weight="bold" />,
    },
  },
};
