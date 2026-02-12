import type { Meta, StoryObj } from '@storybook/react';
import { HomePage } from './HomePage';

const meta = {
  title: 'Marketing/Pages/HomePage',
  component: HomePage,
  parameters: {
    layout: 'fullscreen',
    backgrounds: { default: 'Marketing Canvas' },
  },
} satisfies Meta<typeof HomePage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
