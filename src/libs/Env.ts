import { createEnv } from '@t3-oss/env-nextjs';
import * as z from 'zod';

const isProduction = process.env.NODE_ENV === 'production';

export const Env = createEnv({
  client: {
    // Canonical origin of the deployed site, used for metadata, the sitemap and robots.txt
    NEXT_PUBLIC_SITE_URL: isProduction ? z.url() : z.string().optional(),
    // Path the export is mounted under, unset at the domain root. Mirrors next.config.ts's basePath.
    NEXT_PUBLIC_BASE_PATH: z.string().optional(),
  },
  shared: {
    NODE_ENV: z.enum(['test', 'development', 'production']).optional(),
  },
  // You need to destructure all the keys manually
  runtimeEnv: {
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
    NEXT_PUBLIC_BASE_PATH: process.env.NEXT_PUBLIC_BASE_PATH,
    NODE_ENV: process.env.NODE_ENV,
  },
});
