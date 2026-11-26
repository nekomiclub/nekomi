import { ZodType } from 'zod';

import conf from '~/conf';
import { NormalizedResponseType, TAnimeSearchResult } from '~/shared/lib/api/api-types';
import * as OpenAPI from '~/shared/lib/api/routes/@generated.schema';
import normalizeError from '~/shared/utilities/normalize-error';



function searchFactory<T>(url: string, schema: ZodType) {
  return async (q: string, signal?: AbortSignal): Promise<NormalizedResponseType<{
    data: { results: T }
  }>> => {
    const query = q.trim();

    // Execute the request
    const request = await fetch(`${conf.variables.api_url}${url}?q=${query}`, {
      method: 'GET',
      cache: 'force-cache',
      signal,
      next: {
        revalidate: 60 * 60
      },
    });

    if (!request.ok) return {
      success: false,
      error: await normalizeError(request)
    };

    const payload = schema.safeParse(await request.json());

    if (!payload.success) return {
      success: false,
      error: await normalizeError(payload.error)
    };

    return {
      success: true,
      response: payload.data as Required<{ data: { results: T } }>
    };
  };
}



export const getAnimeSearch = searchFactory<TAnimeSearchResult[]>(`/anime/search`, OpenAPI.GetAnimeSearchResponse);
export const getTeamSearch = searchFactory<TAnimeSearchResult[]>(`/team/search`, OpenAPI.GetTeamSearchResponse);
export const getUserSearch = searchFactory<TAnimeSearchResult[]>(`/user/search`, OpenAPI.GetUserSearchResponse);