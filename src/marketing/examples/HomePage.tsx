/**
 * LunarCrush Home Page — built entirely with @lunarcrush/ds marketing components.
 *
 * This example recreates the marketing landing page at lunarcrush.com
 * using only design system primitives and marketing components.
 *
 * Usage in an Expo web project:
 *   import { HomePage } from '@lunarcrush/ds/marketing';
 *   // or: import { HomePage } from '../path/to/examples/HomePage';
 */

import React from 'react';
import { View } from 'react-native';
import { Text } from '../../primitives/Text';
import { Divider } from '../../primitives/Divider';
import { Icon } from '../../icons/Icon';
import {
  Lightning,
  Code,
  Compass,
  DeviceMobile,
  Stack,
  Sparkle,
  ArrowRight,
  Package,
  Lightbulb,
  CurrencyCircleDollar,
  Buildings,
  Check,
  Planet,
  XLogo,
  DiscordLogo,
  TelegramLogo,
} from '@phosphor-icons/react';
import { MarketingPage } from '../layouts/MarketingPage';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { Section } from '../components/Section';
import { SectionBadge } from '../components/SectionBadge';
import { Card } from '../components/Card';
import { FeatureCard } from '../components/FeatureCard';
import { MetricCard } from '../components/MetricCard';
import { PricingCard } from '../components/PricingCard';
import { ChecklistItem } from '../components/ChecklistItem';
import { Button } from '../components/Button';
import { GradientText } from '../components/GradientText';
import { TrustedBy } from '../components/TrustedBy';
import { Footer } from '../components/Footer';
import { CardGrid } from '../components/CardGrid';
import { brand, marketing } from '../../tokens/colors';
import { sectionSpacing } from '../../tokens/spacing';

// ─── Page Component ──────────────────────────────────────────────────────────

