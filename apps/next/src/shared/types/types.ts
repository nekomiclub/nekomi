import z from 'zod';

import { AnimePlayerDataSchema } from './schemas';



export enum LOCAL_STORAGE_KEY {
  AnimePlayerData = 'nk:player_data'
}



export type StateSetter<S = any> = React.Dispatch<React.SetStateAction<S>>;
export type StateTuple<T> = [T, StateSetter<T>]



/** ISO Date string */
export type ISODateString = string;

/** Nekomi CDN string */
export type CDNString = string;

export type IAnimePlayerData = z.infer<typeof AnimePlayerDataSchema>



/** Type errors to cause NoConnection error */
export const NoConnectionTypeErrorCodes = ['ECONNREFUSED', 'EADDRNOTAVAIL', 'ENETUNREACH', 'ENOTFOUND'];

/** API error codes to cause session timeout */
export const SessionTimeoutErrorCodes = ['auth:session_token_expired', 'auth:session_token_invalid', 'auth:session_not_exist'];

/** Not found metadata statuses */
export const NotFoundErrorStatuses = [401, 403, 404];