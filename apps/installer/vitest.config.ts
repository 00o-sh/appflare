import { cloudflareTest } from "@cloudflare/vitest-plugin";
import { defineConfig } from "vitest/config";
import { localWorkerCap } from "../../vitest.shared.ts";

// Worker test project: tests run inside workerd with wrangler.jsonc's bindings
// (a local D1 as DB, the development vars). Every outgoing request goes to the
// fakes in src/test/, never to Cloudflare or GitHub.
//
// Resolution: `@appflare/source` first so the workspace packages resolve to
// their TypeScript source, then the Workers conditions.
const conditions = [
  "@appflare/source",
  "workerd",
  "worker",
  "module",
  "browser",
  "development|production",
];

export default defineConfig({
  plugins: [
    cloudflareTest({
      main: "./src/index.ts",
      wrangler: { configPath: "./wrangler.jsonc" },
    }),
  ],
  resolve: { conditions },
  ssr: { resolve: { conditions } },
  test: {
    ...localWorkerCap,
    include: ["src/**/*.test.ts"],
  },
});
