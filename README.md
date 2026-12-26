# skyed-site

The website of [Skyed](https://github.com/skyaktech/skyed), at [skyed.skyak.tech](https://skyed.skyak.tech).

It is plain HTML and CSS in `public/`, with no build. Cloudflare Workers serves the files.

```sh
npx wrangler dev --assets public   # Shows the site on http://localhost:8787
cf deploy public                   # Publishes it by hand
```

`cf` is Cloudflare's CLI: `npm install -g cf`. Its settings are in `cloudflare.config.ts`.

Cloudflare publishes every push to `main`, with `npx cf@1 deploy public`. Every other branch gets a preview, with a link in its pull request.

When a new version of Skyed changes its speed, languages or requirements, update `public/index.html`: the text, the two tables and the JSON-LD in the head. The download link always goes to the newest release.
