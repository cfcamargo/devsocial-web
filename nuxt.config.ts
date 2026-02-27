// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: ["@nuxt/eslint", "@nuxt/ui", "@nuxtjs/i18n"],

  i18n: {
    locales: [
      { code: "pt-BR", language: "pt-BR", name: "Português" },
      { code: "en", language: "en-US", name: "English" },
    ],
    defaultLocale: "pt-BR",
    vueI18n: "~/i18n.config.ts",
    strategy: "prefix_except_default",
    customRoutes: "config",
    pages: {
      about: { "pt-BR": "/sobre", en: "/about" },
      projects: { "pt-BR": "/projetos", en: "/projects" },
      contact: { "pt-BR": "/contato", en: "/contact" },
    },
  },

  components: [
    {
      path: "~/components",
      pathPrefix: false,
    },
  ],

  devtools: {
    enabled: true,
  },

  css: ["~/assets/css/main.css"],

  routeRules: {
    "/": { prerender: true },
    "/pt": { redirect: "/" },
    "/pt/**": { redirect: "/" },
  },

  compatibilityDate: "2025-01-15",

  eslint: {
    config: {
      stylistic: {
        commaDangle: "never",
        braceStyle: "1tbs",
      },
    },
  },
});
