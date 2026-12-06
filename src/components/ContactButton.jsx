import { ContactRound } from "lucide-react";
import { downloadVCard } from "../lib/vcard";

export function ContactButton({ t }) {
  return (
    <button
      type="button"
      onClick={downloadVCard}
      title={t.contact.hint}
      className="bg-brand-gradient group relative z-10 flex min-h-15 w-full items-center justify-center gap-2.5
        rounded-full px-6 text-[15px] font-semibold text-[#03070f] shadow-[0_8px_24px_-12px_rgba(0,102,255,0.9)]
        transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
    >
      <ContactRound className="h-5 w-5" aria-hidden="true" />
      <span>{t.contact.label}</span>
    </button>
  );
}
