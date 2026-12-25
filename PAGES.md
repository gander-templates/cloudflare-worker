# Pages Functions equivalent in a Worker

Cloudflare Pages = static files + `functions/` (file-based routes). A Worker covers the same with static `assets` plus a `fetch` handler. The one difference: there is no file-based routing, so routes are matched in code.

1. Put static files in `public/`.
2. Enable assets. `runWorkerFirst` sends only matching paths to your code; everything else is served from `public/` directly. In `cloudflare.config.ts` (add `bindings` to the `cf/config` import):

    ```ts
    worker: {
        assets: { runWorkerFirst: ["/api/*"] },
        env: { ASSETS: bindings.assets() },
    }
    ```

    and point `wrangler.config.ts` at the directory:

    ```ts
    import { defineWranglerConfig } from "wrangler/experimental-config";

    export default defineWranglerConfig({ assetsDirectory: "./public", types: { generate: false } });
    ```

3. Run `npm run cf-typegen` so `env.ASSETS` is typed, then handle the routes in `src/index.ts`:

    ```ts
    export default {
        async fetch(request, env): Promise<Response> {
            const { pathname } = new URL(request.url);

            if (pathname === "/api/hello") {
                return Response.json({ hello: "world" });
            }

            return env.ASSETS.fetch(request); // fall back to static files
        },
    } satisfies ExportedHandler<Env>;
    ```

For many routes, use a router such as Hono instead of `if` chains. In Pages terms: `functions/api/hello.ts` becomes the `/api/hello` branch above, and `_routes.json` becomes `run_worker_first`.

Note: tests via `exports.default.fetch()` do not serve assets; test the `/api/*` handlers there.