export const HomePage: React.FC = () => (
  <MarketingPage>
    {/* ─── Nav ─────────────────────────────────────────── */}
    <Navbar
      logo={
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Icon icon={Planet} color={brand.purple} size={24} weight="duotone" />
          <Text size={20} weight="700" color={brand.white} fontFamily="Figtree">
            LunarCrush
          </Text>
        </View>
      }
      links={[
        { label: 'Product' },
        { label: 'Use Cases' },
        { label: 'Pricing' },
        { label: 'Enterprise' },
      ]}
      loginLink={{ label: 'Log in' }}
      cta={{ label: 'Sign Up' }}
    />

    {/* ─── Hero ─────────────────────────────────────────── */}
    <Hero
      badge={{
        label: 'Now available \u00b7 LunarCrush for Claude',
        icon: <Icon icon={Sparkle} color={brand.purple} size={14} weight="fill" />,
      }}
      headlineSans="Real-Time Social & Market"
      headlineSerif="Intelligence Powered by AI"
      description={
        'Build smarter with the world\u2019s largest crypto social dataset.\n' +
        'Integrate real-time sentiment, trends, and market signals\n' +
        'into your AI workflows and applications.'
      }
      primaryCta={{
        label: 'Get Started Free',
        icon: <Icon icon={ArrowRight} color="#FFFFFF" size={16} weight="bold" />,
      }}
      secondaryCta={{ label: 'View Products' }}
      footer={
        <TrustedBy names={['ANTHROPIC', 'CURSOR', 'WINDSURF', 'COINBASE']} />
      }
    />

    <Divider />

    {/* ─── Products Section ─────────────────────────────── */}
    <Section>
      <SectionBadge
        label="Products"
        icon={<Icon icon={Package} color={brand.purple} size={14} />}
      />
      <Text
        size={48}
        weight="500"
        color={brand.white}
        fontFamily="Butler"
        letterSpacing={-0.5}
        lineHeight={48 * 1.2}
        align="center"
      >
        Build with LunarCrush
      </Text>
      <Text
        size={17}
        color={marketing.textMuted}
        fontFamily="Figtree"
        lineHeight={17 * 1.6}
        align="center"
        style={{ maxWidth: 576 }}
      >
        From AI-native integrations to raw API access, choose how{'\n'}
        you want to plug into real-time social intelligence.
      </Text>

      <CardGrid columns={3}>
        <FeatureCard
          title="LunarCrush Claude Connector"
          description="Connect Claude directly to real-time social intelligence. Ask questions in natural language and get instant market insights."
          icon={<Icon icon={Lightning} color={brand.purple} size={24} />}
          accentColor={brand.purple}
          iconTint={marketing.purpleTint}
          onPreviewPress={() => {}}
          onLinkPress={() => {}}
        />
        <FeatureCard
          title="LunarCrush for Claude Code"
          description="Bring social data directly into your coding workflow. Build with real-time crypto intelligence right from your editor."
          icon={<Icon icon={Code} color={brand.cyan} size={24} />}
          accentColor={brand.cyan}
          iconTint={marketing.cyanTint}
          onPreviewPress={() => {}}
          onLinkPress={() => {}}
        />
        <FeatureCard
          title="API"
          description="Programmatic access to social metrics, sentiment scores, and market data for 4,000+ coins and 50K+ NFT collections."
          icon={<Icon icon={Code} color={brand.green} size={24} />}
          accentColor={brand.green}
          iconTint={marketing.greenTint}
          onPreviewPress={() => {}}
          onLinkPress={() => {}}
        />
        <FeatureCard
          title="Discover"
          description="Explore trending topics, emerging narratives, and sentiment shifts across the entire crypto social landscape."
          icon={<Icon icon={Compass} color={brand.amber} size={24} />}
          accentColor={brand.amber}
          iconTint={marketing.amberTint}
          onPreviewPress={() => {}}
          onLinkPress={() => {}}
        />
        <FeatureCard
          title="Custom Collections"
          description="Build tailored data streams across any combination of assets and topics. Your data, organized your way."
          icon={<Icon icon={Stack} color={brand.purpleLight} size={24} />}
          accentColor={brand.purpleLight}
          iconTint={marketing.purpleTint}
          onPreviewPress={() => {}}
          onLinkPress={() => {}}
        />
      </CardGrid>
    </Section>

    <Divider />

    {/* ─── Use Cases Section ────────────────────────────── */}
    <Section>
      <SectionBadge
        label="Use Cases"
        color={brand.cyan}
        tint={marketing.cyanTint}
        icon={<Icon icon={Lightbulb} color={brand.cyan} size={14} />}
      />
      <Text
        size={48}
        weight="500"
        color={brand.white}
        fontFamily="Butler"
        letterSpacing={-0.5}
        lineHeight={48 * 1.2}
        align="center"
      >
        Built for every workflow
      </Text>
      <Text
        size={17}
        color={marketing.textMuted}
        fontFamily="Figtree"
        lineHeight={17 * 1.6}
        align="center"
        style={{ maxWidth: 576 }}
      >
        Whether you're trading, building, or managing a fund,{'\n'}
        LunarCrush gives you the social edge.
      </Text>

      <View style={{ flexDirection: 'row', gap: sectionSpacing.cardGap, width: '100%' }}>
        {/* Investors */}
        <Card gap={24} style={{ flex: 1 }}>
          <Text size={20} weight="600" color={brand.white} fontFamily="Figtree">
            Investors & Traders
          </Text>
          <Text
            size={14}
            color={marketing.textMuted}
            fontFamily="Figtree"
            lineHeight={14 * 1.6}
          >
            Use social sentiment to inform trading decisions. Track Galaxy Score,
            AltRank, and real-time market signals to stay ahead of price moves.
          </Text>
          <View style={{ gap: 12 }}>
            <ChecklistItem label="Galaxy Score™ & AltRank™" color={brand.purple} icon={<Icon icon={Check} color={brand.purple} size={16} weight="bold" />} />
            <ChecklistItem label="Social sentiment signals" color={brand.purple} icon={<Icon icon={Check} color={brand.purple} size={16} weight="bold" />} />
            <ChecklistItem label="Real-time trending alerts" color={brand.purple} icon={<Icon icon={Check} color={brand.purple} size={16} weight="bold" />} />
          </View>
        </Card>

        {/* Developers */}
        <Card gap={24} style={{ flex: 1 }}>
          <Text size={20} weight="600" color={brand.white} fontFamily="Figtree">
            Developers & Builders
          </Text>
          <Text
            size={14}
            color={marketing.textMuted}
            fontFamily="Figtree"
            lineHeight={14 * 1.6}
          >
            Build applications powered by social intelligence. Use the API and
            MCP integrations to add LunarCrush data to any product or workflow.
          </Text>
          <View style={{ gap: 12 }}>
            <ChecklistItem label="REST API & MCP server" color={brand.cyan} icon={<Icon icon={Check} color={brand.cyan} size={16} weight="bold" />} />
            <ChecklistItem label="Claude & AI agent ready" color={brand.cyan} icon={<Icon icon={Check} color={brand.cyan} size={16} weight="bold" />} />
            <ChecklistItem label="Comprehensive documentation" color={brand.cyan} icon={<Icon icon={Check} color={brand.cyan} size={16} weight="bold" />} />
          </View>
        </Card>

        {/* Enterprise */}
        <Card gap={24} style={{ flex: 1 }}>
          <Text size={20} weight="600" color={brand.white} fontFamily="Figtree">
            Enterprise & Funds
          </Text>
          <Text
            size={14}
            color={marketing.textMuted}
            fontFamily="Figtree"
            lineHeight={14 * 1.6}
          >
            Hedge funds, exchanges, and research teams rely on LunarCrush for
            institutional-grade social intelligence at scale.
          </Text>
          <View style={{ gap: 12 }}>
            <ChecklistItem label="Dedicated account management" color={brand.amber} icon={<Icon icon={Check} color={brand.amber} size={16} weight="bold" />} />
            <ChecklistItem label="Custom data pipelines" color={brand.amber} icon={<Icon icon={Check} color={brand.amber} size={16} weight="bold" />} />
            <ChecklistItem label="SLA & priority support" color={brand.amber} icon={<Icon icon={Check} color={brand.amber} size={16} weight="bold" />} />
          </View>
        </Card>
      </View>
    </Section>

    <Divider />

    {/* ─── Metrics Section ──────────────────────────────── */}
    <Section>
      <Text
        size={48}
        weight="500"
        color={brand.white}
        fontFamily="Butler"
        letterSpacing={-0.5}
        lineHeight={48 * 1.2}
        align="center"
      >
        The data behind the intelligence
      </Text>
      <View style={{ flexDirection: 'row', gap: 24, width: '100%' }}>
        <MetricCard value="4,000+" label="Coins Tracked" color={brand.purple} />
        <MetricCard value="2B+" label="Social Posts Analyzed" color={brand.cyan} />
        <MetricCard value="50K+" label="NFT Collections" color={brand.green} />
        <MetricCard value="Real-Time" label="Data Updates" color={brand.amber} />
      </View>
    </Section>

    <Divider />

    {/* ─── Pricing Section ──────────────────────────────── */}
    <Section>
      <SectionBadge
        label="Pricing"
        color={brand.green}
        tint={marketing.greenTint}
        icon={<Icon icon={CurrencyCircleDollar} color={brand.green} size={14} />}
      />
      <Text
        size={48}
        weight="500"
        color={brand.white}
        fontFamily="Butler"
        letterSpacing={-0.5}
        lineHeight={48 * 1.2}
        align="center"
      >
        Simple, transparent pricing
      </Text>
      <Text
        size={17}
        color={marketing.textMuted}
        fontFamily="Figtree"
        lineHeight={17 * 1.6}
        align="center"
        style={{ maxWidth: 576 }}
      >
        Start free, then scale as you grow. Every plan includes{'\n'}
        access to real-time social intelligence.
      </Text>

      <View style={{ flexDirection: 'row', gap: sectionSpacing.cardGap, width: '100%' }}>
        <PricingCard
          name="Individual"
          description="Starter access to the LunarCrush app, limited API calls and MCP server integration into LLMs."
          price="$72"
          ctaLabel="CHOOSE INDIVIDUAL"
          accentColor={brand.green}
          features={[
            { title: 'LunarCrush App', description: 'Individual user access + a friend' },
            { title: 'Agents', description: 'Prompting + 1 agent, 1 million tokens/day' },
            { title: 'Custom Terms', description: '1 collection, standard processing' },
            { title: 'API', description: 'Limited endpoints, 10 requests/min, 2,000/day' },
            { title: 'MCP Server', description: 'All tools within API limits' },
            { title: 'Support', description: 'Support portal' },
          ]}
        />
        <PricingCard
          name="Builder"
          description="Enhanced app access for small teams, enhanced API endpoints, powerful MCP integrations and support from real humans."
          price="$240"
          ctaLabel="CHOOSE BUILDER"
          accentColor={brand.purple}
          features={[
            { title: 'LunarCrush App', description: 'Shared team access, up to 5 seats' },
            { title: 'Agents', description: 'Prompting + max 10 agents, 10M tokens/day' },
            { title: 'Custom Terms', description: 'Up to 20 collections, priority processing' },
            { title: 'API', description: 'All endpoints, 100 requests/min, 20,000/day' },
            { title: 'MCP Server', description: 'All tools within API limits' },
            { title: 'Support', description: 'Priority human support' },
          ]}
        />
        <PricingCard
          name="Scale"
          description="Broader app access for larger teams, increased API access, MCP integrations and priority support from real humans."
          price="$720"
          ctaLabel="CHOOSE SCALE"
          accentColor={brand.green}
          features={[
            { title: 'LunarCrush App', description: 'Shared team access, up to 10 seats' },
            { title: 'Agents', description: 'Up to 50 agents, 30M tokens/day' },
            { title: 'Custom Terms', description: 'Up to 100 collections, priority processing' },
            { title: 'API', description: 'All endpoints, 500 requests/min, 100,000/day' },
            { title: 'MCP Server', description: 'All tools within API limits' },
            { title: 'Support', description: 'Premium human support' },
          ]}
        />
        <PricingCard
          name="Enterprise"
          description="Customized plans for teams with premium API access, support and more."
          priceLabel="Contact Sales"
          ctaLabel="GET PRICING"
          accentColor={brand.purple}
          features={[
            { title: 'LunarCrush App', description: 'Organization access' },
            { title: 'Agents', description: 'Custom' },
            { title: 'Custom Terms', description: 'Custom' },
            { title: 'API', description: 'Custom' },
            { title: 'MCP Server', description: 'Custom' },
            { title: 'Support', description: 'Custom' },
          ]}
        />
      </View>
    </Section>

    <Divider />

    {/* ─── Enterprise CTA ───────────────────────────────── */}
    <Section>
      <SectionBadge
        label="Enterprise"
        color={brand.amber}
        tint={marketing.amberTint}
        icon={<Icon icon={Buildings} color={brand.amber} size={14} />}
      />
      <Text
        size={48}
        weight="500"
        color={brand.white}
        fontFamily="Butler"
        letterSpacing={-0.5}
        lineHeight={48 * 1.2}
        align="center"
        style={{ maxWidth: 768 }}
      >
        Enterprise-grade social{'\n'}intelligence at scale
      </Text>
      <Text
        size={17}
        color={marketing.textMuted}
        fontFamily="Figtree"
        lineHeight={17 * 1.6}
        align="center"
        style={{ maxWidth: 640 }}
      >
        The world's leading hedge funds, exchanges, and research teams trust
        LunarCrush for institutional-quality crypto social data.
      </Text>
      <Button label="Talk to Sales" variant="primary" />
    </Section>

    <Divider />

    {/* ─── Final CTA ────────────────────────────────────── */}
    <Section paddingY={112}>
      <Text
        size={56}
        weight="500"
        color={brand.white}
        fontFamily="Butler"
        letterSpacing={-0.5}
        lineHeight={56 * 1.15}
        align="center"
        style={{ maxWidth: 640 }}
      >
        Ready to build with{'\n'}LunarCrush?
      </Text>
      <Text
        size={18}
        color={marketing.textMuted}
        fontFamily="Figtree"
        lineHeight={18 * 1.6}
        align="center"
        style={{ maxWidth: 448 }}
      >
        Start integrating real-time social intelligence{'\n'}
        into your workflows today. Free tier available.
      </Text>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
        <Button label="Get Started Free" variant="primary" />
        <Button label="Talk to Sales" variant="outline" />
      </View>
      <Text
        size={13}
        color={marketing.textSubtle}
        fontFamily="Figtree"
      >
        No credit card required {'\u00b7'} Free tier for developers {'\u00b7'} Enterprise plans available
      </Text>
    </Section>

    <Divider />

    {/* ─── Footer ───────────────────────────────────────── */}
    <Footer
      logo={
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Icon icon={Planet} color={brand.purple} size={20} weight="duotone" />
          <Text size={18} weight="700" color={brand.white} fontFamily="Figtree">
            LunarCrush
          </Text>
        </View>
      }
      tagline="Real-time social intelligence for crypto and web3."
      columns={[
        {
          title: 'Product',
          links: [
            { label: 'Claude Connector' },
            { label: 'For Claude Code' },
            { label: 'API' },
            { label: 'Discover' },
            { label: 'Custom Collections' },
          ],
        },
        {
          title: 'Use Cases',
          links: [
            { label: 'Investors & Traders' },
            { label: 'Developers & Builders' },
            { label: 'Enterprise & Funds' },
          ],
        },
        {
          title: 'Developers',
          links: [
            { label: 'Documentation' },
            { label: 'API Reference' },
            { label: 'GitHub' },
          ],
        },
        {
          title: 'Company',
          links: [
            { label: 'About' },
            { label: 'Blog' },
            { label: 'Careers' },
          ],
        },
      ]}
      copyright="\u00a9 2026 LunarCrush. All rights reserved."
      socialLinks={[
        { label: 'Twitter', icon: <Icon icon={XLogo} color={marketing.textMuted} size={18} /> },
        { label: 'Discord', icon: <Icon icon={DiscordLogo} color={marketing.textMuted} size={18} /> },
        { label: 'Telegram', icon: <Icon icon={TelegramLogo} color={marketing.textMuted} size={18} /> },
      ]}
    />
  </MarketingPage>
);

HomePage.displayName = 'HomePage';
