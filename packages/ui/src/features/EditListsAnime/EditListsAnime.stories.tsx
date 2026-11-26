import { Meta, StoryObj } from '@storybook/nextjs-vite';

import EditListsAnimeFeature, { IEditListsAnimeFeatureProps } from './EditListsAnime.feature';




const component = EditListsAnimeFeature;



type Story = StoryObj<typeof component>

const meta: Meta<typeof component> = {
  title: 'Features/EditListsAnime',
  component,
  tags: ['autodocs']
};

export default meta;



const args: IEditListsAnimeFeatureProps = {
  animeId: '1',
};

export const Playground: Story = {
  args
};