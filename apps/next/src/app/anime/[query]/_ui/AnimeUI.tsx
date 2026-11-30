'use client';

import { FC, ReactNode, useMemo, useState } from 'react';
import MaterialKeyboardArrowDown from '@nekomi/icons/MaterialKeyboardArrowDown.js';
import useEmbla from '@nekomi/ui/shared/hooks/useEmbla.js';
import { Heading } from '@nekomi/ui/shared/ui/Heading';
import { Slider } from '@nekomi/ui/shared/ui/Slider';
import { StyledButton } from '@nekomi/ui/shared/ui/StyledButton';
import { StyledImage } from '@nekomi/ui/shared/ui/StyledImage';
import { StyledMarkdown } from '@nekomi/ui/shared/ui/StyledMarkdown';
import { TextMD, TextXS } from '@nekomi/ui/shared/ui/StyledText';
import useEmblaCarousel from 'embla-carousel-react';

import { TAnimeScreenshot } from '~/shared/lib/api/api-types';
import cn from '~/shared/utilities/classnames';
import { setter, state } from '~/shared/utilities/utilities';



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
  const selectedLocale = useState(props.uk ? 'uk' : 'en');
  const isTruncated = useState(true);
  const shouldTruncate = useState(false);

  const markdown = useMemo<string>(() => {
    const content = fixDescriptionMarkdown(props[state(selectedLocale)]);
    const words = content.split(' ');

    const WORDS_TO_TRUNCATE = 65;
    const canBeTruncated = words.length > WORDS_TO_TRUNCATE;

    setter(shouldTruncate, canBeTruncated);

    if (state(isTruncated)) {
      if (canBeTruncated) {
        return words.slice(0, WORDS_TO_TRUNCATE).join(' ') + '...';
      } else return content;
    } else return content;
  }, [selectedLocale[0], isTruncated[0]]);



  return <div className="nk-a-movie-section nk-ad">
    <Heading size="sm" glyph="説" title="ОПИС">
      {(props.en && props.uk) && <div className="nk-ad-locale">
        {props.uk && <StyledButton size="sm" color={state(selectedLocale) === 'uk' ? `primary` : 'secondary'} label={`UK`} className="nk-ad-locale_button" onClick={() => setter(selectedLocale, 'uk')} />}
        {props.en && <StyledButton size="sm" color={state(selectedLocale) === 'en' ? `primary` : 'secondary'} label={`EN`} className="nk-ad-locale_button" onClick={() => setter(selectedLocale, 'en')} />}
      </div>}
    </Heading>

    <div className="nk-ad-content">
      <div className="nk-ad-synopsis">
        <StyledMarkdown linkTarget="_blank" {...{ markdown }} />
      </div>

      {state(shouldTruncate) && <StyledButton size="sm" color="inline" label={state(isTruncated) ? 'Розгорнути' : 'Згорнути'} iconLeading={<MaterialKeyboardArrowDown />} className={cn(`nk-ad-content_truncate`, !state(isTruncated) && 'nk-ad-content_truncate--expanded')} onClick={() => setter(isTruncated, prev => !prev)} />}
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



function fixDescriptionMarkdown(cnt: string): string {
  return cnt
    .replace(/hikka\.io\/character\//gi, 'hikka.io/characters/');
}