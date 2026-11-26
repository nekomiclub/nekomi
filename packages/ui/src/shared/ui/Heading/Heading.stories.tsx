import { Meta, StoryObj } from '@storybook/nextjs-vite';

import Heading, { IHeadingProps } from './Heading';




const component = Heading;



type Story = StoryObj<typeof component>

const meta: Meta<typeof component> = {
  title: 'UI/Heading',
  component,
  tags: ['autodocs']
};

export default meta;



const args: IHeadingProps = {
  glyph: '#',
  title: 'Title',
  size: 'md',
  slideNextDisabled: true,
  slidePrevDisabled: false,
  slideNext() { },
  slidePrev() { },
};

export const Playground: Story = {
  args
};