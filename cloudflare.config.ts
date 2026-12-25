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
        // Previews sample everything; production samples 10% and keeps query strings out of the logs.
        observability: {
            enabled: true,
            headSamplingRate: ctx.isPreview ? 1 : 0.1,
            redactQueryString: ctx.isPreview ? false : true,
            issues: { enabled: true },
            logs: { enabled: true, invocationLogs: true, persist: true },
            traces: {
                enabled: true,
                headSamplingRate: ctx.isPreview ? 1 : 0.1,
                persist: true,
            },
        },
    },
}));
