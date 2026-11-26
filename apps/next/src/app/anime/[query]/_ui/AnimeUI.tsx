'use client';

import { FC, ReactNode } from 'react';
import useEmbla from '@nekomi/ui/shared/hooks/useEmbla.js';
import { Heading } from '@nekomi/ui/shared/ui/Heading';
import { Slider } from '@nekomi/ui/shared/ui/Slider';
import { StyledImage } from '@nekomi/ui/shared/ui/StyledImage';
import { TextMD, TextXS } from '@nekomi/ui/shared/ui/StyledText';
import useEmblaCarousel from 'embla-carousel-react';

import { TAnimeScreenshot } from '~/shared/lib/api/api-types';
import cn from '~/shared/utilities/classnames';



type IAnimeOverviewItemBaseProps = {
  label: string
  glyph: string

  /** @default "right" */
  glyphAlign?: 'right' | 'left'

  className?: string
}

/** Either `value` or `children`, never both */
type IContentProps =
  | { value: string; children?: never }
  | { value?: never; children: ReactNode }

type IAnimeOverviewItemProps = IContentProps & IAnimeOverviewItemBaseProps



/**
 * Anime overview item
 * 
 * @scss nk-ao
 */
export const AnimeOverviewItem: FC<IAnimeOverviewItemProps> = (props) => {
  const glyphAlign = props.glyphAlign ?? 'right';



  return <div className={cn(`nk-ao nk-ao-glyphPos--${glyphAlign}`, props.className)}>
    <div className="nk-ao-content">
      <TextXS text={props.label.toUpperCase()} fontFamily="cormorant" color="var(--nkb-ao-fg-color)" />

      {props.value && <TextMD text={props.value.toUpperCase()} bold color="var(--nkb-ao-fg-color)" />}
      {props.children}
    </div>

    <TextMD text={props.glyph} bold className="nk-ao_glyph" />
  </div>;
};



type IAnimeDescriptionSectionProps = {
  uk: string | null
  en: string | null
}

/**
 * Anime description section
 * 
 * @scss .nk-ad
 */
export const AnimeDescriptionSection: FC<IAnimeDescriptionSectionProps> = (props) => {
  return <div className="nk-a-movie-section nk-ad">
    <Heading size="sm" glyph="説" title="ОПИС" />

    <div className="nk-ad-synopsis">
      <TextMD text={props.uk ?? props.en ?? ''} />
    </div>
  </div>;
};

type IAnimeScreenshotSectionProps = {
  screenshots: TAnimeScreenshot[]
}

/**
 * Anime screenshots section
 * 
 * @scss .nk-as
 */
export const AnimeScreenshotSection: FC<IAnimeScreenshotSectionProps> = (props) => {
  const [emblaRef, emblaApi] = useEmblaCarousel();
  const { canNext, canPrev, slideNext, slidePrev } = useEmbla(emblaApi);



  return <div className="nk-a-movie-section nk-as">
    <Heading
      {...{ slideNext, slidePrev }}
      size="sm"
      glyph="画"
      title="КАДРИ"
      slidePrevDisabled={!canPrev}
      slideNextDisabled={!canNext}
    />

    <Slider {...{ emblaRef }} slidesPerView={'auto'} min={180} max={384} gap={8}>
      {props.screenshots.map(el => {
        return <StyledImage src={el.preview} width={'100%'} height={'auto'} className="nk-as_image" />;
      })}
    </Slider>
  </div>;
};