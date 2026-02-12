import React, { createContext, useContext } from 'react';
import { productTheme, type ProductTheme } from '../tokens/product-theme';

const ProductThemeContext = createContext<ProductTheme>(productTheme);

export interface ProductThemeProviderProps {
  children: React.ReactNode;
  theme?: ProductTheme;
}

/** Placeholder — product theme provider for future use */
export const ProductThemeProvider: React.FC<ProductThemeProviderProps> = ({
  children,
  theme = productTheme,
}) => {
  return React.createElement(
    ProductThemeContext.Provider,
    { value: theme },
    children,
  );
};

export const useProductTheme = (): ProductTheme => {
  return useContext(ProductThemeContext);
};

export { productTheme } from '../tokens/product-theme';
