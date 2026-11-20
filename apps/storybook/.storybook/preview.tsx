import '@nekomi/ui/styles';

import '@fontsource-variable/manrope'
import '@fontsource-variable/cormorant-garamond'
import './main.scss'

import React from 'react';
import type { Preview } from '@storybook/react-vite'



const preview: Preview = {
  decorators: [
    (Story => {
      return <Story />
    })
  ],
  parameters: {
    backgrounds: {
      options: {
        dark: { name: 'dark', value: '#0D0D0D' },
      },
    },

    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: 'todo'
    }
  },
  initialGlobals: {
    backgrounds: { value: 'dark' },
  },
};

export default preview;