import { Icon } from "./Icon";
import { socialLinks } from "../data/profile";

export function SocialLinks({ t }) {
  return (
    <ul className="relative z-10 flex items-center justify-center gap-3">
      {socialLinks.map((link) => (
        <li key={link.id}>
          <a
            href={link.href}
            aria-label={t.social[link.id]}
            {...(link.external
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-hairline
              bg-surface/80 text-text-secondary transition-colors duration-200
              hover:border-hairline-strong hover:bg-surface-hover hover:text-accent-cyan
              active:bg-surface-hover"
          >
            <Icon name={link.icon} className="h-5 w-5" />
          </a>
        </li>
      ))}
    </ul>
  );
}
