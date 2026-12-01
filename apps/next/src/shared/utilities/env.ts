/** @fileoverview NextJS env handler */

import z, { ZodError } from 'zod';



/** Environment config schema */
const EnvConfigSchema = z.object({
  API_KEY_SK: z.string().optional(),

  INTERNAL_NEKOMI_API_URI: z.url().optional(),
  NEXT_PUBLIC_NEKOMI_API_URL: z.url(),

  NEXT_PUBLIC_GIT_SHA: z.string().optional(),
  NEXT_PUBLIC_APP_VERSION: z.string().optional(),
});

export type TEnvConfigSchema = z.infer<typeof EnvConfigSchema>



/** Get enviromental variable function */
function env<K extends keyof TEnvConfigSchema>(key: K): TEnvConfigSchema[K] {
  try {
    // Implicitly provide env variables into client
    return EnvConfigSchema.parse({
      API_KEY_SK: process.env.API_KEY_SK,

      INTERNAL_NEKOMI_API_URI: process.env.INTERNAL_NEKOMI_API_URI,
      NEXT_PUBLIC_NEKOMI_API_URL: process.env.NEXT_PUBLIC_NEKOMI_API_URL,

      NEXT_PUBLIC_GIT_SHA: process.env.NEXT_PUBLIC_GIT_SHA,
      NEXT_PUBLIC_APP_VERSION: process.env.NEXT_PUBLIC_APP_VERSION,
    } satisfies Record<keyof TEnvConfigSchema, string | undefined>)[key];
  } catch (e) {
    if (e instanceof ZodError) {
      console.log(e);

      /* eslint-disable-next-line preserve-caught-error */
      throw new Error(`[Env]: Env parse is invalid. Errors: ${z.prettifyError(e)}`);
    } else throw e;
  }
}



export default env;