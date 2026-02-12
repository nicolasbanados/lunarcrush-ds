import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { View } from 'react-native';
import { Text } from '../../primitives/Text';
import { Box } from '../../primitives/Box';
import { Divider } from '../../primitives/Divider';
import { GradientText } from '../../marketing/components/GradientText';
import { marketing } from '../colors';
import { fonts, fontWeights, marketingTypeScale, productTypeScale } from '../typography';

const meta = {
  title: 'Foundations/Typography',
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const Label = ({ children }: { children: string }) => (
  <Text size={11} weight="500" color={marketing.textSubtle} fontFamily="Figtree" transform="uppercase" letterSpacing={1}>
    {children}
  </Text>
);

const Row = ({ children }: { children: React.ReactNode }) => (
  <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 24 }}>
    {children}
  </View>
);

/* ── Marketing Type Scale ────────────────────────────── */

export const MarketingTypeScale: Story = {
  render: () => (
    <View style={{ padding: 48, backgroundColor: marketing.canvas, minHeight: '100%' as any }}>
      <Text size={36} weight="700" color="#FFFFFF" fontFamily="Figtree">
        Marketing Type Scale
      </Text>
      <Text size={17} color="#6B7090" fontFamily="Figtree" style={{ marginTop: 8, marginBottom: 32 }}>
        Figtree (sans) + Butler (display serif) — Source: Framer landing pages
      </Text>

      <View style={{ gap: 32 }}>
        {/* Hero */}
        <View style={{ gap: 8 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <Label>hero</Label>
            <Text size={12} color={marketing.textSubtle} fontFamily="Figtree">
              72px / 1.1 / ls: -1 — Butler light + Figtree semibold
            </Text>
          </View>
          <Text size={72} weight="600" color="#FFFFFF" fontFamily="Figtree" letterSpacing={-1} lineHeight={72 * 1.1}>
            Real-Time Social & Market
          </Text>
          <GradientText size={72}>Intelligence Powered by AI</GradientText>
        </View>

        <Divider />

        {/* Display */}
        <View style={{ gap: 8 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <Label>display</Label>
            <Text size={12} color={marketing.textSubtle} fontFamily="Figtree">
              56px / 1.15 / ls: -0.5 — Final CTA headings
            </Text>
          </View>
          <Text size={56} weight="500" color="#FFFFFF" fontFamily="Butler" letterSpacing={-0.5} lineHeight={56 * 1.15}>
            Ready to build with LunarCrush?
          </Text>
        </View>

        <Divider />

        {/* H1 */}
        <View style={{ gap: 8 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <Label>h1</Label>
            <Text size={12} color={marketing.textSubtle} fontFamily="Figtree">
              48px / 1.2 / ls: -0.5 — Section headings
            </Text>
          </View>
          <Text size={48} weight="500" color="#FFFFFF" fontFamily="Butler" letterSpacing={-0.5} lineHeight={48 * 1.2}>
            Build with LunarCrush
          </Text>
        </View>

        <Divider />

        {/* H2 */}
        <View style={{ gap: 8 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <Label>h2</Label>
            <Text size={12} color={marketing.textSubtle} fontFamily="Figtree">
              24px / 1.3 / ls: -0.25 — Sub-headings
            </Text>
          </View>
          <Text size={24} weight="600" color="#FFFFFF" fontFamily="Figtree" letterSpacing={-0.25} lineHeight={24 * 1.3}>
            Social Intelligence for Everyone
          </Text>
        </View>

        <Divider />

        {/* H3 */}
        <View style={{ gap: 8 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <Label>h3</Label>
            <Text size={12} color={marketing.textSubtle} fontFamily="Figtree">
              20px / 1.35 — Card titles
            </Text>
          </View>
          <Text size={20} weight="600" color="#FFFFFF" fontFamily="Figtree" lineHeight={20 * 1.35}>
            LunarCrush Claude Connector
          </Text>
        </View>

        <Divider />

        {/* H4 */}
        <View style={{ gap: 8 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <Label>h4</Label>
            <Text size={12} color={marketing.textSubtle} fontFamily="Figtree">
              18px / 1.4 — Feature titles
            </Text>
          </View>
          <Text size={18} weight="600" color="#FFFFFF" fontFamily="Figtree" lineHeight={18 * 1.4}>
            API Access & Documentation
          </Text>
        </View>

        <Divider />

        {/* bodyLarge */}
        <View style={{ gap: 8 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <Label>bodyLarge</Label>
            <Text size={12} color={marketing.textSubtle} fontFamily="Figtree">
              17px / 1.6 — Section descriptions
            </Text>
          </View>
          <Text size={17} color={marketing.textMuted} fontFamily="Figtree" lineHeight={17 * 1.6} style={{ maxWidth: 576 }}>
            From AI-native integrations to raw API access, choose how you want to plug into real-time social intelligence.
          </Text>
        </View>

        <Divider />

        {/* body */}
        <View style={{ gap: 8 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <Label>body</Label>
            <Text size={12} color={marketing.textSubtle} fontFamily="Figtree">
              14px / 1.6 — Card body, default text
            </Text>
          </View>
          <Text size={14} color={marketing.textBody} fontFamily="Figtree" lineHeight={14 * 1.6}>
            Connect Claude directly to real-time social intelligence. Ask questions in natural language and get instant market insights.
          </Text>
        </View>

        <Divider />

        {/* small */}
        <View style={{ gap: 8 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <Label>small</Label>
            <Text size={12} color={marketing.textSubtle} fontFamily="Figtree">
              13px / 1.5 — Checklist items, footer links
            </Text>
          </View>
          <Text size={13} color={marketing.textBody} fontFamily="Figtree" lineHeight={13 * 1.5}>
            Galaxy Score™ & AltRank™ available in every plan
          </Text>
        </View>

        <Divider />

        {/* caption */}
        <View style={{ gap: 8 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <Label>caption</Label>
            <Text size={12} color={marketing.textSubtle} fontFamily="Figtree">
              12px / 1.5 / ls: 0.5 — Badges, labels
            </Text>
          </View>
          <Text size={12} weight="600" color="#6E3CF5" fontFamily="Figtree" letterSpacing={0.5} lineHeight={12 * 1.5}>
            PRODUCTS
          </Text>
        </View>

        <Divider />

        {/* metric */}
        <View style={{ gap: 8 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <Label>metric</Label>
            <Text size={12} color={marketing.textSubtle} fontFamily="Figtree">
              36px / 1.2 / ls: -0.5 — Stat display numbers
            </Text>
          </View>
          <View style={{ flexDirection: 'row', gap: 40 }}>
            <Text size={36} weight="500" color="#6E3CF5" fontFamily="Figtree" letterSpacing={-0.5}>
              4,000+
            </Text>
            <Text size={36} weight="500" color="#6EC6F8" fontFamily="Figtree" letterSpacing={-0.5}>
              2B+
            </Text>
            <Text size={36} weight="500" color="#22C55E" fontFamily="Figtree" letterSpacing={-0.5}>
              50K+
            </Text>
          </View>
        </View>
      </View>
    </View>
  ),
};

/* ── Font Weights ────────────────────────────────────── */

export const FontWeights: Story = {
  render: () => (
    <View style={{ padding: 48, backgroundColor: marketing.canvas, minHeight: '100%' as any }}>
      <Text size={36} weight="700" color="#FFFFFF" fontFamily="Figtree">
        Font Weights — Figtree
      </Text>
      <Text size={17} color="#6B7090" fontFamily="Figtree" style={{ marginTop: 8, marginBottom: 32 }}>
        Available weights used across marketing components
      </Text>

      <View style={{ gap: 24 }}>
        {([
          { weight: '300' as const, name: 'Light (300)', note: 'Butler display only' },
          { weight: '400' as const, name: 'Regular (400)', note: 'Body text default' },
          { weight: '500' as const, name: 'Medium (500)', note: 'Nav links, metrics, trusted-by' },
          { weight: '600' as const, name: 'Semibold (600)', note: 'Headings, card titles, badges, CTAs' },
          { weight: '700' as const, name: 'Bold (700)', note: 'Logo text' },
        ]).map((item) => (
          <View key={item.weight} style={{ gap: 4 }}>
            <Text size={12} color={marketing.textSubtle} fontFamily="Figtree">
              {item.name} — {item.note}
            </Text>
            <Text size={28} weight={item.weight} color="#FFFFFF" fontFamily="Figtree">
              The quick brown fox jumps over the lazy dog
            </Text>
          </View>
        ))}
      </View>

      <Divider color={marketing.border} />

      <Text size={36} weight="700" color="#FFFFFF" fontFamily="Figtree" style={{ marginTop: 40 }}>
        Display Font — Butler
      </Text>
      <Text size={17} color="#6B7090" fontFamily="Figtree" style={{ marginTop: 8, marginBottom: 32 }}>
        Serif display font for hero and section headings
      </Text>

      <View style={{ gap: 24 }}>
        <View style={{ gap: 4 }}>
          <Text size={12} color={marketing.textSubtle} fontFamily="Figtree">Light (300) — Hero headlines, gradient text</Text>
          <Text size={48} weight="300" color="#FFFFFF" fontFamily="Butler">
            Intelligence Powered by AI
          </Text>
        </View>
        <View style={{ gap: 4 }}>
          <Text size={12} color={marketing.textSubtle} fontFamily="Figtree">Medium (500) — Section headings</Text>
          <Text size={48} weight="500" color="#FFFFFF" fontFamily="Butler">
            Build with LunarCrush
          </Text>
        </View>
      </View>
    </View>
  ),
};

/* ── Product Type Scale ──────────────────────────────── */

export const ProductTypeScale: Story = {
  parameters: {
    backgrounds: { default: 'Product Canvas' },
  },
  render: () => (
    <View style={{ padding: 48, backgroundColor: '#0F1A2A', minHeight: '100%' as any }}>
      <Text size={36} weight="700" color="#E6E9F0" fontFamily="Figtree">
        Product Type Scale
      </Text>
      <Text size={17} color="#828282" fontFamily="Figtree" style={{ marginTop: 8, marginBottom: 32 }}>
        Fakt + Fakt TT + Roboto Mono — Source: Figma Storm Design System
      </Text>

      <View style={{ gap: 20 }}>
        {(Object.entries(productTypeScale) as [string, { fontSize: number; fontWeight: string; fontFamily: string; letterSpacing: number; lineHeight: number }][]).map(
          ([name, scale]) => (
            <View key={name} style={{ gap: 4 }}>
              <View style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}>
                <Text
                  size={11}
                  weight="500"
                  color="#828282"
                  fontFamily="Figtree"
                  transform="uppercase"
                  letterSpacing={1}
                >
                  {name}
                </Text>
                <Text size={11} color="#4F4F4F" fontFamily="Figtree">
                  {scale.fontSize}px / {scale.fontFamily} / w{scale.fontWeight} / lh: {scale.lineHeight}px / ls: {scale.letterSpacing}
                </Text>
              </View>
              <Text
                size={scale.fontSize}
                weight={scale.fontWeight as any}
                color="#E6E9F0"
                fontFamily="Figtree"
                letterSpacing={scale.letterSpacing}
              >
                LunarCrush Social Intelligence
              </Text>
            </View>
          ),
        )}
      </View>
    </View>
  ),
};
