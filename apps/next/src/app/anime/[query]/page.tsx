import './styles.scss';

import { Metadata } from 'next';
import { cache, Suspense } from 'react';
import MaterialMimoDisconnect from '@nekomi/icons/MaterialMimoDisconnect.js';
import MaterialPlayArrow from '@nekomi/icons/MaterialPlayArrow.js';
import MaterialStarHalf from '@nekomi/icons/MaterialStarHalf.js';
import { EditListsAnimeFeature } from '@nekomi/ui/features/EditListsAnime';
import { Heading } from '@nekomi/ui/shared/ui/Heading';
import { StyledButton } from '@nekomi/ui/shared/ui/StyledButton';
import { StyledImage } from '@nekomi/ui/shared/ui/StyledImage';
import { Text3XL, TextMD, TextSM, TextXL } from '@nekomi/ui/shared/ui/StyledText';
import { StyledTooltip } from '@nekomi/ui/shared/ui/StyledTooltip';
import { AnimeItemSliderWidget } from '@nekomi/ui/widgets/AnimeItemSlider';
import Link from 'next/link';
import Skeleton from 'react-loading-skeleton';

import conf from '~/conf';
import Routes from '~/routes';
import { IcoHikka, IcoIMDB, IcoMyAnimeList } from '~/shared/components/Icons';
import API from '~/shared/lib/api';
import { TAnimeSchedule } from '~/shared/lib/api/api-types';
import { AnimeRatingEnum } from '~/shared/lib/api/routes/@generated.schema';
import DTS from '~/shared/services/DTS';
import { IAnimePageParams, IRSCProps } from '~/shared/types/PagesParams';
import { HandleMetadataNormalizedError, HandleServerNormalizedError } from '~/shared/utilities/handle-normalized-errors';
import siteMetadata from '~/shared/utilities/site-metadata';
import { filterStrings, hasItems, joinStrings, stripMarkdown, wordDeclination } from '~/shared/utilities/utilities';

import AnimePlayer from './_ui/AnimePlayer';
import { AnimeDescriptionSection, AnimeOverviewItem, AnimeScreenshotSection } from './_ui/AnimeUI';



type PageParamsType = IRSCProps<IAnimePageParams>;



const getCachedAnime = cache(async (query: string) => {
  return await API.Anime.getAnime({
    params: {
      qr: query
    },
    searchParams: {
      is_extended: true,
      get_episodes: true,
      drop_synopsis_markdown: false,
      get_similar: true
    }
  });
});



// eslint-disable-next-line react-refresh/only-export-components
export async function generateMetadata(props: PageParamsType): Promise<Metadata> {
  const params = await props.params;
  const { query } = params;

  const animeRes = await getCachedAnime(query);
  if (!animeRes.success) return HandleMetadataNormalizedError(animeRes.error);

  const anime = animeRes.response.data.anime;

  const title = joinStrings(anime.title_ua ?? anime.title_en ?? anime.title_ja ?? 'unnamed', anime.year && anime.year > 0 && `(${anime.year})`);
  const description = stripMarkdown(anime.synopsis_ua ?? anime.synopsis_en ?? 'Опис відсутній');

  return siteMetadata({
    title,
    description,
    keywords: [anime.title_ua, anime.title_en, anime.title_ja, ...anime.title_synonims].filter(Boolean) as string[],
    openGraph: {
      title,
      description,
      type: 'video.tv_show',
      images: anime.poster,
      url: `https://${conf.domain}${Routes.anime.path({ query })}`,
      locale: 'uk_UA',
      siteName: conf.domain.split('.')[0],
    }
  });
}



/** 
 * Anime page RSC
 * 
 * @scss nk-a
 */
