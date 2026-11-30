import { FC } from 'react';
import { Meta, StoryObj } from '@storybook/nextjs-vite';

import { StyledMenuRoot, StyledMenuTrigger } from '.';

import StyledMenu from './StyledMenu';

import { StyledButton } from '../StyledButton';



const component = StyledMenu;



type Story = StoryObj<typeof component>

const meta: Meta<typeof component> = {
  title: 'UI/StyledMenu',
  component,
  tags: ['autodocs']
};

export default meta;



export const Demo: FC = () => {
  return <main className="nks-col">
    <StyledMenuRoot>
      <StyledMenuTrigger>
        <StyledButton as="div" size="md" color="primary" label={`Open menu`} />
      </StyledMenuTrigger>

      <StyledMenu>
        <StyledButton as="div" size="sm" color="default" label={`Action #1`} />
        <StyledButton as="div" size="sm" color="default" label={`Action #2`} />
        <StyledButton as="div" size="sm" color="default" label={`Action #3`} />
      </StyledMenu>
    </StyledMenuRoot>
  </main>;
};