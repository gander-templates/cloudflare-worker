import { bindings, defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

/**
 * A deploy deletes plain-text dashboard variables (there is no `keep_vars`): set them here
 * with `bindings.text()`, or keep them as secrets with `bindings.secret()`.
 */
export default defineConfig((ctx) => ({
    worker: {
        name: "cloudflare-worker",
        compatibilityDate: "2026-12-01",
        compatibilityFlags: ["nodejs_compat"],
        entrypoint,
        workersDev: true,
        previewUrls: true,
        // Previews do not inherit production bindings or secrets: give every binding a preview value here.
        env: {
            ENVIRONMENT: bindings.text(
                ctx.isPreview ? "preview" : "production",
            ),
        },
        // Previews are the dev environment (non-production branches), so keep full observability there.
        // In production with real traffic lower headSamplingRate, or set redactQueryString if URLs carry tokens.
        observability: ctx.isPreview
            ? {
                  enabled: true,
                  headSamplingRate: 1,
                  redactQueryString: false,
                  issues: { enabled: true },
                  logs: {
                      enabled: true,
                      headSamplingRate: 1,
                      invocationLogs: true,
                      persist: true,
                  },
                  traces: { enabled: true, headSamplingRate: 1, persist: true },
              }
            : {
                  enabled: true,
                  issues: { enabled: true },
                  logs: { enabled: true },
                  traces: { enabled: true },
              },
    },
}));
