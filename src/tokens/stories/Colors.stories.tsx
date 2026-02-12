import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { View, Platform } from 'react-native';
import { Text } from '../../primitives/Text';
import { Box } from '../../primitives/Box';
import { brand, marketing, product } from '../colors';

const meta = {
  title: 'Foundations/Colors',
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

/* ── helpers ─────────────────────────────────────────── */

const Swatch = ({
  color,
  name,
  hex,
  wide,
}: {
  color: string;
  name: string;
  hex: string;
  wide?: boolean;
}) => {
  const isTranslucent = hex.length > 7 || hex.includes('rgba');
  return (
    <View style={{ width: wide ? 200 : 160, gap: 8 }}>
      <View
        style={{
          height: 64,
          borderRadius: 12,
          backgroundColor: color,
          borderWidth: 1,
          borderColor: 'rgba(255,255,255,0.08)',
          ...(isTranslucent
            ? { borderStyle: 'dashed' as any }
            : {}),
        }}
      />
      <Text size={13} weight="600" color="#FFFFFF" fontFamily="Figtree">
        {name}
      </Text>
      <Text size={12} color="#6B7090" fontFamily="Figtree">
        {hex}
      </Text>
    </View>
  );
};

const SectionTitle = ({ children }: { children: string }) => (
  <Text
    size={24}
    weight="600"
    color="#FFFFFF"
    fontFamily="Figtree"
    style={{ marginTop: 40, marginBottom: 8 }}
  >
    {children}
  </Text>
);

const SectionDesc = ({ children }: { children: string }) => (
  <Text
    size={14}
    color="#6B7090"
    fontFamily="Figtree"
    style={{ marginBottom: 20 }}
  >
    {children}
  </Text>
);

const SwatchRow = ({ children }: { children: React.ReactNode }) => (
  <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 16, marginBottom: 24 }}>
    {children}
  </View>
);

/* ── Brand Colors ────────────────────────────────────── */

export const BrandPalette: Story = {
  render: () => (
    <View style={{ padding: 48, backgroundColor: marketing.canvas, minHeight: '100%' as any }}>
      <Text size={36} weight="700" color="#FFFFFF" fontFamily="Figtree">
        Color Tokens
      </Text>
      <Text size={17} color="#6B7090" fontFamily="Figtree" style={{ marginTop: 8, marginBottom: 8 }}>
        Source: Framer landing pages + product Theme.js
      </Text>

      <SectionTitle>Brand (Shared)</SectionTitle>
      <SectionDesc>Core brand colors used across both marketing and product.</SectionDesc>
      <SwatchRow>
        <Swatch color={brand.purple} name="purple" hex="#6E3CF5" />
        <Swatch color={brand.purpleHover} name="purpleHover" hex="#936DF8" />
        <Swatch color={brand.purpleLight} name="purpleLight" hex="#B8A5E8" />
        <Swatch color={brand.cyan} name="cyan" hex="#6EC6F8" />
        <Swatch color={brand.green} name="green" hex="#22C55E" />
        <Swatch color={brand.amber} name="amber" hex="#F59E0B" />
        <Swatch color={brand.teal} name="teal" hex="#13F3C9" />
      </SwatchRow>
    </View>
  ),
};

/* ── Marketing Surfaces ──────────────────────────────── */

