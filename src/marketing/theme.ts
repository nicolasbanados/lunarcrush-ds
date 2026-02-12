import React, { createContext, useContext } from 'react';
import { marketingTheme, type MarketingTheme } from '../tokens/marketing-theme';

const MarketingThemeContext = createContext<MarketingTheme>(marketingTheme);

export interface MarketingThemeProviderProps {
  children: React.ReactNode;
  theme?: MarketingTheme;
}

/**
 * Optional theme provider for marketing pages.
 * The marketing theme is static so you can also import `marketingTheme` directly.
 * This provider exists for React-idiomatic access via `useMarketingTheme()`.
 */
export const MarketingThemeProvider: React.FC<MarketingThemeProviderProps> = ({
  children,
  theme = marketingTheme,
}) => {
  return React.createElement(
    MarketingThemeContext.Provider,
    { value: theme },
    children,
  );
};

/** Access the marketing theme from context (or falls back to default) */
export const useMarketingTheme = (): MarketingTheme => {
  return useContext(MarketingThemeContext);
};

/** Direct access to the static theme without needing a provider */
export { marketingTheme } from '../tokens/marketing-theme';
