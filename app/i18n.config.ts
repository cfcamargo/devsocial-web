export default defineI18nConfig(() => ({
  legacy: false,
  fallbackLocale: "en",
  messages: {
    en: {
      nav: {
        feed: "Feed",
        projects: "Projects",
        about: "About",
        contact: "Contact",
        en: "English",
        pt: "Portuguese",
      },
    },
    "pt-BR": {
      nav: {
        feed: "Feed",
        projects: "Projetos",
        about: "Sobre",
        contact: "Contato",
        en: "English",
        pt: "Portuguese",
      },
    },
  },
}));
