import { FC } from 'react';
import { Meta, StoryObj } from '@storybook/nextjs-vite';

import { STORY_AnimeItemData } from '.';

import AnimeItem, { IAnimeItemProps } from './AnimeItem';




const component = AnimeItem;



type Story = StoryObj<typeof component>

const meta: Meta<typeof component> = {
  title: 'Features/AnimeItem',
  component,
  tags: ['autodocs']
};

export default meta;



const args: IAnimeItemProps = {
  ...STORY_AnimeItemData,
  type_title: undefined
};

export const Playground: Story = {
  args
};



export const Demo: FC = () => {
  return <main className="nks-col">
    <AnimeItem {...STORY_AnimeItemData} />

    <hr />

    <AnimeItem {...STORY_AnimeItemData} score={undefined} synopsis={undefined} season_title={undefined} translation_title={undefined} episodes_title={undefined} genres={undefined} />

    <hr />

    <AnimeItem {...STORY_AnimeItemData} synopsis={undefined} season_title={undefined} translation_title={undefined} episodes_title={undefined} />
  </main>;
};