export const MarketingSurfaces: Story = {
  render: () => (
    <View style={{ padding: 48, backgroundColor: marketing.canvas, minHeight: '100%' as any }}>
      <Text size={36} weight="700" color="#FFFFFF" fontFamily="Figtree">
        Marketing Surfaces
      </Text>
      <Text size={17} color="#6B7090" fontFamily="Figtree" style={{ marginTop: 8, marginBottom: 8 }}>
        Source: Framer landing pages
      </Text>

      <SectionTitle>Backgrounds</SectionTitle>
      <SectionDesc>Canvas, card, and footer backgrounds from Framer.</SectionDesc>
      <SwatchRow>
        <Swatch color={marketing.canvas} name="canvas" hex="#0F1A2A" />
        <Swatch color={marketing.canvasDeep} name="canvasDeep" hex="#050A14" />
        <Swatch color={marketing.card} name="card" hex="#0E1120" />
        <Swatch color={marketing.cardHighlight} name="cardHighlight" hex="#152338" />
        <Swatch color={marketing.footer} name="footer" hex="#060912" />
        <Swatch color={marketing.surface} name="surface" hex="#1A1D2E" />
        <Swatch color={marketing.surfaceNavy} name="surfaceNavy" hex="#191F41" />
        <Swatch color={marketing.surfaceDark} name="surfaceDark" hex="#101C2D" />
        <Swatch color={marketing.surfaceAccent} name="surfaceAccent" hex="#182A43" />
      </SwatchRow>

      <SectionTitle>Text Hierarchy</SectionTitle>
      <SectionDesc>From brightest (headings) to dimmest (captions).</SectionDesc>
      <View style={{ gap: 12, marginBottom: 32 }}>
        {[
          { name: 'textHeading', color: marketing.textHeading, hex: '#FFFFFF', sample: 'Page Heading — Primary' },
          { name: 'textBody', color: marketing.textBody, hex: '#A0A5B8', sample: 'Body text — Descriptions and content' },
          { name: 'textMuted', color: marketing.textMuted, hex: '#6B7090', sample: 'Muted — Card descriptions, secondary info' },
          { name: 'textSubtle', color: marketing.textSubtle, hex: '#4A4E66', sample: 'Subtle — Captions, timestamps' },
          { name: 'textDim', color: marketing.textDim, hex: '#3A3E56', sample: 'Dim — Trusted-by company names' },
          { name: 'textLight', color: marketing.textLight, hex: '#E6E9F0', sample: 'Light — Text on dark sections' },
          { name: 'textDisabled', color: marketing.textDisabled, hex: '#828282', sample: 'Disabled — Placeholder / inactive' },
        ].map((item) => (
          <View key={item.name} style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
            <View
              style={{
                width: 32,
                height: 32,
                borderRadius: 8,
                backgroundColor: item.color,
                borderWidth: 1,
                borderColor: 'rgba(255,255,255,0.08)',
              }}
            />
            <View style={{ width: 120 }}>
              <Text size={13} weight="600" color="#FFFFFF" fontFamily="Figtree">{item.name}</Text>
              <Text size={11} color="#6B7090" fontFamily="Figtree">{item.hex}</Text>
            </View>
            <Text size={16} color={item.color} fontFamily="Figtree">{item.sample}</Text>
          </View>
        ))}
      </View>

      <SectionTitle>Borders</SectionTitle>
      <SwatchRow>
        <Swatch color={marketing.border} name="border" hex="#1A1D2E" />
        <Swatch color={marketing.borderSubtle} name="borderSubtle" hex="rgba(130,130,130,0.1)" />
      </SwatchRow>

      <SectionTitle>Accent Tints</SectionTitle>
      <SectionDesc>Translucent tint colors for badge/icon backgrounds.</SectionDesc>
      <SwatchRow>
        <Swatch color={marketing.purpleTint} name="purpleTint" hex="#6E3CF512" />
        <Swatch color={marketing.cyanTint} name="cyanTint" hex="#6EC6F818" />
        <Swatch color={marketing.greenTint} name="greenTint" hex="#22C55E18" />
        <Swatch color={marketing.amberTint} name="amberTint" hex="#F59E0B12" />
      </SwatchRow>
    </View>
  ),
};

/* ── Product Surfaces ────────────────────────────────── */

