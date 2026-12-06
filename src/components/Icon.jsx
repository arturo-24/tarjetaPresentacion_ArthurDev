import { ArrowUpRight, Download, Layers, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon, WhatsappIcon } from "./BrandIcons";

const registry = {
  linkedin: LinkedinIcon,
  github: GithubIcon,
  whatsapp: WhatsappIcon,
  mail: Mail,
  layers: Layers,
  download: Download,
  arrow: ArrowUpRight,
};

/** Resuelve un icono por nombre para que los datos no importen componentes. */
export function Icon({ name, className = "h-5 w-5" }) {
  const Component = registry[name];
  if (!Component) return null;

  return <Component className={className} aria-hidden="true" />;
}
