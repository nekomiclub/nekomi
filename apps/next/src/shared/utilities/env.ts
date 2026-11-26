/** @fileoverview NextJS env handler */

import z, { ZodError } from 'zod';



/** Environment config schema */
const EnvConfigSchema = z.object({
  API_KEY_SK: z.string().optional(),

  NEXT_PUBLIC_NEKOMI_API_URL: z.string(),

  NEXT_PUBLIC_GIT_SHA: z.string().optional(),
  NEXT_PUBLIC_APP_VERSION: z.string().optional(),

  NEXT_PUBLIC_FIREBASE_API_KEY: z.string().optional(),
  NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN: z.string().optional(),
  NEXT_PUBLIC_FIREBASE_PROJECT_ID: z.string().optional(),
  NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET: z.string().optional(),
  NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID: z.string().optional(),
  NEXT_PUBLIC_FIREBASE_APP_ID: z.string().optional(),
});

export type TEnvConfigSchema = z.infer<typeof EnvConfigSchema>



/** Get enviromental variable function */
function env<K extends keyof TEnvConfigSchema>(key: K): TEnvConfigSchema[K] {
  try {
    // Implicitly provide env variables into client
    return EnvConfigSchema.parse({
      API_KEY_SK: process.env.API_KEY_SK,

      NEXT_PUBLIC_NEKOMI_API_URL: process.env.NEXT_PUBLIC_NEKOMI_API_URL,

      NEXT_PUBLIC_GIT_SHA: process.env.NEXT_PUBLIC_GIT_SHA,
      NEXT_PUBLIC_APP_VERSION: process.env.NEXT_PUBLIC_APP_VERSION,

      NEXT_PUBLIC_FIREBASE_API_KEY: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
      NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
      NEXT_PUBLIC_FIREBASE_PROJECT_ID: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
      NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
      NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
      NEXT_PUBLIC_FIREBASE_APP_ID: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
    } satisfies Record<keyof TEnvConfigSchema, string | undefined>)[key];
  } catch (e) {
    if (e instanceof ZodError) {
      console.log(e);

      /* eslint-disable-next-line preserve-caught-error */
      throw new Error(`[Env]: Env parse is invalid. Errors: ${JSON.stringify(e, null, 2)}`);
    } else throw e;
  }
}



export default env;