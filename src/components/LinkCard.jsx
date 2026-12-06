import { ArrowUpRight } from "lucide-react";
import { Icon } from "./Icon";

export function LinkCard({ link, title, subtitle, hint }) {
  const externalProps = link.external
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};
  const downloadProps = link.download ? { download: link.download } : {};

  return (
    <li>
      <a
        href={link.href}
        {...externalProps}
        {...downloadProps}
        className="glass-surface group flex min-h-16 w-full items-center gap-4 rounded-[18px] px-4 py-3.5
          transition-[transform,background-color,border-color] duration-200 hover:-translate-y-0.5
          hover:border-hairline-strong hover:bg-[rgba(20,25,35,0.82)] active:translate-y-0
          active:bg-[rgba(20,25,35,0.82)] sm:min-h-18"
      >
        <span
          aria-hidden="true"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-hairline
            bg-white/[0.03] text-accent-cyan transition-colors duration-200 group-hover:bg-accent-cyan/10"
        >
          <Icon name={link.icon} className="h-5 w-5" />
        </span>

        <span className="min-w-0 flex-1 text-left">
          <span className="block truncate text-[15px] font-semibold text-text-primary">
            {title}
          </span>
          <span className="mt-0.5 block text-[13px] leading-snug text-text-secondary">
            {subtitle}
          </span>
        </span>

        <ArrowUpRight
          className="h-5 w-5 shrink-0 text-text-secondary transition-colors duration-200 group-hover:text-accent-cyan"
          aria-hidden="true"
        />
        <span className="sr-only">{hint}</span>
      </a>
    </li>
  );
}
