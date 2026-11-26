'use client';

import React, { FC } from 'react';
import { AnimeItemMinified } from '@nekomi/ui/features/AnimeItemMinified';
import useEmbla from '@nekomi/ui/shared/hooks/useEmbla.js';
import { Heading } from '@nekomi/ui/shared/ui/Heading';
import { Slider } from '@nekomi/ui/shared/ui/Slider';
import useEmblaCarousel from 'embla-carousel-react';

import { TAnimeMinified } from '~/shared/lib/api/api-types';
import DTS from '~/shared/utilities/DTS';



type IHomeContinueWatchProps = {
  glyph: string
  title: string
  items: TAnimeMinified[]
}

/**
 * Home anime items category
 * 
 * @scss .nk-hc
 */
export const HomeContinueWatch: FC<IHomeContinueWatchProps> = (props) => {
  const [emblaRef, emblaApi] = useEmblaCarousel();
  const { canNext, canPrev, slideNext, slidePrev } = useEmbla(emblaApi);



  return <div className="nk-hc">
    <Heading
      {...{ slideNext, slidePrev }}
      glyph={props.glyph}
      title={props.title}
      slidePrevDisabled={!canPrev}
      slideNextDisabled={!canNext}
    />

    <Slider {...{ emblaRef }} slidesPerView={'auto'} min={250} max={500} gap={8}>
      {props.items.slice(0, 5).map(el => {
        return <AnimeItemMinified {...DTS.toAnimeMinifiedContinueWatch(el)} />;
      })}
    </Slider>
  </div>;
};