import { FC } from 'react';
import { Meta, StoryObj } from '@storybook/nextjs-vite';

import { IStyledSelectOption, IStyledSelectProps, StyledSelect } from '.';

import { TextLG } from '../StyledText';




const component = StyledSelect;



type Story = StoryObj<typeof component>

const meta: Meta<typeof component> = {
  title: 'UI/StyledSelect',
  component,
  tags: ['autodocs']
};

export default meta;



const defaultOptions: IStyledSelectOption[] = [
  { title: 'Opt #1', slug: '#1' },
  { title: 'Opt #2', slug: '#2' },
  { title: 'Opt #3', slug: '#3' },
  { title: 'Opt #4', slug: '#4' },
];

const args: IStyledSelectProps = {
  slug: '#1',
  setSlug: () => { },

  options: defaultOptions
};

export const Playground: Story = {
  args
};



export const Demo: FC = () => {
  return <main className="nks-col">
    <TextLG text={`Nor options neither slug are not specified (will be disabled)`} />
    <StyledSelect options={[]} slug="" setSlug={() => { }} />

    <hr />

    <TextLG text={`Disabled`} />
    <StyledSelect options={defaultOptions} slug={defaultOptions[0].slug} disabled />

    <hr />

    <TextLG text={`Options are specified, but slug is not`} />
    <StyledSelect options={defaultOptions} />

    <hr />

    <TextLG text={`Allow empty & do not close on select`} />
    <StyledSelect options={defaultOptions} allowEmpty closeOnSelect={false} />
  </main>;
};