import type { Meta, StoryObj } from '@storybook/react';
import { View } from 'react-native';
import { ChecklistItem } from './ChecklistItem';
import { Icon } from '../../icons/Icon';
import { Check } from '@phosphor-icons/react';
import { brand } from '../../tokens/colors';

const meta = {
  title: 'Marketing/Atoms/ChecklistItem',
  component: ChecklistItem,
  argTypes: {
    label: { control: 'text' },
    color: { control: 'color' },
  },
} satisfies Meta<typeof ChecklistItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    label: 'Galaxy Score\u2122 for social ranking',
    icon: <Icon icon={Check} color={brand.purple} size={16} weight="bold" />,
  },
};

export const Purple: Story = {
  args: {
    label: 'Real-time social metrics',
    color: brand.purple,
    icon: <Icon icon={Check} color={brand.purple} size={16} weight="bold" />,
  },
};

export const Cyan: Story = {
  args: {
    label: 'Market data integration',
    color: brand.cyan,
    icon: <Icon icon={Check} color={brand.cyan} size={16} weight="bold" />,
  },
};

export const Green: Story = {
  args: {
    label: 'API access included',
    color: brand.green,
    icon: <Icon icon={Check} color={brand.green} size={16} weight="bold" />,
  },
};

export const FeatureList: Story = {
  args: { label: 'Feature list' },
  render: () => (
    <View style={{ gap: 12 }}>
      <ChecklistItem
        label="Galaxy Score\u2122 for social ranking"
        color={brand.purple}
        icon={<Icon icon={Check} color={brand.purple} size={16} weight="bold" />}
      />
      <ChecklistItem
        label="AltRank\u2122 performance metric"
        color={brand.purple}
        icon={<Icon icon={Check} color={brand.purple} size={16} weight="bold" />}
      />
      <ChecklistItem
        label="Real-time social feeds"
        color={brand.purple}
        icon={<Icon icon={Check} color={brand.purple} size={16} weight="bold" />}
      />
      <ChecklistItem
        label="Portfolio tracking"
        color={brand.purple}
        icon={<Icon icon={Check} color={brand.purple} size={16} weight="bold" />}
      />
      <ChecklistItem
        label="Custom watchlists"
        color={brand.purple}
        icon={<Icon icon={Check} color={brand.purple} size={16} weight="bold" />}
      />
    </View>
  ),
};
