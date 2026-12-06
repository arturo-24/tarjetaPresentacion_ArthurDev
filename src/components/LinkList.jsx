import { LinkCard } from "./LinkCard";
import { mainLinks } from "../data/profile";

export function LinkList({ t }) {
  return (
    <section aria-label={t.linksLabel} className="relative z-10">
      <ul className="flex flex-col gap-3">
        {mainLinks.map((link) => (
          <LinkCard
            key={link.id}
            link={link}
            title={t.links[link.id].title}
            subtitle={t.links[link.id].subtitle}
            hint={link.download ? t.linkDownloads : t.linkOpensNewTab}
          />
        ))}
      </ul>
    </section>
  );
}
