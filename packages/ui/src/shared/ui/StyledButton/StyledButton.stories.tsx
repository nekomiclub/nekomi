import { FC, useState } from 'react';
import MaterialTarget from '@nekomi/icons/MaterialTarget.js';
import { Meta, StoryObj } from '@storybook/nextjs-vite';

import StyledButton, { IStyledButtonProps } from './StyledButton';




const component = StyledButton;



type Story = StoryObj<typeof component>

const meta: Meta<typeof component> = {
  title: 'UI/Button',
  component,
  tags: ['autodocs']
};

export default meta;



const args: IStyledButtonProps = {
  size: 'md',
  color: 'default',
  label: 'Button'
};

export const Playground: Story = {
  args
};



export const Demo: FC = () => {
  const [isLoading, setIsLoading] = useState(false);



  return <main className="nks-col">
    <div className="nks-row">
      <div className="nks-col">
        <StyledButton size="md" color="default" label={`default`} iconLeading={<MaterialTarget />} />
        <StyledButton size="md" color="primary" label={`primary`} iconLeading={<MaterialTarget />} />
        <StyledButton size="md" color="secondary" label={`secondary`} iconLeading={<MaterialTarget />} />
        <StyledButton size="md" color="transparent" label={`transparent`} iconLeading={<MaterialTarget />} />
        <StyledButton size="md" color="inline" label={`inline`} iconLeading={<MaterialTarget />} />
      </div>

      <div className="nks-col">
        <StyledButton size="sm" color="default" label={`default`} iconLeading={<MaterialTarget />} />
        <StyledButton size="sm" color="primary" label={`primary`} iconLeading={<MaterialTarget />} />
        <StyledButton size="sm" color="secondary" label={`secondary`} iconLeading={<MaterialTarget />} />
        <StyledButton size="sm" color="transparent" label={`transparent`} iconLeading={<MaterialTarget />} />
        <StyledButton size="sm" color="inline" label={`inline`} iconLeading={<MaterialTarget />} />
      </div>
    </div>

    <hr />

    <div className="nks-row">
      <div className="nks-col">
        <StyledButton size="md" color="default" label={`default disabled`} disabled iconLeading={<MaterialTarget />} />
        <StyledButton size="md" color="primary" label={`primary disabled`} disabled iconLeading={<MaterialTarget />} />
        <StyledButton size="md" color="secondary" label={`secondary disabled`} disabled iconLeading={<MaterialTarget />} />
        <StyledButton size="md" color="transparent" label={`transparent disabled`} disabled iconLeading={<MaterialTarget />} />
        <StyledButton size="md" color="inline" label={`inline disabled`} disabled iconLeading={<MaterialTarget />} />
      </div>

      <div className="nks-col">
        <StyledButton size="md" color="default" label={`default loading`} loading iconLeading={<MaterialTarget />} />
        <StyledButton size="md" color="primary" label={`primary loading`} loading iconLeading={<MaterialTarget />} />
        <StyledButton size="md" color="secondary" label={`secondary loading`} loading iconLeading={<MaterialTarget />} />
        <StyledButton size="md" color="transparent" label={`transparent loading`} loading iconLeading={<MaterialTarget />} />
        <StyledButton size="md" color="inline" label={`inline loading`} loading iconLeading={<MaterialTarget />} />
      </div>
    </div>

    <hr />

    <div className="nks-row">
      <StyledButton size="md" color="secondary" icon label={`icon`} loading iconLeading={<MaterialTarget />} />
      <StyledButton size="md" color="primary" icon label={`icon`} iconLeading={<MaterialTarget />} />
      <StyledButton size="md" color="primary" icon disabled label={`icon`} iconLeading={<MaterialTarget />} />

      <StyledButton size="sm" color="default" keybind label={`⌘ R`} iconLeading={<MaterialTarget />} />
      <StyledButton size="sm" color="default" keybind disabled label={`⌘ R`} iconLeading={<MaterialTarget />} />
    </div>

    <hr />

    <StyledButton size="md" color="transparent" label={'Press me'} loading={isLoading} onClick={() => setIsLoading(prev => !prev)} />
  </main>;
};