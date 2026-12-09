# cloudflare-worker

Cloudflare **Workers** template (not Cloudflare Pages). TypeScript, Wrangler, Vitest, Biome. Requires Node 26.

```sh
npm install
npm run cf-typegen   # generate worker-configuration.d.ts
npm run dev          # local dev server
npm test
npm run deploy
```

Rename `name` in `package.json` and `wrangler.jsonc` after copying the template.
