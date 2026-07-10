/**
 * globals.d.ts
 * --------------------------------------------------------------
 * Ambient types for raw environment variables, kept in sync with
 * the Zod schema in `src/packages/env/env.app.ts`. This ONLY
 * affects editor autocomplete/type-checking of `process.env.*` —
 * it does not validate anything at runtime. Runtime validation
 * still goes through `envAppConfig`, never `process.env` directly.
 */
declare global {
  namespace NodeJS {
    interface ProcessEnv {
      NODE_ENV: "development" | "production" | "test";
      NEXT_PUBLIC_APP_NAME?: string;
      NEXT_PUBLIC_APP_VERSION?: string;
      PORT?: string;
    }
  }
}

export {};
