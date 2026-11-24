'use client';

import { FC, useEffect, useState } from 'react';
import { AnimeItemMinified } from '@nekomi/ui/features/AnimeItemMinified';
import { StyledButton } from '@nekomi/ui/shared/ui/StyledButton';
import { StyledImage } from '@nekomi/ui/shared/ui/StyledImage';
import Skeleton from 'react-loading-skeleton';

import API from '~/shared/lib/api';
import { TAnimeMinifiedSchedule } from '~/shared/lib/api/api-types';
import { StateTuple } from '~/shared/types/types';
import cn from '~/shared/utilities/classnames';
import DTS from '~/shared/utilities/DTS';
import { HandleClientNormalizedError } from '~/shared/utilities/handle-normalized-errors';
import { getUTC, setter, state } from '~/shared/utilities/utilities';

import { HomeHeading } from '../HomePage';



type IProps = {
  currentDayIndex: number
}



const HomeScheduleSection: FC<IProps> = (props) => {
  const selectedDayIndex = useState(props.currentDayIndex);
  const isLoading = useState(false);

  const schedule = useState<TAnimeMinifiedSchedule[]>([]);



  useEffect(() => {
    const d = new Date();
    const today = (d.getDay() + 6) % 7;

    d.setUTCDate(getUTC().date + (state(selectedDayIndex) - today));

    (async () => {
      setter(isLoading, true);

      const res = await API.Anime.getSchedule({
        searchParams: {
          iso: getUTC(d).ISO
        }
      });

      if (res.success) {
        setter(schedule, res.response.data.results);
      } else HandleClientNormalizedError(res.error);

      setter(isLoading, false);
    })();
  }, [state(selectedDayIndex)]);



  return <section className="nk-h-schedule">
    {/* Gif */}
    <StyledImage src="/assets/home-schedule-section.gif" width="500px" height="auto" className="nk-h-about_gif" />

    <div className="nk-h-schedule-content">
      {/* Backdrop */}
      <StyledImage src="/assets/home-schedule-section.gif" width="32px" height="32px" className="nk-h-content_backdrop" />

      {/* Header */}
      <div className="nk-h-schedule-header">
        <HomeHeading glyph="予" title="РОЗКЛАД ВИХОДУ СЕРІЙ" className="nk-h-schedule_heading" />

        <div className="nk-h-schedule-tabs">
          <DayTab index={0} label="ПН"{...{ selectedDayIndex }} />
          <DayTab index={1} label="ВТ"{...{ selectedDayIndex }} />
          <DayTab index={2} label="СР"{...{ selectedDayIndex }} />
          <DayTab index={3} label="ЧТ"{...{ selectedDayIndex }} />
          <DayTab index={4} label="ПТ"{...{ selectedDayIndex }} />
          <DayTab index={5} label="СБ"{...{ selectedDayIndex }} />
          <DayTab index={6} label="НД"{...{ selectedDayIndex }} />
        </div>
      </div>

      {/* Items */}
      <div className={cn(`nk-h-schedule-grid`, state(isLoading) && 'nk-h-schedule-grid--loading')}>
        {state(schedule).length === 0 && <>
          <Skeleton width={200} height={100} className="nk-h-schedule_skeleton" />
          <Skeleton width={200} height={100} className="nk-h-schedule_skeleton" />
          <Skeleton width={200} height={100} className="nk-h-schedule_skeleton" />
          <Skeleton width={200} height={100} className="nk-h-schedule_skeleton" />
          <Skeleton width={200} height={100} className="nk-h-schedule_skeleton" />
          <Skeleton width={200} height={100} className="nk-h-schedule_skeleton" />
          <Skeleton width={200} height={100} className="nk-h-schedule_skeleton" />
        </>}

        {state(schedule).map(el => {
          return <AnimeItemMinified {...DTS.toAnimeMinifiedSchedule(el)} key={`nk-h-schedule_item--${el.id}`} />;
        })}
      </div>
    </div>
  </section>;
};

export default HomeScheduleSection;



type IDayTabProps = {
  label: string
  index: number

  selectedDayIndex: StateTuple<number>
}

const DayTab: FC<IDayTabProps> = (props) => {
  const setSelectedDayIndex = () => setter(props.selectedDayIndex, props.index);



  return <StyledButton size="sm" color={state(props.selectedDayIndex) === props.index ? 'primary' : 'transparent'} label={props.label} className="nk-h-schedule_tab" onClick={setSelectedDayIndex} />;
};