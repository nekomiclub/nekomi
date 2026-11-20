import { FC } from 'react';
import { Meta, StoryObj } from '@storybook/nextjs-vite';

import StyledText, { IStyledTextProps, Text2XL, Text3XL, TextLG, TextMD, TextSM, TextXL, TextXS } from './StyledText';



const component = StyledText;



type Story = StoryObj<typeof component>

const meta: Meta<typeof component> = {
  title: 'UI/Typography',
  component,
  tags: ['autodocs']
};

export default meta;



const args: IStyledTextProps = {
  size: 'md',
  tag: 'p',
  text: 'nekomi.club',
  color: '#000',
  fontFamily: 'manrope'
};

export const Playground: Story = {
  args
};



export const Demo: FC = () => {
  return <main className="nks-col">
    <div className="nks-row">
      <div className="nks-col">
        <Text3XL text={`Text3XL`} color="#000" fontFamily="manrope" />
        <Text2XL text={`Text2XL`} color="#000" fontFamily="manrope" />
        <TextXL text={`TextXL`} color="#000" fontFamily="manrope" />
        <TextLG text={`TextLG`} color="#000" fontFamily="manrope" />
        <TextMD text={`TextMD`} color="#000" fontFamily="manrope" />
        <TextSM text={`TextSM`} color="#000" fontFamily="manrope" />
        <TextXS text={`TextXS`} color="#000" fontFamily="manrope" />
      </div>

      <div className="nks-col">
        <Text3XL text={`Text3XL`} color="#000" fontFamily="cormorant" />
        <Text2XL text={`Text2XL`} color="#000" fontFamily="cormorant" />
        <TextXL text={`TextXL`} color="#000" fontFamily="cormorant" />
        <TextLG text={`TextLG`} color="#000" fontFamily="cormorant" />
        <TextMD text={`TextMD`} color="#000" fontFamily="cormorant" />
        <TextSM text={`TextSM`} color="#000" fontFamily="cormorant" />
        <TextXS text={`TextXS`} color="#000" fontFamily="cormorant" />
      </div>
    </div>

    <hr />

    <div className="nks-row">
      <Text3XL text={`Text3XL`} color="#000" fontFamily="manrope" bold />
      <Text3XL text={`Text3XL`} color="#000" fontFamily="cormorant" bold />
    </div>

    <hr />

    <Text3XL text={`Center`} color="#000" center />

    <hr />

    <div className="nks-row">
      <TextLG text={`h1`} color="#000" tag="h1" />
      <TextLG text={`h2`} color="#000" tag="h2" />
      <TextLG text={`h3`} color="#000" tag="h3" />
      <TextLG text={`b`} color="#000" tag="b" />
      <TextLG text={`span`} color="#000" tag="span" />
      <TextLG text={`p`} color="#000" tag="p" />
      <TextLG text={`i`} color="#000" tag="i" />
    </div>

    <hr />

    <div style={{ width: '120px', border: '1px solid red' }}>
      <TextXL text={`Line clamped text`} color="#000" lineClamp={2} />
    </div>

    <hr />

    <TextXL>
      <div style={{ width: 40, height: 40, background: 'red', display: 'inline-block' }}></div>

      <TextXL text={'Custom'} color="#000" tag="span" />
      <TextXL text={'children'} color="#000" tag="span" bold />
      <TextXL text={'inside'} color="#000" tag="i" />
    </TextXL>
  </main>;
};