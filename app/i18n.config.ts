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
      admin: {
        login: {
          title: "Access Panel",
          description: "Enter your administrator credentials",
          email: "E-mail",
          emailPlaceholder: "admin{'@'}example.com",
          emailRequired: "E-mail is required",
          emailInvalid: "Invalid e-mail",
          password: "Password",
          passwordMin: "The password must be at least 6 characters long",
          remember: "Remember me",
          forgotPassword: "Forgot password?",
          submit: "Sign In",
        },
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
      admin: {
        login: {
          title: "Acessar Painel",
          description: "Entre com suas credenciais de administrador",
          email: "E-mail",
          emailPlaceholder: "admin{'@'}exemplo.com",
          emailRequired: "E-mail é obrigatório",
          emailInvalid: "E-mail inválido",
          password: "Senha",
          passwordMin: "A senha deve ter pelo menos 6 caracteres",
          remember: "Lembrar-me",
          forgotPassword: "Esqueceu a senha?",
          submit: "Entrar",
        },
      },
    },
  },
}));
