import { FC } from 'react';
import MaterialQuestionExchange from '@nekomi/icons/MaterialQuestionExchange.js';
import { Meta, StoryObj } from '@storybook/nextjs-vite';

import StyledCheckbox, { IStyledCheckboxProps } from './StyledCheckbox';

import { TextLG } from '../StyledText';



const component = StyledCheckbox;



type Story = StoryObj<typeof component>

const meta: Meta<typeof component> = {
  title: 'UI/Checkbox',
  component,
  tags: ['autodocs']
};

export default meta;



const args: IStyledCheckboxProps = {
  label: 'Label',
  checked: true,
  disabled: false
};

export const Playground: Story = {
  args
};



export const Demo: FC = () => {
  return <main className="nks-col">
    <StyledCheckbox />
    <StyledCheckbox checked />
    <StyledCheckbox checked label={`Label text`} />

    <hr />

    <StyledCheckbox disabled />
    <StyledCheckbox disabled checked />
    <StyledCheckbox disabled checked label={`Label text`} />

    <hr />

    <StyledCheckbox>
      <MaterialQuestionExchange size={16} color="#fff" />
      <TextLG text={`Custom label`} />
    </StyledCheckbox>
  </main>;
};