export default async function AnimePageRSC(props: PageParamsType) {
  const { query } = await props.params;

  const animeRes = await getCachedAnime(query);
  if (!animeRes.success) return HandleServerNormalizedError(animeRes.error);

  const similar = animeRes.response.data.similar ?? [];
  const anime = {
    ...animeRes.response.data.anime,
    ...animeRes.response.data.anime_extended,
    ...animeRes.response.data.anime_episodes,
  };

  const posterUrl = anime.posters?.find(el => el.is_hero)?.original ?? anime.poster;
  const nextEpisodeSchedule = getNextEpisode(anime.schedule);
  const hasSources = hasItems(anime.player?.dubbed) || hasItems(anime.player?.subbed);

  const scoreFormatted = new Intl.NumberFormat('en', {
    notation: 'compact',
    compactDisplay: 'short',
  });



  return <main className="nk-page nk-a-page">
    <div className="nk-wrapper">
      <div className="nk-a-movie">
        {/* Poster */}
        <div className="nk-a-movie-poster">
          <StyledImage src={posterUrl} width={'100%'} height={'auto'} className="nk-a-movie-poster_image" borderRadius={`var(--radius-radius-025)`} />

          <EditListsAnimeFeature animeId={anime.id} className="nk-a-movie-poster_lists" triggerSize="md" />
        </div>

        <div className="nk-a-movie-container">
          {/* Heading */}
          <div className="nk-a-movie-heading">
            {/* Titles */}
            <div className="nk-a-movie-titles">
              <Text3XL tag="h1" text={anime.title_ua ?? anime.title_en ?? anime.title_ja ?? 'Unnamed'} bold />
              {(anime.title_en || anime.title_ja) && <TextXL tag="h2" text={anime.title_en ?? anime.title_ja ?? ''} color="var(--colors-text-muted)" />}
            </div>

            {/* Score */}
            {anime.score > 0 && <div className="nk-a-movie-score">
              <div className="nk-a-movie-score-value">
                <TextXL text={anime.score.toFixed(2)} bold color="var(--colors-brand-500)" />
                <MaterialStarHalf size={24} fill="var(--colors-brand-500)" />
              </div>

              <TextSM text={`${scoreFormatted.format(anime.scored_by)} оцінок`} color="var(--colors-text-muted)" />
            </div>}
          </div>

          <hr className="nk-a-movie_divider" />

          {/* Watch */}
          <div className="nk-a-movie-links">
            {hasSources && <>
              <Link href={'#player'} className="nk-a-movie-links_watch">
                <StyledButton size="md" color="primary" label={`ДИВИТИСЬ`} iconLeading={<MaterialPlayArrow />} />
              </Link>

              <hr className="nk-a-movie-links_divider" />
            </>}

            {(anime.mal_id || anime.hikka_slug || anime.imdb_id) && <div className="nk-a-movie-links-3rds">
              {/* Hikka */}
              {anime.hikka_slug && <Link href={`https://hikka.io/anime/${anime.hikka_slug}`} target="_blank">
                <StyledButton as="div" size="md" color="default" icon iconLeading={<IcoHikka width={22} height={22} />} />
              </Link>}

              {/* MAL */}
              {anime.mal_id && <Link href={`https://myanimelist.net/anime/${anime.mal_id}`} target="_blank">
                <StyledButton as="div" size="md" color="default" icon iconLeading={<IcoMyAnimeList width={22} height={22} />} />
              </Link>}

              {/* IMDB */}
              {anime.imdb_id && <Link href={`https://www.imdb.com/title/${anime.imdb_id}`} target="_blank">
                <StyledButton as="div" size="md" color="default" icon iconLeading={<IcoIMDB width={22} height={22} />} />
              </Link>}
            </div>}
          </div>

          <hr className="nk-a-movie_divider" />

          {/* Overview */}
          <div className="nk-a-movie-overview-wrapper">
            <div className="nk-a-movie-overview">
              {/* Status */}
              {anime.status && <AnimeOverviewItem glyph="放" label="СТАТУС" value={anime.status?.name} className="nk-a-movie-overview_status" />}

              {/* Episodes */}
              {(anime.episodes_released || anime.episodes_total) && <AnimeOverviewItem glyph="話" label="ЕПІЗОДИ" value={`${anime.episodes_released ?? '—'} / ${anime.episodes_total ?? '?'}`} />}

              {/* Type */}
              {anime.type && <AnimeOverviewItem glyph="種" label="ТИП" value={anime.type?.name} />}

              {/* Season */}
              {(anime.season || anime.year) && <AnimeOverviewItem glyph="季" label="СЕЗОН" value={filterStrings(anime.season?.name, anime.year).join(', ')} />}

              {/* Rating */}
              {anime.rating && <AnimeOverviewItem glyph="齢" label="РЕЙТИНГ">
                <StyledTooltip content={anime.rating.description}>
                  <TextMD text={anime.rating.name} bold className="nk-a-movie-overview_hint" color={([AnimeRatingEnum.enum.rx, AnimeRatingEnum.enum.r_plus] as string[]).includes(anime.rating.slug) ? 'var(--colors-brand-500)' : 'var(--nkb-ao-fg-color)'} />
                </StyledTooltip>
              </AnimeOverviewItem>}
            </div>

            {(nextEpisodeSchedule || hasItems(anime.studios)) && <div className="nk-a-movie-overview">
              {/* Studios */}
              {hasItems(anime.studios) && <AnimeOverviewItem glyph="社" label="СТУДІЇ" value={anime.studios.map(el => el.name).join(', ')} />}

              {/* Schedule */}
              {nextEpisodeSchedule && <AnimeOverviewItem glyph="程" label="НАСТУПНИЙ ЕПІЗОД ВИЙДЕ:" value={formatTimeUntil(nextEpisodeSchedule)} />}
            </div>}

            <div className="nk-a-movie-overview">
              {/* genres */}
              <AnimeOverviewItem glyph="類" label="ЖАНРИ" glyphAlign="left" className="nk-a-movie-overview-genres">
                <div className="nk-a-movie-overview_genres">
                  {anime.genres.map((el, i) => {
                    const shouldAppendComa = anime.genres.length - 1 > i;

                    return <StyledTooltip content={el.description} key={`nk-a-genre--${i}`}>
                      <TextMD text={filterStrings(el.name.toUpperCase(), shouldAppendComa && ',').join('')} bold className="nk-a-movie-overview_hint" color="var(--nkb-ao-fg-color)" />
                    </StyledTooltip>;
                  })}
                </div>
              </AnimeOverviewItem>
            </div>
          </div>

          {/* Description */}
          {(anime.synopsis_en || anime.synopsis_ua) && <>
            <hr className="nk-a-movie_divider" />

            <AnimeDescriptionSection en={anime.synopsis_en} uk={anime.synopsis_ua} />
          </>}

          {/* Adaptation */}
          {hasItems(anime.player_teams) && <>
            <hr className="nk-a-movie_divider" />

            <div className="nk-a-movie-section">
              <Heading size="sm" glyph="翻" title="АДАПТОВАНО" />

              <div className="nk-a-movie-adapt">
                {anime.player_teams.map(team => {
                  return <Link href={Routes.team.path({ slug: team.slug })} key={`nk-a-movie-adapt--${team.id}`}>
                    <StyledButton as="div" size="sm" color="default">
                      <StyledImage src={team.avatar} width={22} height={22} borderRadius={`var(--radius-radius-025)`} />

                      <TextMD text={team.name} bold />
                    </StyledButton>
                  </Link>;
                })}
              </div>
            </div>
          </>}


          {/* Screenshots */}
          {hasItems(anime.screenshots) && <>
            <hr className="nk-a-movie_divider" />

            <AnimeScreenshotSection screenshots={anime.screenshots} />
          </>}
        </div>
      </div>
    </div>

    {/* Related titles */}
    {hasItems(anime.relations) && <section className="nk-wrapper">
      <AnimeItemSliderWidget glyph="繋" title="ПОВ’ЯЗАНІ ТАЙТЛИ" items={anime.relations.map(DTS.toAnimeItem)} />
    </section>}

    {/* Player */}
    {anime.player && hasSources ? <Suspense fallback={<Skeleton width={'100%'} height={'60vh'} />}>
      <AnimePlayer player={anime.player} player_teams={anime.player_teams ?? []} episodes={anime.episodes_meta ?? []} episodes_total={anime.episodes_total} anime_id={anime.id} />
    </Suspense> : <section className="nk-wrapper nk-a-pna">
      <div className="nk-a-pna-container">
        <MaterialMimoDisconnect size={60} fill="var(--colors-text)" />

        <TextXL text={`ПЛЕЄР НЕДОСТУПНИЙ`} bold fontFamily="cormorant" />
        <TextSM text={`Цей тайтл не має доступних джерел для перегляду.`} color="var(--colors-text-secondary)" />
      </div>
    </section>}

    {/* Similar titles */}
    {hasItems(similar) && <section className="nk-wrapper">
      <AnimeItemSliderWidget glyph="繋" title="СХОЖІ ЗА ЖАНРАМИ" items={similar.map(DTS.toAnimeItem)} />
    </section>}
  </main>;
}



