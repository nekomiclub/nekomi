import { Meta, StoryObj } from '@storybook/nextjs-vite';

import { STORY_AnimeItemData } from '#ui/features/AnimeItem';

import AnimeItemSliderWidget, { IAnimeSliderWidgetProps } from './AnimeItemSlider';




const component = AnimeItemSliderWidget;



type Story = StoryObj<typeof component>

const meta: Meta<typeof component> = {
  title: 'Widgets/AnimeItemSlider',
  component,
  tags: ['autodocs']
};

export default meta;



const args: IAnimeSliderWidgetProps = {
  glyph: '#',
  title: 'Title',
  headingSize: 'md',
  items: [
    STORY_AnimeItemData,
    STORY_AnimeItemData,
    STORY_AnimeItemData,
    STORY_AnimeItemData,
    STORY_AnimeItemData,
    STORY_AnimeItemData,
  ]
};

export const Playground: Story = {
  args
};