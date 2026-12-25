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
                ctx.isPreview ? "PREVIEW" : "PRODUCTION",
            ),
        },
        // Full sampling by default; with real traffic use e.g. `headSamplingRate: ctx.isPreview ? 1 : 0.1`.
        observability: {
            enabled: true,
            headSamplingRate: 1,
            redactQueryString: false,
            issues: { enabled: true },
            logs: { enabled: true, invocationLogs: true, persist: true },
            traces: { enabled: true, persist: true },
        },
    },
}));
