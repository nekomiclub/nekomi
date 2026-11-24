'use client';

import React, { FC } from 'react';
import MaterialArrowBackIosNew from '@nekomi/icons/MaterialArrowBackIosNew.js';
import MaterialArrowForwardIos from '@nekomi/icons/MaterialArrowForwardIos.js';
import { AnimeItem } from '@nekomi/ui/features/AnimeItem';
import { AnimeItemMinified } from '@nekomi/ui/features/AnimeItemMinified';
import useEmbla from '@nekomi/ui/shared/hooks/useEmbla.js';
import { Slider } from '@nekomi/ui/shared/ui/Slider';
import { StyledButton } from '@nekomi/ui/shared/ui/StyledButton';
import { StyledText } from '@nekomi/ui/shared/ui/StyledText';
import { Text3XL } from '@nekomi/ui/shared/ui/StyledText/StyledText.jsx';
import useEmblaCarousel from 'embla-carousel-react';

import { TAnimeMinified } from '~/shared/lib/api/api-types';
import cn from '~/shared/utilities/classnames';
import DTS from '~/shared/utilities/DTS';




type IHomeHeadingProps = {
  glyph: string
  title: string

  slidePrevDisabled?: boolean
  slideNextDisabled?: boolean

  slidePrev?(): void
  slideNext?(): void

  className?: string
}

/** 
 * Home heading
 * 
 * @scss .nk-hh
 */
export const HomeHeading: FC<IHomeHeadingProps> = (props) => {
  return <div className={cn(`nk-hh`, props.className)}>
    <div className="nk-hh-content">
      {/* Glyph */}
      <div className="nk-hh-glyph">
        <StyledText size="lg" tag="span" text={props.glyph} fontFamily="cormorant" bold color="var(--colors-brand-500)" className="nk-hh-glyph_text" />
      </div>

      {/* Title */}
      <Text3XL tag="h2" text={props.title} fontFamily="cormorant" />
    </div>

    {(props.slideNext || props.slidePrev) && <div className="nk-hh-actions">
      {props.slidePrev && <StyledButton size="sm" color="inline" icon iconLeading={<MaterialArrowBackIosNew />} onClick={props.slidePrev} disabled={props.slidePrevDisabled} className="nk-hh_action" />}
      {props.slideNext && <StyledButton size="sm" color="inline" icon iconLeading={<MaterialArrowForwardIos />} onClick={props.slideNext} disabled={props.slideNextDisabled} className="nk-hh_action" />}
    </div>}
  </div>;
};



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



  return <div className="nk-hi">
    <HomeHeading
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



type IHomeItemsSliderProps = {
  glyph: string
  title: string
  items: TAnimeMinified[]
}

/**
 * Home anime items category
 * 
 * @scss .nk-hi
 */
export const HomeItemsCategory: FC<IHomeItemsSliderProps> = (props) => {
  const [emblaRef, emblaApi] = useEmblaCarousel();
  const { canNext, canPrev, slideNext, slidePrev } = useEmbla(emblaApi);



  return <div className="nk-hi">
    <HomeHeading
      {...{ slideNext, slidePrev }}
      glyph={props.glyph}
      title={props.title}
      slidePrevDisabled={!canPrev}
      slideNextDisabled={!canNext}
    />

    <Slider {...{ emblaRef }} slidesPerView={'auto'} min={230} max={270} gap={16}>
      {props.items.map(el => {
        return <AnimeItem {...DTS.toAnimeItem(el)} className="nk-hi-slider_item" />;
      })}
    </Slider>
  </div>;
};