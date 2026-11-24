'use server';

/* =========================

Anime router API endpoints from nekomi OpenAPI

========================= */

import { APIMethodFactory, APIOptionsSchemaFactory } from '~/shared/lib/api/api-client';
import * as OpenAPI from '~/shared/lib/api/routes/@generated.schema';



/** @deprecated rework into CSR */
export const getSearch = APIMethodFactory(`/anime/search`, APIOptionsSchemaFactory({
  method: 'get',
  searchParams: OpenAPI.GetAnimeSearchQueryParams,
  response: OpenAPI.GetAnimeSearchResponse,
}));



/** @deprecated rework into CSR */
export const getSchedule = APIMethodFactory(`/anime/schedule`, APIOptionsSchemaFactory({
  method: 'get',
  searchParams: OpenAPI.GetAnimeScheduleQueryParams,
  response: OpenAPI.GetAnimeScheduleResponse,
}), {
  cache: 'force-cache',
  next: {
    revalidate: 60 * 60 * 24
  }
});



export const getAnime = APIMethodFactory(`/anime/:qr`, APIOptionsSchemaFactory({
  method: 'get',
  params: OpenAPI.GetAnimeQrEpisodesParams,
  searchParams: OpenAPI.GetAnimeQrQueryParams,
  response: OpenAPI.GetAnimeQrResponse,
}), {
  cache: 'force-cache',
  next: {
    revalidate: 60 * 60
  }
});



/** @deprecated rework into CSR */
export const getEpisodes = APIMethodFactory(`/anime/:qr/episodes`, APIOptionsSchemaFactory({
  method: 'get',
  params: OpenAPI.GetAnimeQrEpisodesParams,
  response: OpenAPI.GetAnimeQrEpisodesResponse,
}), {
  cache: 'force-cache',
  next: {
    revalidate: 60 * 15
  }
});



export const getForceParse = APIMethodFactory(`/anime/:qr/parse`, APIOptionsSchemaFactory({
  method: 'get',
  params: OpenAPI.GetAnimeQrParseParams,
  response: OpenAPI.GetAnimeQrParseResponse,
}));