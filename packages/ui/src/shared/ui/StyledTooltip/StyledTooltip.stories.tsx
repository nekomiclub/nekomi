import { Meta, StoryObj } from '@storybook/nextjs-vite';

import { IStyledTooltipProps, StyledTooltip } from '.';

import { Text2XL } from '../StyledText';



const component = StyledTooltip;



type Story = StoryObj<typeof component>

const meta: Meta<typeof component> = {
  title: 'UI/StyledTooltip',
  component,
  tags: ['autodocs']
};

export default meta;



const args: IStyledTooltipProps = {
  content: 'Any text content',
  children: <Text2XL color="#fff" text={`Any loooooong text to hover`} />
};

export const Playground: Story = {
  args
};