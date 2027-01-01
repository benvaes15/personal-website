// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ["@nuxtjs/seo", "@nuxt/fonts", "@nuxt/image","@nuxt/content"],
  compatibilityDate: "2025-07-15",
  devtools: { enabled: false },
  css: ["~/assets/css/main.css"],
  fonts: {
    defaults: { weights: [400, 500, 600] },
  },
  site: {
    url: "https://benvaes.be",
    name: "Ben Vaes",
    description:
      "Developer in Belgium. Building, learning and writing it down.",
    defaultLocale: "en",
  },
  content: {
    experimental: { sqliteConnector: "native" },
  },
});
