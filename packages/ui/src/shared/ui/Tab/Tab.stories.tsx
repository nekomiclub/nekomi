import { FC, useState } from 'react';
import { Meta, StoryObj } from '@storybook/nextjs-vite';

import Tab, { ITabProps } from './Tab';

import { TextLG } from '../StyledText';



const component = Tab;



type Story = StoryObj<typeof component>

const meta: Meta<typeof component> = {
  title: 'UI/Tab',
  component,
  tags: ['autodocs']
};

export default meta;



const args: ITabProps = {
  size: 'md',
  label: 'Tab #1',
  isActive: true,
};

export const Playground: Story = {
  args
};



export const Demo: FC = () => {
  const [activeTab, setActiveTab] = useState(0);



  const changeActiveTab = (id: number) => setActiveTab(id);



  return <main className="nks-col">
    <div className="nks-row">
      <Tab size="md" label="Tab #0" />
      <Tab size="md" label="Tab #1" />
      <Tab size="md" label="Tab #2" />
      <Tab size="md" label="Tab #3" />
      <Tab size="md" label="Tab #4" />
    </div>

    <hr />

    <TextLG text={`With imperative state`} />

    <div className="nks-row">
      <Tab size="md" label="Tab #0" isActive={activeTab === 0} onClick={() => changeActiveTab(0)} useImperativeState />
      <Tab size="md" label="Tab #1" isActive={activeTab === 1} onClick={() => changeActiveTab(1)} useImperativeState />
      <Tab size="md" label="Tab #2" isActive={activeTab === 2} onClick={() => changeActiveTab(2)} useImperativeState />
      <Tab size="md" label="Tab #3" isActive={activeTab === 3} onClick={() => changeActiveTab(3)} useImperativeState />
      <Tab size="md" label="Tab #4" isActive={activeTab === 4} onClick={() => changeActiveTab(4)} useImperativeState />
    </div>
  </main>;
};