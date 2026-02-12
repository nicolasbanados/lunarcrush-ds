import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { View } from 'react-native';
import { Text } from '../../primitives/Text';
import { product } from '../../tokens/colors';

const meta = {
  title: 'Product/Colors',
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const Swatch = ({ color, name, hex }: { color: string; name: string; hex: string }) => (
  <View style={{ width: 148, gap: 6 }}>
    <View
      style={{
        height: 56,
        borderRadius: 8,
        backgroundColor: color,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.08)',
      }}
    />
    <Text size={12} weight="600" color="#E6E9F0" fontFamily="Figtree">{name}</Text>
    <Text size={11} color="#828282" fontFamily="Figtree">{hex}</Text>
  </View>
);

const Title = ({ children }: { children: string }) => (
  <Text size={22} weight="600" color="#E6E9F0" fontFamily="Figtree" style={{ marginTop: 40, marginBottom: 8 }}>
    {children}
  </Text>
);

const Desc = ({ children }: { children: string }) => (
  <Text size={14} color="#828282" fontFamily="Figtree" style={{ marginBottom: 16 }}>
    {children}
  </Text>
);

const Row = ({ children }: { children: React.ReactNode }) => (
  <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 24 }}>
    {children}
  </View>
);

export const Primitives: Story = {
  render: () => (
    <View style={{ padding: 48, backgroundColor: product.canvas, minHeight: '100%' as any }}>
      <Text size={36} weight="700" color="#E6E9F0" fontFamily="Figtree">
        Product Colors
      </Text>
      <Text size={17} color="#828282" fontFamily="Figtree" style={{ marginTop: 8 }}>
        Source: Figma Storm Design System
      </Text>

      <Title>Primitives</Title>
      <Desc>Core named colors from the Storm palette.</Desc>
      <Row>
        <Swatch color={product.canvas} name="canvas" hex="#0F1A2A" />
        <Swatch color={product.canvasDeep} name="canvasDeep" hex="#050A14" />
        <Swatch color={product.lunarSilver} name="lunarSilver" hex="#E6E9F0" />
        <Swatch color={product.cosmicPurple} name="cosmicPurple" hex="#6E3CF5" />
        <Swatch color={product.nebulaBlue} name="nebulaBlue" hex="#2D9CDB" />
        <Swatch color={product.stellarGreen} name="stellarGreen" hex="#27AE60" />
        <Swatch color={product.solarRed} name="solarRed" hex="#EB5757" />
        <Swatch color={product.orbitOrange} name="orbitOrange" hex="#F2994A" />
        <Swatch color={product.galaxyGray} name="galaxyGray" hex="#4F4F4F" />
        <Swatch color={product.asteroidGray} name="asteroidGray" hex="#828282" />
        <Swatch color={product.meteorGray} name="meteorGray" hex="#333333" />
        <Swatch color={product.cometWhite} name="cometWhite" hex="#FFFFFF" />
      </Row>

      <Title>Semantic</Title>
      <Desc>Text, background, and accent assignments.</Desc>
      <View style={{ gap: 12, marginBottom: 32 }}>
        {[
          { name: 'textBody', color: product.textBody, hex: '#E6E9F0', sample: 'Primary text — headings, body' },
          { name: 'textSecondary', color: product.textSecondary, hex: '#828282', sample: 'Secondary — captions, helper' },
          { name: 'textAccent', color: product.textAccent, hex: '#6E3CF5', sample: 'Accent — links, highlights' },
        ].map((item) => (
          <View key={item.name} style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
            <View style={{ width: 32, height: 32, borderRadius: 8, backgroundColor: item.color, borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)' }} />
            <View style={{ width: 120 }}>
              <Text size={12} weight="600" color="#E6E9F0" fontFamily="Figtree">{item.name}</Text>
              <Text size={11} color="#828282" fontFamily="Figtree">{item.hex}</Text>
            </View>
            <Text size={15} color={item.color} fontFamily="Figtree">{item.sample}</Text>
          </View>
        ))}
      </View>

      <Title>Accents & Status</Title>
      <Row>
        <Swatch color={product.primary} name="primary" hex="#6E3CF5" />
        <Swatch color={product.primaryHover} name="primaryHover" hex="#926DF7" />
        <Swatch color={product.secondary} name="secondary" hex="#2D9CDB" />
        <Swatch color={product.success} name="success" hex="#27AE60" />
        <Swatch color={product.error} name="error" hex="#EB5757" />
        <Swatch color={product.warning} name="warning" hex="#F2994A" />
        <Swatch color={product.changeGreen} name="changeGreen" hex="#00B792" />
        <Swatch color={product.changeRed} name="changeRed" hex="#F6506B" />
      </Row>
    </View>
  ),
};

export const MetricColors: Story = {
  render: () => (
    <View style={{ padding: 48, backgroundColor: product.canvas, minHeight: '100%' as any }}>
      <Text size={36} weight="700" color="#E6E9F0" fontFamily="Figtree">
        Metric Colors
      </Text>
      <Text size={17} color="#828282" fontFamily="Figtree" style={{ marginTop: 8, marginBottom: 32 }}>
        Unique colors for each LunarCrush metric — Source: Figma Storm Design System
      </Text>

      <View style={{ gap: 16 }}>
        {[
          { name: 'Galaxy Score', color: product.metricGalaxyScore, hex: '#FF6B6B' },
          { name: 'AltRank', color: product.metricAltRank, hex: '#FDB827' },
          { name: 'Sentiment', color: product.metricSentiment, hex: '#FFD54F' },
          { name: 'Topic Rank', color: product.metricTopicRank, hex: '#8D6E63' },
          { name: 'Creators', color: product.metricCreators, hex: '#6D98F2' },
          { name: 'Engagements', color: product.metricEngagements, hex: '#FFA07A' },
          { name: 'Category Rank', color: product.metricCategoryRank, hex: '#8D6E63' },
          { name: 'Social Dominance', color: product.metricSocialDominance, hex: '#FF8A65' },
          { name: 'Market Cap', color: product.metricMarketCap, hex: '#81C784' },
          { name: 'Market Dominance', color: product.metricMarketDominance, hex: '#4E8098' },
          { name: '24h Volume', color: product.metric24hVolume, hex: '#D97CF0' },
          { name: 'Volatility', color: product.metricVolatility, hex: '#A1887F' },
          { name: 'Circulating Supply', color: product.metricCirculatingSupply, hex: '#9575CD' },
          { name: 'Mentions', color: product.metricMentions, hex: '#68BAC8' },
          { name: 'Followers', color: product.metricFollowers, hex: '#BA68C8' },
          { name: 'Price Up', color: product.changeGreen, hex: '#00B792' },
          { name: 'Price Down', color: product.changeRed, hex: '#F6506B' },
        ].map((item) => (
          <View key={item.name} style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
            <View style={{ width: 40, height: 40, borderRadius: 8, backgroundColor: item.color }} />
            <View style={{ flex: 1 }}>
              <Text size={14} weight="600" color="#E6E9F0" fontFamily="Figtree">{item.name}</Text>
              <Text size={12} color="#828282" fontFamily="Figtree">{item.hex}</Text>
            </View>
            <View style={{ height: 8, width: 120, backgroundColor: item.color, borderRadius: 4, opacity: 0.6 }} />
          </View>
        ))}
      </View>
    </View>
  ),
};

export const ButtonStates: Story = {
  render: () => (
    <View style={{ padding: 48, backgroundColor: product.canvas, minHeight: '100%' as any }}>
      <Text size={36} weight="700" color="#E6E9F0" fontFamily="Figtree">
        Button Color States
      </Text>
      <Text size={17} color="#828282" fontFamily="Figtree" style={{ marginTop: 8, marginBottom: 32 }}>
        Primary, Secondary, and Outline button color states from Figma.
      </Text>

      {/* Primary */}
      <Title>Primary Button</Title>
      <View style={{ flexDirection: 'row', gap: 16, marginBottom: 32 }}>
        {[
          { state: 'Default', bg: product.primary, text: '#FFFFFF' },
          { state: 'Hover', bg: product.primaryHover, text: '#FFFFFF' },
          { state: 'Disabled', bg: product.disabled, text: product.disabledText },
        ].map((item) => (
          <View key={item.state} style={{ alignItems: 'center', gap: 8 }}>
            <View
              style={{
                height: 44,
                paddingHorizontal: 24,
                borderRadius: 6,
                backgroundColor: item.bg,
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <Text size={14} weight="600" color={item.text} fontFamily="Figtree" transform="uppercase">Get Started</Text>
            </View>
            <Text size={12} color="#828282" fontFamily="Figtree">{item.state}</Text>
          </View>
        ))}
      </View>

      {/* Secondary */}
      <Title>Secondary Button</Title>
      <Desc>Uses 20% opacity purple fill.</Desc>
      <View style={{ flexDirection: 'row', gap: 16, marginBottom: 32 }}>
        {[
          { state: 'Default', bg: product.buttonSecondaryBg, text: '#FFFFFF' },
          { state: 'Hover', bg: product.buttonSecondaryHoverBg, text: '#FFFFFF' },
          { state: 'Disabled', bg: product.disabled, text: product.disabledText },
        ].map((item) => (
          <View key={item.state} style={{ alignItems: 'center', gap: 8 }}>
            <View
              style={{
                height: 44,
                paddingHorizontal: 24,
                borderRadius: 6,
                backgroundColor: item.bg,
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <Text size={14} weight="600" color={item.text} fontFamily="Figtree" transform="uppercase">View Docs</Text>
            </View>
            <Text size={12} color="#828282" fontFamily="Figtree">{item.state}</Text>
          </View>
        ))}
      </View>

      {/* Outline */}
      <Title>Outline Button</Title>
      <View style={{ flexDirection: 'row', gap: 16, marginBottom: 32 }}>
        {[
          { state: 'Default', border: product.primary, text: '#FFFFFF' },
          { state: 'Hover', border: product.primaryHover, text: '#FFFFFF' },
          { state: 'Disabled', border: product.disabledText, text: product.disabledText },
        ].map((item) => (
          <View key={item.state} style={{ alignItems: 'center', gap: 8 }}>
            <View
              style={{
                height: 44,
                paddingHorizontal: 24,
                borderRadius: 6,
                borderWidth: 1,
                borderColor: item.border,
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <Text size={14} weight="600" color={item.text} fontFamily="Figtree" transform="uppercase">Learn More</Text>
            </View>
            <Text size={12} color="#828282" fontFamily="Figtree">{item.state}</Text>
          </View>
        ))}
      </View>

      {/* Sizes */}
      <Title>Button Sizes</Title>
      <Desc>lg (56px) / md (36px) / sm (26px) — all use radius 6, gap 8, Fakt 600.</Desc>
      <View style={{ flexDirection: 'row', gap: 16, alignItems: 'flex-end' }}>
        {[
          { size: 'lg', h: 56, px: 24, py: 16, fontSize: 16 },
          { size: 'md', h: 36, px: 16, py: 8, fontSize: 14 },
          { size: 'sm', h: 26, px: 8, py: 4, fontSize: 14 },
        ].map((item) => (
          <View key={item.size} style={{ alignItems: 'center', gap: 8 }}>
            <View
              style={{
                height: item.h,
                paddingHorizontal: item.px,
                borderRadius: 6,
                backgroundColor: product.primary,
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <Text size={item.fontSize} weight="600" color="#FFFFFF" fontFamily="Figtree" transform="uppercase">Button</Text>
            </View>
            <Text size={12} color="#828282" fontFamily="Figtree">
              {item.size} — {item.h}px
            </Text>
          </View>
        ))}
      </View>
    </View>
  ),
};
