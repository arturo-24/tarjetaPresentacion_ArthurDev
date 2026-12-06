/**
 * Única fuente de verdad del proyecto.
 * Si cambia un teléfono, un correo o una URL, se cambia AQUÍ y en ningún otro sitio.
 */

/**
 * Resuelve un archivo de `public/` contra la base del despliegue.
 * En local `BASE_URL` es "/", y en GitHub Pages "/tarjetaPresentacion_ArthurDev/".
 * Sin esto, "/images/foo.png" apuntaría a la raíz del dominio y daría 404.
 */
const asset = (path) => `${import.meta.env.BASE_URL}${path}`.replace(/\/{2,}/g, "/");

export const profile = {
  brand: "ArthurDev",
  name: "Arturo Cochea",
  displayName: "<Arturo Cochea/>",
  eyebrow: "{ArthurDev}",
  role: "Full-Stack Engineer",
  secondaryRole: "Marketing Knowledge",

  phone: "+61 415 317 990",
  phoneInternational: "+61415317990",
  email: "arturo_cochea@hotmail.com",

  githubUsername: "arturo-24",
  githubUrl: "https://github.com/arturo-24",
  linkedinUrl: "https://www.linkedin.com/in/arturo-cochea",
  whatsappUrl: "https://wa.me/61415317990",

  // TODO: reemplazar por la URL definitiva del portafolio cuando exista.
  // Mientras tanto apunta a GitHub para no dejar un enlace roto.
  portfolioUrl: "https://github.com/arturo-24",

  photoUrl: asset("images/arturo-profile.png"),
  cvUrl: asset("cv/Arturo-Cochea-CV.pdf"),
  cvFileName: "Arturo-Cochea-CV.pdf",
  vcardFileName: "Arturo-Cochea.vcf",
};

/** Fila de iconos bajo el encabezado. `labelKey` resuelve en translations. */
export const socialLinks = [
  { id: "linkedin", icon: "linkedin", href: profile.linkedinUrl, external: true },
  { id: "github", icon: "github", href: profile.githubUrl, external: true },
  { id: "whatsapp", icon: "whatsapp", href: profile.whatsappUrl, external: true },
  { id: "email", icon: "mail", href: `mailto:${profile.email}`, external: false },
];

/** Lista principal de enlaces. Títulos y subtítulos viven en translations. */
export const mainLinks = [
  { id: "linkedin", icon: "linkedin", href: profile.linkedinUrl, external: true },
  { id: "github", icon: "github", href: profile.githubUrl, external: true },
  { id: "portfolio", icon: "layers", href: profile.portfolioUrl, external: true },
  { id: "whatsapp", icon: "whatsapp", href: profile.whatsappUrl, external: true },
  {
    id: "cv",
    icon: "download",
    href: profile.cvUrl,
    external: false,
    download: profile.cvFileName,
  },
];

export const techStack = [
  "Python",
  "Django",
  "C# / .NET",
  "React",
  "Vue.js",
  "PostgreSQL",
];
