import { profile } from "./profile";

export const LANGUAGES = ["es", "en"];
export const DEFAULT_LANGUAGE = "es";

export const translations = {
  es: {
    htmlLang: "es",
    roleLine: `${profile.role} • ${profile.secondaryRole}`,

    utility: {
      openQr: "Abrir código QR del perfil",
      share: "Compartir este perfil",
      shared: "Enlace copiado",
      languageGroup: "Seleccionar idioma",
      switchTo: (code) => (code === "es" ? "Cambiar a español" : "Cambiar a inglés"),
    },

    avatarAlt: profile.name,

    social: {
      linkedin: "Abrir LinkedIn de Arturo Cochea",
      github: "Abrir GitHub de Arturo Cochea",
      whatsapp: "Escribir por WhatsApp a Arturo Cochea",
      email: "Enviar un correo a Arturo Cochea",
    },

    contact: {
      label: "Guardar Contacto (.vcf)",
      hint: "Descarga la tarjeta de contacto de Arturo Cochea",
    },

    links: {
      linkedin: { title: "LinkedIn", subtitle: "Arturo Cochea • Perfil Profesional" },
      github: { title: "GitHub", subtitle: `@${profile.githubUsername} • Repositorios y Código` },
      portfolio: { title: "Portafolio & Proyectos Web", subtitle: "Arquitectura Full-Stack & UI" },
      whatsapp: { title: "WhatsApp Directo", subtitle: `${profile.phone} • Mensaje rápido` },
      cv: { title: "Descargar CV (PDF)", subtitle: "Full-Stack Engineer & Marketing" },
    },

    linkOpensNewTab: "se abre en una pestaña nueva",
    linkDownloads: "descarga un archivo",

    stack: {
      label: "// core_stack",
      region: "Tecnologías principales",
    },

    qr: {
      title: "Comparte mi perfil",
      description: "Escanea para abrir ArthurDev en tu dispositivo.",
      close: "Cerrar",
      alt: "Código QR que abre este perfil",
      generating: "Generando código QR…",
    },

    footer: "Built with clean code",
    navLabel: "Acciones del perfil",
    linksLabel: "Enlaces principales",
  },

  en: {
    htmlLang: "en",
    roleLine: `${profile.role} • ${profile.secondaryRole}`,

    utility: {
      openQr: "Open profile QR code",
      share: "Share this profile",
      shared: "Link copied",
      languageGroup: "Select language",
      switchTo: (code) => (code === "es" ? "Switch to Spanish" : "Switch to English"),
    },

    avatarAlt: profile.name,

    social: {
      linkedin: "Open Arturo Cochea's LinkedIn",
      github: "Open Arturo Cochea's GitHub",
      whatsapp: "Message Arturo Cochea on WhatsApp",
      email: "Send an email to Arturo Cochea",
    },

    contact: {
      label: "Save Contact (.vcf)",
      hint: "Download Arturo Cochea's contact card",
    },

    links: {
      linkedin: { title: "LinkedIn", subtitle: "Arturo Cochea • Professional Profile" },
      github: { title: "GitHub", subtitle: `@${profile.githubUsername} • Repositories & Code` },
      portfolio: { title: "Portfolio & Web Projects", subtitle: "Full-Stack Architecture & UI" },
      whatsapp: { title: "Direct WhatsApp", subtitle: `${profile.phone} • Quick message` },
      cv: { title: "Download CV (PDF)", subtitle: "Full-Stack Engineer & Marketing" },
    },

    linkOpensNewTab: "opens in a new tab",
    linkDownloads: "downloads a file",

    stack: {
      label: "// core_stack",
      region: "Core technologies",
    },

    qr: {
      title: "Share my profile",
      description: "Scan to open ArthurDev on your device.",
      close: "Close",
      alt: "QR code that opens this profile",
      generating: "Generating QR code…",
    },

    footer: "Built with clean code",
    navLabel: "Profile actions",
    linksLabel: "Main links",
  },
};
