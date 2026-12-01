'use client';

import React, { FC, useEffect, useState } from 'react';
import useEmbla from '@nekomi/ui/shared/hooks/useEmbla.js';
import { Heading } from '@nekomi/ui/shared/ui/Heading';
import { Slider } from '@nekomi/ui/shared/ui/Slider';
import { TextMD } from '@nekomi/ui/shared/ui/StyledText';
import useEmblaCarousel from 'embla-carousel-react';

import API from '~/shared/lib/api';
import { TAnimeMinified } from '~/shared/lib/api/api-types';
import DTS from '~/shared/services/DTS';
import { AnimePlayerDataSchema } from '~/shared/types/schemas';
import { IAnimePlayerData, LOCAL_STORAGE_KEY } from '~/shared/types/types';
import { HandleClientNormalizedError } from '~/shared/utilities/handle-normalized-errors';
import { hasItems, setter, state } from '~/shared/utilities/utilities';

import AnimeItemMinified, { AnimeItemMinifiedPlaceholder } from '../../../../../../packages/ui/src/features/AnimeItemMinified/AnimeItemMinified';




type IHomeContinueWatchProps = {
  glyph: string
  title: string
}

type IContinueWatchRecord = TAnimeMinified & IAnimePlayerData



/**
 * Home anime items category
 * 
 * @scss .nk-hc
 */
export const HomeContinueWatch: FC<IHomeContinueWatchProps> = (props) => {
  const [emblaRef, emblaApi] = useEmblaCarousel();
  const items = useState<IContinueWatchRecord[]>([]);
  const hasItemsToShow = useState(true);

  const { canNext, canPrev, slideNext, slidePrev } = useEmbla(emblaApi);



  useEffect(() => {
    if (typeof window === 'undefined') return;

    try {
      const playerData: IAnimePlayerData[] = [];
      const preserved = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY.AnimePlayerData) ?? '[]') as IAnimePlayerData[];

      preserved.forEach(el => {
        const item = AnimePlayerDataSchema.safeParse(el);
        if (item.data) playerData.push(item.data);
      });

      if (!playerData.length) return setter(hasItemsToShow, false);

      playerData.sort((a, b) => b.updated_at.localeCompare(a.updated_at));

      API.Anime.getContinueWatch({
        searchParams: {
          anime_ids: playerData.map(el => el.anime_id).slice(0, 6).join(',')
        }
      }).then(res => {
        if (!res.success) return HandleClientNormalizedError(res.error);

        const preservedItems: IContinueWatchRecord[] = [];

        playerData.forEach(el => {
          const anime = res.response.data.find(a => a.id === el.anime_id);
          if (!anime) return;

          preservedItems.push({
            ...el,
            ...anime
          });
        });

        setter(items, preservedItems);
      }).catch(HandleClientNormalizedError);
    } catch (e) { /*  */ }
  }, []);



  return <div className="nk-hc">
    <Heading
      slideNext={state(hasItemsToShow) ? slideNext : undefined}
      slidePrev={state(hasItemsToShow) ? slidePrev : undefined}
      glyph={props.glyph}
      title={props.title}
      slidePrevDisabled={!canPrev}
      slideNextDisabled={!canNext}
    />

    {state(hasItemsToShow) && <Slider {...{ emblaRef }} slidesPerView={'auto'} min={250} max={500} gap={8}>
      {hasItems(state(items))
        ? state(items).slice(0, 5).map(el => (
          <AnimeItemMinified key={el.id} {...DTS.toAnimeMinifiedContinueWatch(el, el)} />
        ))
        : Array.from({ length: 3 }, (_, i) => <AnimeItemMinifiedPlaceholder key={`nk-hc-placeholder--${i}`} />)}
    </Slider>}

    {!state(hasItemsToShow) && <TextMD text={`Почніть дивитись аніме, і ми запропонуємо вам продовжити його перегляд!`} color="var(--colors-text-muted)" />}
  </div>;
};