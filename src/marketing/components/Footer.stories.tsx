import type { Meta, StoryObj } from '@storybook/react';
import { Footer } from './Footer';
import { Text } from '../../primitives/Text';
import { brand } from '../../tokens/colors';

const Logo = () => (
  <Text size={20} weight="700" color={brand.white} fontFamily="Figtree">
    LunarCrush
  </Text>
);

const meta = {
  title: 'Marketing/Compositions/Footer',
  component: Footer,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Footer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    logo: <Logo />,
    tagline: 'Real-time social intelligence for the crypto market.',
    columns: [
      {
        title: 'Product',
        links: [
          { label: 'App' },
          { label: 'API' },
          { label: 'Widgets' },
          { label: 'Lunr Token' },
        ],
      },
      {
        title: 'Use Cases',
        links: [
          { label: 'Investors' },
          { label: 'Developers' },
          { label: 'Enterprise' },
        ],
      },
      {
        title: 'Developers',
        links: [
          { label: 'Documentation' },
          { label: 'API Reference' },
          { label: 'Status' },
        ],
      },
      {
        title: 'Company',
        links: [
          { label: 'About' },
          { label: 'Blog' },
          { label: 'Careers' },
          { label: 'Contact' },
        ],
      },
    ],
    copyright: '\u00A9 2026 LunarCrush Inc. All rights reserved.',
    socialLinks: [
      { label: 'Twitter' },
      { label: 'Discord' },
      { label: 'GitHub' },
    ],
  },
};

export const Minimal: Story = {
  args: {
    logo: <Logo />,
    columns: [
      {
        title: 'Product',
        links: [{ label: 'App' }, { label: 'API' }],
      },
    ],
    copyright: '\u00A9 2026 LunarCrush',
  },
};