export const ProductSurfaces: Story = {
  render: () => (
    <View style={{ padding: 48, backgroundColor: product.canvas, minHeight: '100%' as any }}>
      <Text size={36} weight="700" color={product.lunarSilver} fontFamily="Figtree">
        Product Colors
      </Text>
      <Text size={17} color={product.asteroidGray} fontFamily="Figtree" style={{ marginTop: 8, marginBottom: 8 }}>
        Source: Figma Storm Design System
      </Text>

      <SectionTitle>Primitives</SectionTitle>
      <SectionDesc>Core color palette from the Storm Design System.</SectionDesc>
      <SwatchRow>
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
      </SwatchRow>

      <SectionTitle>Semantic</SectionTitle>
      <SectionDesc>Text, backgrounds, and accent colors.</SectionDesc>
      <View style={{ gap: 12, marginBottom: 32 }}>
        {[
          { name: 'textBody', color: product.textBody, hex: '#E6E9F0', sample: 'Primary text — headings, content' },
          { name: 'textSecondary', color: product.textSecondary, hex: '#828282', sample: 'Secondary — helper text, captions' },
          { name: 'textAccent', color: product.textAccent, hex: '#6E3CF5', sample: 'Accent — links, highlights' },
        ].map((item) => (
          <View key={item.name} style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
            <View style={{ width: 32, height: 32, borderRadius: 8, backgroundColor: item.color, borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)' }} />
            <View style={{ width: 120 }}>
              <Text size={13} weight="600" color={product.lunarSilver} fontFamily="Figtree">{item.name}</Text>
              <Text size={11} color={product.asteroidGray} fontFamily="Figtree">{item.hex}</Text>
            </View>
            <Text size={16} color={item.color} fontFamily="Figtree">{item.sample}</Text>
          </View>
        ))}
      </View>

      <SectionTitle>Accents & Status</SectionTitle>
      <SwatchRow>
        <Swatch color={product.primary} name="primary" hex="#6E3CF5" />
        <Swatch color={product.primaryHover} name="primaryHover" hex="#926DF7" />
        <Swatch color={product.secondary} name="secondary" hex="#2D9CDB" />
        <Swatch color={product.success} name="success" hex="#27AE60" />
        <Swatch color={product.error} name="error" hex="#EB5757" />
        <Swatch color={product.warning} name="warning" hex="#F2994A" />
        <Swatch color={product.changeGreen} name="changeGreen" hex="#00B792" />
        <Swatch color={product.changeRed} name="changeRed" hex="#F6506B" />
      </SwatchRow>

      <SectionTitle>Metric Colors</SectionTitle>
      <SectionDesc>Unique colors assigned to each LunarCrush metric.</SectionDesc>
      <SwatchRow>
        {[
          { name: 'Galaxy Score', color: product.metricGalaxyScore, hex: '#FF6B6B' },
          { name: 'AltRank', color: product.metricAltRank, hex: '#FDB827' },
          { name: 'Sentiment', color: product.metricSentiment, hex: '#FFD54F' },
          { name: 'Creators', color: product.metricCreators, hex: '#6D98F2' },
          { name: 'Engagements', color: product.metricEngagements, hex: '#FFA07A' },
          { name: 'Social Dom.', color: product.metricSocialDominance, hex: '#FF8A65' },
          { name: 'Market Cap', color: product.metricMarketCap, hex: '#81C784' },
          { name: 'Market Dom.', color: product.metricMarketDominance, hex: '#4E8098' },
          { name: '24h Volume', color: product.metric24hVolume, hex: '#D97CF0' },
          { name: 'Volatility', color: product.metricVolatility, hex: '#A1887F' },
          { name: 'Circ. Supply', color: product.metricCirculatingSupply, hex: '#9575CD' },
          { name: 'Mentions', color: product.metricMentions, hex: '#68BAC8' },
          { name: 'Followers', color: product.metricFollowers, hex: '#BA68C8' },
          { name: 'Price Up', color: product.changeGreen, hex: '#00B792' },
          { name: 'Price Down', color: product.changeRed, hex: '#F6506B' },
        ].map((item) => (
          <Swatch key={item.name} color={item.color} name={item.name} hex={item.hex} />
        ))}
      </SwatchRow>
    </View>
  ),
};
