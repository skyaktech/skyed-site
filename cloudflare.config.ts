export default {
  worker: {
    name: "skyed-site",
    compatibilityDate: "2026-12-25",
    assets: { notFoundHandling: "404-page" },
    domains: ["skyed.skyak.tech"],
    // Only the real domain, so search engines don't find copies.
    workersDev: false,
    previewUrls: false,
  },
};
