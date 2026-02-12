import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { View, TextInput } from 'react-native';
import { Text } from '../../primitives/Text';
import { brand, marketing } from '../../tokens/colors';
import type { IconProps as PhosphorIconProps } from '@phosphor-icons/react';
import {
  DeviceMobile,
  Code,
  Compass,
  Lightning,
  Stack,
  ArrowRight,
  Check,
  MagnifyingGlass,
  X,
  Package,
  Lightbulb,
  CurrencyCircleDollar,
  Buildings,
  Sparkle,
  XLogo,
  DiscordLogo,
  TelegramLogo,
  Planet,
  Rocket,
  ChartLineUp,
  Globe,
  ShieldCheck,
  Users,
} from '@phosphor-icons/react';

// ─── Helpers ─────────────────────────────────────────────────────────────────

type PhosphorComponent = React.ComponentType<PhosphorIconProps>;

const ICONS: { name: string; component: PhosphorComponent }[] = [
  { name: 'DeviceMobile', component: DeviceMobile },
  { name: 'Code', component: Code },
  { name: 'Compass', component: Compass },
  { name: 'Lightning', component: Lightning },
  { name: 'Stack', component: Stack },
  { name: 'ArrowRight', component: ArrowRight },
  { name: 'Check', component: Check },
  { name: 'MagnifyingGlass', component: MagnifyingGlass },
  { name: 'X', component: X },
  { name: 'Package', component: Package },
  { name: 'Lightbulb', component: Lightbulb },
  { name: 'CurrencyCircleDollar', component: CurrencyCircleDollar },
  { name: 'Buildings', component: Buildings },
  { name: 'Sparkle', component: Sparkle },
  { name: 'XLogo', component: XLogo },
  { name: 'DiscordLogo', component: DiscordLogo },
  { name: 'TelegramLogo', component: TelegramLogo },
  { name: 'Planet', component: Planet },
  { name: 'Rocket', component: Rocket },
  { name: 'ChartLineUp', component: ChartLineUp },
  { name: 'Globe', component: Globe },
  { name: 'ShieldCheck', component: ShieldCheck },
  { name: 'Users', component: Users },
];

const SIZES = [16, 20, 24, 32] as const;
const WEIGHTS = ['thin', 'light', 'regular', 'bold', 'fill', 'duotone'] as const;
const BRAND_COLORS = [
  { name: 'purple', value: brand.purple },
  { name: 'cyan', value: brand.cyan },
  { name: 'green', value: brand.green },
  { name: 'amber', value: brand.amber },
  { name: 'teal', value: brand.teal },
  { name: 'textBody', value: marketing.textBody },
] as const;

// ─── Story Meta ──────────────────────────────────────────────────────────────

const IconCatalogComponent: React.FC = () => {
  const [filter, setFilter] = useState('');
  const filtered = ICONS.filter((i) =>
    i.name.toLowerCase().includes(filter.toLowerCase()),
  );

  return (
    <View style={{ padding: 32, gap: 48 }}>
      {/* Search */}
      <View style={{ gap: 12 }}>
        <Text size={24} weight="600" color={brand.white} fontFamily="Figtree">
          Icon Catalog
        </Text>
        <Text size={14} color={marketing.textMuted} fontFamily="Figtree">
          {ICONS.length} curated Phosphor icons available in the design system.
        </Text>
        <TextInput
          value={filter}
          onChangeText={setFilter}
          placeholder="Filter icons..."
          placeholderTextColor={marketing.textSubtle}
          style={{
            backgroundColor: marketing.card,
            borderWidth: 1,
            borderColor: marketing.border,
            borderRadius: 8,
            paddingHorizontal: 12,
            paddingVertical: 8,
            color: brand.white,
            fontFamily: 'Figtree',
            fontSize: 14,
            maxWidth: 320,
          }}
        />
      </View>

      {/* All icons at default size */}
      <View style={{ gap: 16 }}>
        <Text size={18} weight="600" color={brand.white} fontFamily="Figtree">
          All Icons (24px, regular)
        </Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {filtered.map(({ name, component: IC }) => (
            <View
              key={name}
              style={{
                width: 96,
                height: 88,
                backgroundColor: marketing.card,
                borderWidth: 1,
                borderColor: marketing.border,
                borderRadius: 12,
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                padding: 8,
              }}
            >
              <IC size={24} color={marketing.textBody} weight="regular" />
              <Text
                size={10}
                color={marketing.textMuted}
                fontFamily="Figtree"
                align="center"
              >
                {name}
              </Text>
            </View>
          ))}
        </View>
      </View>

      {/* Sizes */}
      <View style={{ gap: 16 }}>
        <Text size={18} weight="600" color={brand.white} fontFamily="Figtree">
          Sizes
        </Text>
        <View style={{ flexDirection: 'row', gap: 32, alignItems: 'flex-end' }}>
          {SIZES.map((size) => (
            <View key={size} style={{ alignItems: 'center', gap: 8 }}>
              <Rocket size={size} color={brand.purple} weight="regular" />
              <Text size={11} color={marketing.textMuted} fontFamily="Figtree">
                {size}px
              </Text>
            </View>
          ))}
        </View>
      </View>

      {/* Weights */}
      <View style={{ gap: 16 }}>
        <Text size={18} weight="600" color={brand.white} fontFamily="Figtree">
          Weights
        </Text>
        <View style={{ flexDirection: 'row', gap: 24 }}>
          {WEIGHTS.map((weight) => (
            <View key={weight} style={{ alignItems: 'center', gap: 8 }}>
              <Rocket size={32} color={brand.purple} weight={weight} />
              <Text size={11} color={marketing.textMuted} fontFamily="Figtree">
                {weight}
              </Text>
            </View>
          ))}
        </View>
      </View>

      {/* Brand colors */}
      <View style={{ gap: 16 }}>
        <Text size={18} weight="600" color={brand.white} fontFamily="Figtree">
          Brand Colors
        </Text>
        <View style={{ flexDirection: 'row', gap: 24 }}>
          {BRAND_COLORS.map(({ name, value }) => (
            <View key={name} style={{ alignItems: 'center', gap: 8 }}>
              <Rocket size={32} color={value} weight="regular" />
              <Text size={11} color={marketing.textMuted} fontFamily="Figtree">
                {name}
              </Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
};

const meta = {
  title: 'Icons/Icon Catalog',
  component: IconCatalogComponent,
  parameters: {
    layout: 'fullscreen',
    backgrounds: { default: 'dark', values: [{ name: 'dark', value: marketing.canvas }] },
  },
} satisfies Meta<typeof IconCatalogComponent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Catalog: Story = {};
