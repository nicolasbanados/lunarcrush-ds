import type { Preview } from 'storybook';

const preview: Preview = {
  parameters: {
    backgrounds: {
      default: 'Marketing Canvas',
      values: [
        { name: 'Marketing Canvas', value: '#0F1A2A' },
        { name: 'Product Canvas', value: '#0F1A2A' },
        { name: 'Product Deep', value: '#050A14' },
        { name: 'White', value: '#FFFFFF' },
      ],
    },
    layout: 'centered',
  },
};

export default preview;
