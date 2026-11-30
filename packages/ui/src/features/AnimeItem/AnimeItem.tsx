import { FC, ReactNode } from 'react';
import { PreviewCard } from '@base-ui/react';
import MaterialCalendarMonth from '@nekomi/icons/MaterialCalendarMonth.js';
import MaterialMovie from '@nekomi/icons/MaterialMovie.js';
import MaterialNearby from '@nekomi/icons/MaterialNearby.js';
import MaterialStarHalf from '@nekomi/icons/MaterialStarHalf.js';
import MaterialTranslate from '@nekomi/icons/MaterialTranslate.js';

import { StyledImage } from '#ui/shared/ui/StyledImage';
import { TextMD, TextSM, TextXS } from '#ui/shared/ui/StyledText';
import cn from '#ui/shared/utilities/clsx.js';

import { EditListsAnimeFeature } from '../EditListsAnime';



export type AnimeItemDataType = {
  id: string
  title: string
  poster_url: string
  href: string

  genres?: string[]

  synopsis?: string
  score?: number
  episodes_title?: string

  status_title?: string
  season_title?: string
  translation_title?: string
  type_title?: string
}

export type IAnimeItemProps = {
  className?: string
} & AnimeItemDataType



/** 
 * Anime item
 * 
 * @scss nkf-ai
 * @storybook Features/AnimeItem
 */
const AnimeItem: FC<IAnimeItemProps> = (props) => {
  return <PreviewCard.Root>
    <PreviewCard.Trigger href={props.href} className={cn(`nkf-ai`, props.className)} delay={300} closeDelay={150}>
      <div className="nkf-ai-poster">
        <StyledImage src={props.poster_url} width={'100%'} height={'auto'} borderRadius={`var(--radius-radius-025)`} />
      </div>

      <div className="nkf-ai-overview">
        <TextSM text={props.title} lineClamp={2} bold />

        {/* Show details only when episodes title or score are specified */}
        {Boolean(props.episodes_title || props.score) && <div className="nkf-ai-overview-details">
          {props.episodes_title && <TextXS text={props.episodes_title} color="var(--colors-text-secondary)" />}

          {props.score !== undefined && props.score > 0 && <div className="nkf-ai-overview-score">
            <MaterialStarHalf size={14} fill="var(--colors-brand-500)" />
            <TextXS text={props.score.toFixed(2)} color={`var(--colors-brand-500)`} bold />
          </div>}
        </div>}
      </div>
    </PreviewCard.Trigger>

    {/* Article */}
    <PreviewCard.Portal>
      <PreviewCard.Positioner className={`nkf-ai-preview-positioner`} sideOffset={8} side="right" align="start" alignOffset={-8}>
        <PreviewCard.Popup className={`nkf-ai-preview`}>
          <PreviewCard.Viewport className={`nkf-ai-preview-viewport`}>
            {/* Title & synopsis */}
            <div className="nkf-ai-preview-synopsis">
              <TextMD text={props.title} title={props.title} bold lineClamp={2} />
              <TextSM text={props.synopsis ?? 'Опис відсутній'} lineClamp={3} color={props.synopsis ? `var(--colors-text-secondary)` : 'var(--colors-text-muted)'} />
            </div>

            {/* Overview */}
            <hr className="nkf-ai-preview_divider" />

            <div className="nkf-ai-preview-overview">
              <OverviewItem title="Статус" value={props.status_title} icon={<MaterialNearby />} />
              <OverviewItem title="Сезон" value={props.season_title} icon={<MaterialCalendarMonth />} />
              <OverviewItem title="Перклад" value={props.translation_title} icon={<MaterialTranslate />} />
              <OverviewItem title="Тип" value={props.type_title} icon={<MaterialMovie />} />
            </div>
            <hr className="nkf-ai-preview_divider" />

            {/* Genres */}
            {props.genres && props.genres?.length > 0 && <>
              <div className="nkf-ai-preview-genres">
                {props.genres?.slice(0, 4).map((el, i) => {
                  return <TextXS text={el} className="nkf-ai-preview_genre" color="var(--colors-text-secondary)" bold key={`nkf-ai-preview-genres--${i}`} />;
                })}
              </div>
            </>}

            <EditListsAnimeFeature animeId={props.id} className="nkf-ai-preview_lists" sideOffset={8} />
          </PreviewCard.Viewport>
        </PreviewCard.Popup>
      </PreviewCard.Positioner>
    </PreviewCard.Portal>
  </PreviewCard.Root>;
};

export default AnimeItem;



type IOverviewItemProps = {
  icon: ReactNode
  title: string
  value?: string
}

const OverviewItem: FC<IOverviewItemProps> = (props) => {
  return <div className="nkf-ai-preview-overview-item">
    <div className="nkf-ai-preview-overview-title">
      <span className="nkf-ai-preview-overview_icon">
        {props.icon}
      </span>

      <TextXS text={props.title} color="var(--colors-text-muted)" />
    </div>

    <TextSM text={props.value ?? '—'} bold color={props.value === undefined ? 'var(--colors-text-muted)' : undefined} />
  </div>;
};