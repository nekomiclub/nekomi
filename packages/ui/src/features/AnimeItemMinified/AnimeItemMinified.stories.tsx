import { Meta, StoryObj } from '@storybook/nextjs-vite';

import { AnimeItemMinified, IAnimeItemMinifiedProps, STORY_AnimeItemMinifiedData } from '.';





const component = AnimeItemMinified;



type Story = StoryObj<typeof component>

const meta: Meta<typeof component> = {
  title: 'Features/AnimeItemMinified',
  component,
  tags: ['autodocs']
};

export default meta;



const args: IAnimeItemMinifiedProps = {
  ...STORY_AnimeItemMinifiedData
};

export const Playground: Story = {
  args
};