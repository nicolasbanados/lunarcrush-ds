import type { Meta, StoryObj } from '@storybook/react';
import { View } from 'react-native';
import { FeatureCard } from './FeatureCard';
import { Icon } from '../../icons/Icon';
import { Lightning, Code, Compass, DeviceMobile } from '@phosphor-icons/react';
import { brand, marketing } from '../../tokens/colors';

const meta = {
  title: 'Marketing/Compositions/FeatureCard',
  component: FeatureCard,
  argTypes: {
    title: { control: 'text' },
    description: { control: 'text' },
    accentColor: { control: 'color' },
    iconTint: { control: 'color' },
    previewLabel: { control: 'text' },
    linkLabel: { control: 'text' },
  },
  decorators: [
    (Story) => (
      <View style={{ width: 360 }}>
        <Story />
      </View>
    ),
  ],
} satisfies Meta<typeof FeatureCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const WithBothActions: Story = {
  args: {
    title: 'LunarCrush Claude Connector',
    description: 'Connect Claude directly to real-time social intelligence. Ask questions in natural language and get instant market insights.',
    icon: <Icon icon={Lightning} color={brand.purple} size={24} />,
    accentColor: brand.purple,
    iconTint: marketing.purpleTint,
    onPreviewPress: () => {},
    onLinkPress: () => {},
  },
};

export const PreviewOnly: Story = {
  args: {
    title: 'API',
    description: 'Programmatic access to social metrics, sentiment scores, and market data for 4,000+ coins and 50K+ NFT collections.',
    icon: <Icon icon={Code} color={brand.green} size={24} />,
    accentColor: brand.green,
    iconTint: marketing.greenTint,
    onPreviewPress: () => {},
  },
};

export const LearnMoreOnly: Story = {
  args: {
    title: 'Discover',
    description: 'Explore trending topics, emerging narratives, and sentiment shifts across the entire crypto social landscape.',
    icon: <Icon icon={Compass} color={brand.amber} size={24} />,
    accentColor: brand.amber,
    iconTint: marketing.amberTint,
    onLinkPress: () => {},
  },
};

export const Grid: Story = {
  args: { title: 'Grid', description: 'Grid layout' },
  decorators: [],
  render: () => (
    <View style={{ flexDirection: 'row', gap: 24, width: 760 }}>
      <FeatureCard
        title="App"
        description="Real-time social feeds and market data."
        icon={<Icon icon={DeviceMobile} color={brand.purple} size={24} />}
        accentColor={brand.purple}
        iconTint={marketing.purpleTint}
        onPreviewPress={() => {}}
        onLinkPress={() => {}}
      />
      <FeatureCard
        title="API"
        description="Programmatic access to intelligence data."
        icon={<Icon icon={Code} color={brand.cyan} size={24} />}
        accentColor={brand.cyan}
        iconTint={marketing.cyanTint}
        onPreviewPress={() => {}}
        onLinkPress={() => {}}
      />
    </View>
  ),
};
