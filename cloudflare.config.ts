export default {
  worker: {
    name: "skyed-site",
    compatibilityDate: "2026-12-25",
    assets: { notFoundHandling: "404-page" },
    domains: ["skyed.skyak.tech"],
    // The site itself is only on the real domain, so search engines don't find copies.
    workersDev: false,
    // Pull requests get a preview on workers.dev, which Cloudflare marks as "noindex".
    previewUrls: true,
  },
};
