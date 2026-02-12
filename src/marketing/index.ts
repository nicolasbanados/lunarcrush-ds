// Theme
export { MarketingThemeProvider, useMarketingTheme, marketingTheme } from './theme';

// Components
export {
  Container,
  Section,
  Button,
  Card,
  CardGrid,
  DotGrid,
  SectionBadge,
  GradientText,
  ChecklistItem,
  Navbar,
  Hero,
  Footer,
  FeatureCard,
  MetricCard,
  PricingCard,
  TrustedBy,
} from './components';

export type {
  ContainerProps,
  SectionProps,
  ButtonProps,
  ButtonVariant,
  CardProps,
  CardGridProps,
  DotGridProps,
  SectionBadgeProps,
  GradientTextProps,
  ChecklistItemProps,
  NavbarProps,
  NavLink,
  NavLinkChild,
  HeroProps,
  FooterProps,
  FeatureCardProps,
  MetricCardProps,
  PricingCardProps,
  TrustedByProps,
} from './components';

// Layout
export { MarketingPage } from './layouts/MarketingPage';

// Hooks
export { useBreakpoint, useIsAbove } from '../hooks/useBreakpoint';

// Examples
export { HomePage } from './examples/HomePage';
