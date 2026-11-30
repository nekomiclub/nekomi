import { FC } from 'react';
import { Meta, StoryObj } from '@storybook/nextjs-vite';

import StyledAvatar, { IStyledAvatarProps } from './StyledAvatar';




const component = StyledAvatar;



type Story = StoryObj<typeof component>

const meta: Meta<typeof component> = {
  title: 'UI/Avatar',
  component,
  tags: ['autodocs']
};

export default meta;



const args: IStyledAvatarProps = {
  src: 'https://cdn.nekomi.club/~default/user-avatar.webp',
  name: 'username',
  width: 256,
  height: 256
};

export const Playground: Story = {
  args
};



export const Demo: FC = () => {
  return <main className="nks-col">
    <StyledAvatar src="asas" width={256} height={256} name="username" />
  </main>;
};