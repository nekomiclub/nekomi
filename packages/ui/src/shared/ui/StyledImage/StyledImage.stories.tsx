import { FC } from 'react';
import { Meta, StoryObj } from '@storybook/nextjs-vite';

import StyledImage, { IStyledImageProps } from './StyledImage';

import { TextLG } from '../StyledText';



const component = StyledImage;



type Story = StoryObj<typeof component>

const meta: Meta<typeof component> = {
  title: 'UI/Image',
  component,
  tags: ['autodocs']
};

export default meta;



const args: IStyledImageProps = {
  src: 'https://cdn.nekomi.club/~default/anime-poster.webp',
  width: '450px',
  height: '640px'
};

export const Playground: Story = {
  args
};



export const Demo: FC = () => {
  return <main className="nks-col">
    <StyledImage src="assa" width={500} height={500} borderRadius={32} />

    <hr />

    <TextLG text={`With hidden fallback`} />
    <StyledImage src="assa" width={500} height={500} hideFallback />
  </main>;
};