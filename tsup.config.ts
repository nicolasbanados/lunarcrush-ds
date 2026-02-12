import { defineConfig } from 'tsup';

export default defineConfig({
  entry: {
    index: 'src/index.ts',
    tokens: 'src/tokens/index.ts',
    icons: 'src/icons/index.ts',
    marketing: 'src/marketing/index.ts',
    product: 'src/product/index.ts',
  },
  format: ['cjs', 'esm'],
  dts: true,
  splitting: true,
  sourcemap: true,
  clean: true,
  external: ['react', 'react-native', 'react-native-web'],
  treeshake: false,
});
