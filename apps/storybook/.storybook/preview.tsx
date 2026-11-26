import '@nekomi/ui/styles';

import '@fontsource-variable/manrope'
import '@fontsource-variable/cormorant-garamond'
import './main.scss'

import React from 'react';
import type { Preview } from '@storybook/nextjs-vite'
import { UIStoreContext } from '@nekomi/ui/shared/types/ui-store-context.ts'



const preview: Preview = {
  decorators: [
    (Story => {
      return <UIStoreContext.Provider value={{
        is_authorized: true,
        user_lists: [
          { name: 'Улюблене', id: 'favorite', icon: <>ICON</>, anime_ids: [] },
          { name: 'Дивлюсь', id: 'watching', icon: <>ICON</>, anime_ids: [] },
          { name: 'Переглянуте', id: 'watched', icon: <>ICON</>, anime_ids: [] },
          { name: 'В планах', id: 'plans', icon: <>ICON</>, anime_ids: [] },
          { name: 'Відкладене', id: 'delayed', icon: <>ICON</>, anime_ids: [] },
        ],
        toggle_user_list_anime(slug) { },
      }}>
        <Story />
      </UIStoreContext.Provider>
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