import { FC } from 'react';
import { Meta, StoryObj } from '@storybook/nextjs-vite';

import { EmitDefaultNotification, EmitErrorNotification, EmitSuccessNotification, EmitWarningNotification, NotificationsContainer, NotificationToast } from './index';

import { StyledButton } from '../StyledButton';



const component = NotificationToast;



type Story = StoryObj<typeof component>

const meta: Meta<typeof component> = {
  title: 'UI/Notifications',
  component,
  tags: ['autodocs']
};

export default meta;



export const Demo: FC = () => {
  return <main className="nks-col">
    <StyledButton size="md" color="default" label={`Emit default notify`} onClick={() => EmitDefaultNotification({ title: 'Title', description: 'Description' })} />
    <StyledButton size="md" color="default" label={`Emit success notify`} onClick={() => EmitSuccessNotification({ title: 'Title', description: 'Description' })} />
    <StyledButton size="md" color="default" label={`Emit warning notify`} onClick={() => EmitWarningNotification({ title: 'Title', description: 'Description' })} />
    <StyledButton size="md" color="default" label={`Emit error notify`} onClick={() => EmitErrorNotification({ title: 'Title', description: 'Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos.' })} />

    <NotificationsContainer />
  </main>;
};