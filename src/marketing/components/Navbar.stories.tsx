import type { Meta, StoryObj } from '@storybook/react';
import { Navbar } from './Navbar';
import { Text } from '../../primitives/Text';
import { brand } from '../../tokens/colors';

const Logo = () => (
  <Text size={20} weight="700" color={brand.white} fontFamily="Figtree">
    LunarCrush
  </Text>
);

const meta = {
  title: 'Marketing/Compositions/Navbar',
  component: Navbar,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Navbar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    logo: <Logo />,
    links: [
      { label: 'Products' },
      { label: 'Pricing' },
      { label: 'Developers' },
      { label: 'About' },
    ],
    loginLink: { label: 'Log In' },
    cta: { label: 'Sign Up' },
  },
};

export const Minimal: Story = {
  args: {
    logo: <Logo />,
    cta: { label: 'Get Started' },
  },
};

export const WithLinks: Story = {
  args: {
    logo: <Logo />,
    links: [
      { label: 'API' },
      { label: 'Docs' },
      { label: 'Blog' },
    ],
    cta: { label: 'Sign Up Free' },
  },
};
