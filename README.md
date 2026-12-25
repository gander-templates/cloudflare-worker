# cloudflare-worker

Cloudflare **Workers** template (not Cloudflare Pages). TypeScript, `cf` CLI, Vitest, Biome. Requires Node 26.

```sh
npm install
npm run cf-typegen   # generate .cloudflare/types (not committed)
npm run dev          # local dev server
npm test
npm run deploy:preview   # build and deploy a preview of the current branch
npm run deploy:prod      # build and deploy to production
```

Rename `name` in `package.json` and `cloudflare.config.ts` after copying the template.
