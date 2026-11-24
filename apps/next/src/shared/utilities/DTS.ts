import { AnimeItemDataType } from '@nekomi/ui/features/AnimeItem';
import { AnimeItemMinifiedDataType } from '@nekomi/ui/features/AnimeItemMinified';

import Routes from '~/routes';

import { filterStrings, getUTC, joinStrings } from './utilities';

import { TAnime, TAnimeMinified, TAnimeMinifiedSchedule } from '../lib/api/api-types';



/** Data Transfrom Service */
class DTSClass {
  toAnimeItem(input: TAnime | TAnimeMinified): AnimeItemDataType {
    let synopsis: string | undefined;
    let episodes_title: string | undefined;

    if ('synopsis_en' in input) {
      synopsis = input.synopsis_ua ?? input.synopsis_en ?? undefined;
    } else synopsis = input.synopsis ?? undefined;

    if (input.type?.slug === 'movie') {
      episodes_title = 'Фільм';
    } else if (input.status?.slug === 'announced') {
      episodes_title = undefined;
    } else if (typeof input.episodes_released === 'number' && input.episodes_released === input.episodes_total) {
      episodes_title = `${input.episodes_released} серій`;
    } else {
      episodes_title = joinStrings(input.episodes_released ?? '—', `/ ${input.episodes_total ?? '?'}`, 'серій');
    }



    return {
      title: getAnimeTitle(input),
      poster_url: input.poster,
      genres: input.genres.map(el => el.name),
      score: input.score,
      href: Routes.anime.path({ query: input.slug }),
      synopsis,

      episodes_title,
      status_title: input.status?.name,
      translation_title: input.translation_status,
      season_title: input.season || input.year ? filterStrings(input.season?.name, input.year).join(', ') : undefined,
      type_title: input.type || input.rating ? filterStrings(input.type?.name, input.rating?.name).join(', ') : undefined,
    };
  }

  toAnimeMinifiedContinueWatch(input: TAnime | TAnimeMinified): AnimeItemMinifiedDataType {
    return {
      title: getAnimeTitle(input),
      poster_url: input.poster,
      summary: `2 серія, Amanogawa`,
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