import { createEnv } from '@t3-oss/env-nextjs';
import z from 'zod';



const env = createEnv({
  skipValidation: !!process.env.SKIP_ENV_VALIDATION,

  // Those are server side only variables, so they will be injected in runtime
  server: {
    API_KEY_SK: z.string(),

    /** Internal API url for SSR api calls */
    INTERNAL_NEKOMI_API_URI: z.url(),
  },

  //! Those are client side variables, they WILL BE INJECTED in build stage, so they are MUST BE SPECIFIED (except optional) in Dockerfile and PROPAGATED in publish workflow
  client: {
    NEXT_PUBLIC_NEKOMI_API_URL: z.url(),

    /** Git SHA provided by docker build */
    NEXT_PUBLIC_GIT_SHA: z.string().optional(),

    /** Current release tag version provided by docker build */
    NEXT_PUBLIC_APP_VERSION: z.string().optional(),
  },

  experimental__runtimeEnv: {
    NEXT_PUBLIC_NEKOMI_API_URL: process.env.NEXT_PUBLIC_NEKOMI_API_URL,

    NEXT_PUBLIC_GIT_SHA: process.env.NEXT_PUBLIC_GIT_SHA,
    NEXT_PUBLIC_APP_VERSION: process.env.NEXT_PUBLIC_APP_VERSION,
  },
});

export default env;