'use client';

import { FC } from 'react';
import useEmblaCarousel from 'embla-carousel-react';

import { AnimeItem, AnimeItemDataType } from '#ui/features/AnimeItem';
import useEmbla from '#ui/shared/hooks/useEmbla.js';
import { Heading, HeadingSizeType } from '#ui/shared/ui/Heading';
import { Slider } from '#ui/shared/ui/Slider';



export type IAnimeSliderWidgetProps = {
  glyph: string
  title: string
  items: AnimeItemDataType[]

  headingSize?: HeadingSizeType
}



/**
 * Anime items slider widget
 * 
 * @scss .nkw-as
 * @storybook Widgets/AnimeItemSlider
 */
const AnimeItemSliderWidget: FC<IAnimeSliderWidgetProps> = (props) => {
  const [emblaRef, emblaApi] = useEmblaCarousel();
  const { canNext, canPrev, slideNext, slidePrev } = useEmbla(emblaApi);



  return <div className="nkw-ai">
    <Heading
      {...{ slideNext, slidePrev }}
      glyph={props.glyph}
      title={props.title}
      size={props.headingSize}
      slidePrevDisabled={!canPrev}
      slideNextDisabled={!canNext}
    />

    <Slider {...{ emblaRef }} slidesPerView={'auto'} min={230} max={270} gap={16}>
      {props.items.map(el => {
        return <AnimeItem {...el} className="nkw-ai-slider_item" />;
      })}
    </Slider>
  </div>;
};

export default AnimeItemSliderWidget;