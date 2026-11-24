import { FC } from 'react';
import { Meta, StoryObj } from '@storybook/nextjs-vite';
import useEmblaCarousel from 'embla-carousel-react';

import Slider from './Slider';

import { TextXL } from '../StyledText';




const component = Slider;



type Story = StoryObj<typeof component>

const meta: Meta<typeof component> = {
  title: 'UI/Slider',
  component,
  tags: ['autodocs']
};

export default meta;



export const Demo: FC = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel();

  return <main className="nks-col">
    <TextXL text={`Elements with fixed width`} color="#fff" />
    <Slider {...{ emblaRef }} slidesPerView={5} breakpoints={{
      1080: 3,
      640: 2
    }}>
      <div style={{ width: 200, height: 200, background: 'red' }}></div>
      <div style={{ width: 200, height: 200, background: 'blue' }}></div>
      <div style={{ width: 200, height: 200, background: 'red' }}></div>
      <div style={{ width: 200, height: 200, background: 'blue' }}></div>
      <div style={{ width: 200, height: 200, background: 'red' }}></div>
      <div style={{ width: 200, height: 200, background: 'blue' }}></div>
      <div style={{ width: 200, height: 200, background: 'red' }}></div>
      <div style={{ width: 200, height: 200, background: 'blue' }}></div>
    </Slider>

    <hr />

    <TextXL text={`Elements with fill width`} color="#fff" />
    <Slider {...{ emblaRef }} slidesPerView={5} gap={16}>
      <div style={{ width: '100%', height: 200, background: 'red' }}></div>
      <div style={{ width: '100%', height: 200, background: 'blue' }}></div>
      <div style={{ width: '100%', height: 200, background: 'red' }}></div>
      <div style={{ width: '100%', height: 200, background: 'blue' }}></div>
      <div style={{ width: '100%', height: 200, background: 'red' }}></div>
      <div style={{ width: '100%', height: 200, background: 'blue' }}></div>
      <div style={{ width: '100%', height: 200, background: 'red' }}></div>
      <div style={{ width: '100%', height: 200, background: 'blue' }}></div>
    </Slider>

    <hr />

    <TextXL text={`Auto slides per view`} color="#fff" />
    <Slider {...{ emblaRef }} slidesPerView={'auto'} min={200} gap={16}>
      <div style={{ width: '100%', height: 200, background: 'red' }}></div>
      <div style={{ width: '100%', height: 200, background: 'blue' }}></div>
      <div style={{ width: '100%', height: 200, background: 'red' }}></div>
      <div style={{ width: '100%', height: 200, background: 'blue' }}></div>
      <div style={{ width: '100%', height: 200, background: 'red' }}></div>
      <div style={{ width: '100%', height: 200, background: 'blue' }}></div>
      <div style={{ width: '100%', height: 200, background: 'red' }}></div>
      <div style={{ width: '100%', height: 200, background: 'blue' }}></div>
    </Slider>
  </main>;
};