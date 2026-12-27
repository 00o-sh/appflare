// The one export of @cloudflare/vitest-plugin' internal module that
// src/test/between-files.ts uses; `cloudflare:test` re-exports it as `reset`.
declare module "cloudflare:test-internal" {
  export function reset(): Promise<void>;
}
