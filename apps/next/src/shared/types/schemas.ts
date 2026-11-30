import z from 'zod';



/**
 * Zod parse booleanish values ("false" > false, instead of non-empty string true)
 */
export const zBoolean = z.preprocess((value) => {
  if (value === 'true') return true;
  if (value === 'false') return false;
  return value;
}, z.boolean());



/** Zod iso date */
export const zISO = z.union([z.iso.date(), z.iso.datetime()]);



export const AnimePlayerDataSchema = z.object({
  anime_id: z.string().nonempty(),
  team_id: z.string().nonempty().nullable(),
  team_name: z.string().nonempty().nullable(),
  episode: z.coerce.number().positive().nullable(),
  provider: z.enum(['ashdi_vod', 'moonanime_vod', 'tortuga_vod']).nullable(),
  time: z.number(),
  updated_at: zISO
});
