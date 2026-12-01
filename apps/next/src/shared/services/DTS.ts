import { AnimeItemDataType } from '@nekomi/ui/features/AnimeItem';
import { AnimeItemMinifiedDataType } from '@nekomi/ui/features/AnimeItemMinified';

import Routes from '~/routes';

import { TAnime, TAnimeMinified, TAnimeMinifiedSchedule, TAnimeSearchResult } from '../lib/api/api-types';
import { IAnimePlayerData } from '../types/types';
import { filterStrings, getUTC, joinStrings, wordDeclination } from '../utilities/utilities';



const AnimeRelationNameMap = {
  Adaptation: 'Адаптація',
  'Alternative version': 'Альтернативна версія',
  'Alternative setting': 'Альтернативний сюжет',
  'Side story': 'Побічна історія',
  'Spin-off': 'Спін-оф',
  Summary: 'Підсумок',
  Sequel: 'Продовження',
  Prequel: 'Передісторія',
  'Parent story': 'Основна історія',
  Character: 'Персонаж',
  Other: 'Інше',
};

/** Data Transfrom Service */
class DTSClass {
  getAnimeTitle = getAnimeTitle;
  getEpisodesTitle = getEpisodesTitle;



  toAnimeItem(input: TAnime | TAnimeMinified): AnimeItemDataType {
    let synopsis: string | undefined;
    let relation_status: string | undefined;

    if ('synopsis_en' in input) {
      synopsis = input.synopsis_ua ?? input.synopsis_en ?? undefined;
    } else synopsis = input.synopsis ?? undefined;

    if ('relation_type' in input && input.relation_type) {
      relation_status = AnimeRelationNameMap[input.relation_type as string];
    }



    return {
      id: input.id,
      title: getAnimeTitle(input),
      poster_url: input.poster,
      genres: input.genres.map(el => el.name),
      score: input.score,
      href: Routes.anime.path({ query: input.slug }),
      synopsis,

      episodes_title: filterStrings(relation_status, getEpisodesTitle(input)).join(' • '),
      status_title: input.status?.name,
      translation_title: input.translation_status,
      season_title: input.season || input.year ? filterStrings(input.season?.name, input.year).join(', ') : undefined,
      type_title: input.type || input.rating ? filterStrings(input.type?.name, input.rating?.name).join(', ') : undefined,
    };
  }

  toAnimeMinifiedContinueWatch(input: TAnimeMinified, pd: IAnimePlayerData): AnimeItemMinifiedDataType {
    return {
      title: getAnimeTitle(input),
      poster_url: input.poster,
      summary: filterStrings(pd.episode && `${pd.episode} серія`, pd.team_name).join(', '),
      href: Routes.anime.path({ query: input.slug })
    };
  }

  toAnimeMinifiedSchedule(input: TAnimeMinifiedSchedule): AnimeItemMinifiedDataType {
    const time = getUTC(input.time);

    return {
      title: getAnimeTitle(input),
      poster_url: input.poster,
      summary: `${input.episode} серія, в ${time.str.hrs}:${time.str.mins}`,
      href: Routes.anime.path({ query: input.slug })
    };
  }
}



const DTS = new DTSClass();

export default DTS;



function getAnimeTitle(input: TAnime | TAnimeMinified) {
  if ('title_en' in input) return input.title_ua ?? input.title_en ?? input.title_ja ?? 'untitled';
  else return input.title;
}

function getEpisodesTitle(input: TAnime | TAnimeMinified | TAnimeSearchResult) {
  if (input.type?.slug === 'movie') return 'Фільм';
  if ('status' in input && input.status?.slug === 'announced') return undefined;
  if (typeof input.episodes_released === 'number' && input.episodes_released === input.episodes_total) return `${input.episodes_total} ${episodesDeclination(input.episodes_total)}`;
  if (!input.episodes_released && !input.episodes_total) return undefined;

  return joinStrings(input.episodes_released ?? '—', `/ ${input.episodes_total ?? '?'}`, 'серій');
}

const episodesDeclination = (q: number) => wordDeclination(q, ['серія', 'серії', 'серій']);