export interface NextEpisode {
  episode: number;
  airingAt: Date;
  msUntil: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

/**
 * Finds the nearest upcoming episode and the time left until it airs.
 * Returns null if every episode has already aired.
 */
function getNextEpisode(
  schedule: TAnimeSchedule[],
  now: Date = new Date(),
): NextEpisode | null {
  const nowMs = now.getTime();
  let best: { episode: number; airingAt: Date; msUntil: number } | null = null;

  for (const { episode, airing_at } of schedule) {
    // Date-only strings ("2026-12-01") are parsed as UTC midnight.
    const airingAt = new Date(airing_at);
    const msUntil = airingAt.getTime() - nowMs;

    if (Number.isNaN(msUntil) || msUntil < 0) continue; // invalid or already aired
    if (!best || msUntil < best.msUntil) {
      best = { episode, airingAt, msUntil };
    }
  }

  if (!best) return null;

  const totalSeconds = Math.floor(best.msUntil / 1000);
  return {
    ...best,
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

function formatTimeUntil(next: NextEpisode): string {
  const parts: string[] = [];
  if (next.days) parts.push(`${next.days} ${wordDeclination(next.days, ['день', 'дні', 'днів'])}`);
  if (!next.days && next.hours) parts.push(`${next.hours} ${wordDeclination(next.hours, ['годину', 'години', 'годин'])}`);
  if (!next.days && !next.hours && next.minutes) parts.push(`${next.minutes} ${wordDeclination(next.minutes, ['хвилину', 'хвилини', 'хвилин'])}`);

  if (parts.length === 0) return `серія вийшла`;

  return `через ${parts.join(' ')}`;
}