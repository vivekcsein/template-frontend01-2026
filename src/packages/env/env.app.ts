import { z } from "zod";

/**
 * Environment schema
 * Only variables defined here are allowed.
 */
const envSchema = z.object({
  NEXT_PUBLIC_APP_NAME: z.string().min(1).default("create-frontend-2026"),
  NEXT_PUBLIC_APP_VERSION: z.string().default("3.0.0"),
  NEXT_PUBLIC_API_PATH: z.string().default("/api"),
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),
  // Not NEXT_PUBLIC_ — server-only, so it's fine that this one is read
  // via full process.env (see note on rawEnv below).
  PORT: z.coerce.number().int().positive().default(3000),

  // Site identity & SEO
  NEXT_PUBLIC_SITE_URL: z.url().default("http://localhost:3000"),
  NEXT_PUBLIC_SITE_NAME: z.string().min(1).default("create-frontend-2026"),
  NEXT_PUBLIC_SITE_TITLE: z
    .string()
    .min(1)
    .default("top 1% Frontend Template of 2026"),
  NEXT_PUBLIC_LOGO_URL: z.url().default("http://localhost:3000/logo.png"),
  NEXT_PUBLIC_OG_IMAGE_URL: z
    .url()
    .default("http://localhost:3000/og-image.png"),
  NEXT_PUBLIC_SITE_DESCRIPTION: z
    .string()
    .min(1)
    .default(
      "Future-ready 2026 frontend template for creating robust, enterprise-level web apps.",
    ),
});

/**
 * Build the raw input object with EXPLICIT, literal `process.env.X`
 * references — do not swap this for spreading `process.env` directly.
 *
 * Next.js only statically inlines `NEXT_PUBLIC_*` vars into the client
 * bundle when it can see a literal `process.env.NEXT_PUBLIC_X` access
 * at build time. Passing the whole `process.env` object through (e.g.
 * `envSchema.safeParse(process.env)`) works fine on the server, but if
 * this module is ever imported by client code, `process.env` in the
 * browser only contains whatever got statically inlined elsewhere — so
 * every NEXT_PUBLIC_* field would silently fall back to its `.default()`
 * instead of erroring, since none of them are `.min(1)`-only required.
 * Listing each key explicitly here guarantees the client bundle actually
 * gets the real values.
 */
const rawEnv = {
  NEXT_PUBLIC_APP_NAME: process.env.NEXT_PUBLIC_APP_NAME,
  NEXT_PUBLIC_APP_VERSION: process.env.NEXT_PUBLIC_APP_VERSION,
  NEXT_PUBLIC_API_PATH: process.env.NEXT_PUBLIC_API_PATH,
  NODE_ENV: process.env.NODE_ENV,
  PORT: process.env.PORT,

  // NEXT_PUBLIC_ — server-only, so it's fine that this one is read
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  NEXT_PUBLIC_SITE_NAME: process.env.NEXT_PUBLIC_SITE_NAME,
  NEXT_PUBLIC_SITE_TITLE: process.env.NEXT_PUBLIC_SITE_TITLE,
  NEXT_PUBLIC_LOGO_URL: process.env.NEXT_PUBLIC_LOGO_URL,
  NEXT_PUBLIC_OG_IMAGE_URL: process.env.NEXT_PUBLIC_OG_IMAGE_URL,
  NEXT_PUBLIC_SITE_DESCRIPTION: process.env.NEXT_PUBLIC_SITE_DESCRIPTION,
};

/**
 * Validate environment variables
 */
const parsedEnv = envSchema.safeParse(rawEnv);

if (!parsedEnv.success) {
  console.error("❌ Invalid environment variables:");

  parsedEnv.error.issues.forEach((issue) => {
    console.error(`- ${issue.path.join(".")}: ${issue.message}`);
  });

  throw new Error("Environment validation failed");
}

/**
 * Export immutable config
 * (every field the schema validates gets exported — previously the six
 * SEO/site-identity fields were validated and then silently dropped)
 */
export const envAppConfig = Object.freeze({
  APP_NAME: parsedEnv.data.NEXT_PUBLIC_APP_NAME,
  APP_VERSION: parsedEnv.data.NEXT_PUBLIC_APP_VERSION,
  API_PATH: parsedEnv.data.NEXT_PUBLIC_API_PATH,
  NODE_ENV: parsedEnv.data.NODE_ENV,
  PORT: parsedEnv.data.PORT,

  SITE_URL: parsedEnv.data.NEXT_PUBLIC_SITE_URL,
  SITE_NAME: parsedEnv.data.NEXT_PUBLIC_SITE_NAME,
  SITE_TITLE: parsedEnv.data.NEXT_PUBLIC_SITE_TITLE,
  LOGO_URL: parsedEnv.data.NEXT_PUBLIC_LOGO_URL,
  OG_IMAGE_URL: parsedEnv.data.NEXT_PUBLIC_OG_IMAGE_URL,
  SITE_DESCRIPTION: parsedEnv.data.NEXT_PUBLIC_SITE_DESCRIPTION,
});

/**
 * Type-safe environment type
 */
export type EnvAppConfig = typeof envAppConfig;
