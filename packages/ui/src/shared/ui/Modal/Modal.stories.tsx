import { FC } from 'react';
import { Meta, StoryObj } from '@storybook/nextjs-vite';

import { ModalLayer, ModalButton } from '.';

import Modal from './Modal';

import { StyledButton } from '../StyledButton';
import { TextXL } from '../StyledText';



const component = Modal;



type Story = StoryObj<typeof component>

const meta: Meta<typeof component> = {
  title: 'UI/Modal',
  component,
  tags: ['autodocs']
};

export default meta;



export const Demo: FC = () => {
  return <main className="nks-col">
    <ModalLayer>
      <ModalButton popupId="m-1">
        <StyledButton size="md" color="primary" label={`Invoke modal`} />
      </ModalButton>

      <Modal id="m-1">
        <div style={{ width: 500, height: 200, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <TextXL text={`Modal content`} />
        </div>
      </Modal>
    </ModalLayer>
  </main>;
};