import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { View } from 'react-native';
import { Text } from '../../primitives/Text';
import { Divider } from '../../primitives/Divider';
import { marketing, brand } from '../colors';

const meta = {
  title: 'Foundations/Layout',
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const MarketingLayout: Story = {
  render: () => (
    <View style={{ padding: 48, backgroundColor: marketing.canvas, minHeight: '100%' as any }}>
      <Text size={36} weight="700" color="#FFFFFF" fontFamily="Figtree">
        Marketing Layout
      </Text>
      <Text size={17} color="#6B7090" fontFamily="Figtree" style={{ marginTop: 8, marginBottom: 32 }}>
        Page structure and breakpoints from Framer landing pages.
      </Text>

      {/* Max Width */}
      <Text size={20} weight="600" color="#FFFFFF" fontFamily="Figtree" style={{ marginBottom: 16 }}>
        Max Width: 1280px
      </Text>
      <View style={{ marginBottom: 32 }}>
        <View
          style={{
            height: 48,
            maxWidth: 1280,
            backgroundColor: '#6E3CF515',
            borderWidth: 1,
            borderColor: '#6E3CF530',
            borderRadius: 8,
            justifyContent: 'center',
            alignItems: 'center',
            borderStyle: 'dashed' as any,
          }}
        >
          <Text size={12} color={brand.purple} fontFamily="Figtree">1280px — Marketing container max-width</Text>
        </View>
      </View>

      <Divider />

      {/* Breakpoints */}
      <Text size={20} weight="600" color="#FFFFFF" fontFamily="Figtree" style={{ marginTop: 32, marginBottom: 16 }}>
        Breakpoints
      </Text>
      <View style={{ gap: 12, marginBottom: 32 }}>
        {[
          { name: 'sm', value: 810, desc: 'Mobile — < 810px', color: '#22C55E' },
          { name: 'md', value: 1200, desc: 'Tablet / small desktop — < 1200px', color: '#6EC6F8' },
          { name: 'lg', value: 1680, desc: 'Desktop — < 1680px', color: '#6E3CF5' },
          { name: 'xl', value: 1680, desc: 'Wide desktop — >= 1680px', color: '#F59E0B' },
        ].map((bp) => (
          <View key={bp.name} style={{ gap: 4 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: bp.color }} />
              <Text size={14} weight="600" color="#FFFFFF" fontFamily="Figtree">{bp.name}</Text>
              <Text size={12} color="#6B7090" fontFamily="Figtree">{bp.desc}</Text>
            </View>
            {bp.name !== 'xl' && (
              <View
                style={{
                  height: 8,
                  width: Math.min(bp.value / 2, 600),
                  backgroundColor: bp.color + '30',
                  borderRadius: 4,
                  marginLeft: 16,
                }}
              />
            )}
          </View>
        ))}
      </View>

      <Divider />

      {/* Horizontal padding */}
      <Text size={20} weight="600" color="#FFFFFF" fontFamily="Figtree" style={{ marginTop: 32, marginBottom: 16 }}>
        Section Vertical Rhythm (Framer)
      </Text>
      <View style={{ gap: 12, marginBottom: 32 }}>
        {[
          { name: 'Nav Height', value: 112, desc: '112px — Framer navbar height' },
          { name: 'Section Padding', value: 120, desc: '120px — Top/bottom per section' },
          { name: 'Section Gap', value: 56, desc: '56px — Between badge → heading → desc' },
          { name: 'Card Padding', value: 60, desc: '60px — Internal card padding' },
          { name: 'Card Gap', value: 20, desc: '20px — Between grid cards' },
        ].map((item) => (
          <View key={item.name} style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
            <View style={{ width: 120 }}>
              <Text size={13} weight="600" color="#FFFFFF" fontFamily="Figtree">{item.name}</Text>
            </View>
            <View style={{ height: 24, width: item.value / 2, backgroundColor: '#6E3CF530', borderRadius: 4 }} />
            <Text size={12} color="#6B7090" fontFamily="Figtree">{item.desc}</Text>
          </View>
        ))}
      </View>

      <Divider />

      <Text size={20} weight="600" color="#FFFFFF" fontFamily="Figtree" style={{ marginTop: 32, marginBottom: 16 }}>
        Horizontal Padding
      </Text>
      <View style={{ gap: 16, marginBottom: 32 }}>
        {[
          { name: 'Navbar', padding: 80, desc: 'px-20 (80px)' },
          { name: 'Hero', padding: 80, desc: 'px-20 (80px)' },
          { name: 'Section', padding: 112, desc: 'px-28 (112px)' },
          { name: 'Footer', padding: 112, desc: 'px-28 (112px)' },
        ].map((item) => (
          <View key={item.name} style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
            <View style={{ width: 80 }}>
              <Text size={13} weight="600" color="#FFFFFF" fontFamily="Figtree">{item.name}</Text>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <View style={{ width: item.padding / 2, height: 32, backgroundColor: '#6E3CF515', borderRadius: 4 }} />
              <View style={{ width: 120, height: 32, backgroundColor: marketing.card, borderRadius: 4, justifyContent: 'center', alignItems: 'center' }}>
                <Text size={11} color="#6B7090" fontFamily="Figtree">content</Text>
              </View>
              <View style={{ width: item.padding / 2, height: 32, backgroundColor: '#6E3CF515', borderRadius: 4 }} />
            </View>
            <Text size={12} color="#6B7090" fontFamily="Figtree">{item.desc}</Text>
          </View>
        ))}
      </View>

      <Divider />

      {/* Card Grid */}
      <Text size={20} weight="600" color="#FFFFFF" fontFamily="Figtree" style={{ marginTop: 32, marginBottom: 16 }}>
        Card Grid Pattern
      </Text>
      <Text size={14} color="#6B7090" fontFamily="Figtree" style={{ marginBottom: 16 }}>
        Cards use flex: 1 with gap: 20px (cardGap). Typically 3 or 4 columns.
      </Text>
      <View style={{ flexDirection: 'row', gap: 20, marginBottom: 8 }}>
        {[1, 2, 3].map((i) => (
          <View
            key={i}
            style={{
              flex: 1,
              height: 100,
              backgroundColor: marketing.card,
              borderWidth: 1,
              borderColor: marketing.border,
              borderRadius: 16,
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <Text size={12} color="#6B7090" fontFamily="Figtree">Card {i}</Text>
          </View>
        ))}
      </View>
      <Text size={11} color={marketing.textSubtle} fontFamily="Figtree">
        gap: 20px — bg: #0E1120 — border: #1A1D2E — radius: 16px — padding: 32px
      </Text>
    </View>
  ),
};

export const ProductLayout: Story = {
  parameters: {
    backgrounds: { default: 'Product Canvas' },
  },
  render: () => (
    <View style={{ padding: 48, backgroundColor: '#0F1A2A', minHeight: '100%' as any }}>
      <Text size={36} weight="700" color="#E6E9F0" fontFamily="Figtree">
        Product Layout
      </Text>
      <Text size={17} color="#828282" fontFamily="Figtree" style={{ marginTop: 8, marginBottom: 32 }}>
        App structure from Storm Design System — 8px grid, mobile-first.
      </Text>

      <View style={{ gap: 24 }}>
        {[
          { label: 'Max Width', value: '1440px' },
          { label: 'Header Height (Mobile)', value: '48px' },
          { label: 'Header Height (Desktop)', value: '72px' },
          { label: 'Bottom Menu Height', value: '60px' },
          { label: 'Spacing Unit', value: '8px' },
        ].map((item) => (
          <View key={item.label} style={{ flexDirection: 'row', gap: 16 }}>
            <Text size={14} weight="600" color="#E6E9F0" fontFamily="Figtree" style={{ width: 200 }}>
              {item.label}
            </Text>
            <Text size={14} color="#828282" fontFamily="Figtree">{item.value}</Text>
          </View>
        ))}
      </View>

      <Divider color="#333333" />

      <Text size={20} weight="600" color="#E6E9F0" fontFamily="Figtree" style={{ marginTop: 32, marginBottom: 16 }}>
        Product Breakpoints
      </Text>
      <View style={{ gap: 12 }}>
        {[
          { name: 'sm', value: 640 },
          { name: 'md', value: 768 },
          { name: 'lg', value: 1024 },
          { name: 'xl', value: 1280 },
        ].map((bp) => (
          <View key={bp.name} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <Text size={13} weight="600" color="#E6E9F0" fontFamily="Figtree" style={{ width: 32 }}>
              {bp.name}
            </Text>
            <View
              style={{
                height: 24,
                width: bp.value / 3,
                backgroundColor: '#13F3C920',
                borderRadius: 4,
              }}
            />
            <Text size={12} color="#828282" fontFamily="Figtree">{bp.value}px</Text>
          </View>
        ))}
      </View>
    </View>
  ),
};
