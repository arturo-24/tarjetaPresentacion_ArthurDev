import { profile } from "../data/profile";

/** Escapa los caracteres reservados por RFC 6350 en un valor vCard. */
const escapeValue = (value) =>
  String(value)
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");

/** Construye el contenido vCard 3.0 a partir de los datos centralizados. */
export function buildVCard() {
  const [firstName, ...rest] = profile.name.split(" ");
  const lastName = rest.join(" ");

  return [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${escapeValue(lastName)};${escapeValue(firstName)};;;`,
    `FN:${escapeValue(profile.name)}`,
    `ORG:${escapeValue(profile.brand)}`,
    `TITLE:${escapeValue(profile.role)}`,
    `TEL;TYPE=CELL,VOICE:${profile.phoneInternational}`,
    `EMAIL;TYPE=INTERNET,PREF:${profile.email}`,
    // URLs con etiqueta visible (item1./X-ABLabel): así Contactos de iOS/macOS
    // muestra "LinkedIn" y "GitHub" en vez de dos "página web" sin nombre.
    `item1.URL:${profile.linkedinUrl}`,
    "item1.X-ABLabel:LinkedIn",
    `item2.URL:${profile.githubUrl}`,
    "item2.X-ABLabel:GitHub",
    // Campo de perfil social (iOS lo enlaza a la app de LinkedIn).
    `X-SOCIALPROFILE;TYPE=linkedin:${profile.linkedinUrl}`,
    // La nota repite el LinkedIn en texto plano: es el único campo que
    // TODOS los gestores de contactos conservan al importar.
    `NOTE:${escapeValue(
      `${profile.role} • ${profile.secondaryRole}\nLinkedIn: ${profile.linkedinUrl}\nGitHub: ${profile.githubUrl}`,
    )}`,
    "END:VCARD",
  ].join("\r\n");
}

/** Genera y descarga el .vcf sin backend. */
export function downloadVCard() {
  const blob = new Blob([buildVCard()], {
    type: "text/vcard;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");

  anchor.href = url;
  anchor.download = profile.vcardFileName;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);

  // Dar tiempo al navegador a iniciar la descarga antes de liberar el objeto.
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
