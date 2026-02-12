import type { Meta, StoryObj } from '@storybook/react';
import { View } from 'react-native';
import { PricingCard } from './PricingCard';
import { brand } from '../../tokens/colors';

const meta = {
  title: 'Marketing/Compositions/PricingCard',
  component: PricingCard,
  argTypes: {
    name: { control: 'text' },
    description: { control: 'text' },
    price: { control: 'text' },
    priceSuffix: { control: 'text' },
    ctaLabel: { control: 'text' },
    accentColor: { control: 'color' },
  },
  decorators: [
    (Story) => (
      <View style={{ width: 320 }}>
        <Story />
      </View>
    ),
  ],
} satisfies Meta<typeof PricingCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Individual: Story = {
  args: {
    name: 'Individual',
    description: 'Free access to core LunarCrush app features and community tools.',
    price: 'Free',
    priceSuffix: '',
    ctaLabel: 'GET STARTED',
    accentColor: brand.green,
    features: [
      { title: 'App Access', description: 'Full access to LunarCrush app' },
      { title: 'Galaxy Score\u2122', description: 'Real-time social ranking' },
      { title: 'Watchlists', description: 'Up to 5 custom watchlists' },
    ],
  },
};

export const Builder: Story = {
  args: {
    name: 'Builder',
    description: 'Enhanced app access plus API for building integrations.',
    price: '$240',
    priceSuffix: '/year',
    ctaLabel: 'CHOOSE BUILDER',
    accentColor: brand.purple,
    features: [
      { title: 'Everything in Individual', description: 'Plus additional features' },
      { title: 'API', description: '100 requests/min' },
      { title: 'Widgets', description: 'Embed on your site' },
      { title: 'Priority Support', description: 'Email support within 24h' },
    ],
  },
};

export const Enterprise: Story = {
  args: {
    name: 'Enterprise',
    description: 'Custom solutions for large-scale data needs and dedicated support.',
    priceLabel: 'Contact Sales',
    ctaLabel: 'TALK TO SALES',
    accentColor: brand.amber,
    features: [
      { title: 'Everything in Scale', description: 'Plus enterprise features' },
      { title: 'Dedicated Support', description: 'Slack channel + SLA' },
      { title: 'Custom Endpoints', description: 'Built to your spec' },
      { title: 'On-Premise Option', description: 'Deploy in your cloud' },
    ],
  },
};

export const AllTiers: Story = {
  args: { name: 'All Tiers', description: 'All pricing tiers', ctaLabel: 'Choose', features: [] },
  decorators: [],
  render: () => (
    <View style={{ flexDirection: 'row', gap: 20, width: 1020 }}>
      <PricingCard
        name="Individual"
        description="Free core features."
        price="Free"
        priceSuffix=""
        ctaLabel="GET STARTED"
        accentColor={brand.green}
        features={[
          { title: 'App Access', description: 'Full access' },
          { title: 'Galaxy Score\u2122', description: 'Social ranking' },
        ]}
      />
      <PricingCard
        name="Builder"
        description="API + enhanced features."
        price="$240"
        priceSuffix="/year"
        ctaLabel="CHOOSE BUILDER"
        accentColor={brand.purple}
        features={[
          { title: 'API', description: '100 req/min' },
          { title: 'Widgets', description: 'Embeddable' },
        ]}
      />
      <PricingCard
        name="Enterprise"
        description="Custom solutions."
        priceLabel="Contact Sales"
        ctaLabel="TALK TO SALES"
        accentColor={brand.amber}
        features={[
          { title: 'Dedicated Support', description: 'Slack + SLA' },
          { title: 'Custom Endpoints', description: 'Built to spec' },
        ]}
      />
    </View>
  ),
};
