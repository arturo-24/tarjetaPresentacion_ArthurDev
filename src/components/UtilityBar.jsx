import { Check, QrCode, Share2 } from "lucide-react";
import { LANGUAGES } from "../data/translations";

const pill =
  "inline-flex items-center justify-center rounded-full border border-hairline " +
  "bg-white/[0.04] text-text-secondary backdrop-blur-md transition-colors duration-200 " +
  "hover:border-hairline-strong hover:bg-white/[0.08] hover:text-accent-cyan " +
  "active:bg-white/[0.12]";

export function UtilityBar({ t, language, onLanguageChange, onOpenQr, onShare, shared }) {
  return (
    <nav
      aria-label={t.navLabel}
      className="relative z-10 flex items-center justify-between gap-3"
    >
      <button
        type="button"
        onClick={onOpenQr}
        aria-label={t.utility.openQr}
        className={`${pill} h-12 w-12`}
      >
        <QrCode className="h-5 w-5" aria-hidden="true" />
      </button>

      <div className="flex items-center gap-2">
        <div className="relative">
          <button
            type="button"
            onClick={onShare}
            aria-label={t.utility.share}
            className={`${pill} h-12 w-12`}
          >
            {shared ? (
              <Check className="h-5 w-5 text-accent-teal" aria-hidden="true" />
            ) : (
              <Share2 className="h-5 w-5" aria-hidden="true" />
            )}
          </button>

          <span
            role="status"
            aria-live="polite"
            className={`pointer-events-none absolute top-full right-0 mt-2 rounded-lg border border-hairline
              bg-surface px-3 py-1.5 font-mono text-xs whitespace-nowrap text-text-primary shadow-lg
              transition-opacity duration-200 ${shared ? "opacity-100" : "opacity-0"}`}
          >
            {shared ? t.utility.shared : ""}
          </span>
        </div>

        <div
          role="group"
          aria-label={t.utility.languageGroup}
          className="flex h-12 items-center overflow-hidden rounded-full border border-hairline bg-white/[0.04] backdrop-blur-md"
        >
          {LANGUAGES.map((code) => {
            const active = code === language;

            return (
              <button
                key={code}
                type="button"
                onClick={() => onLanguageChange(code)}
                aria-label={t.utility.switchTo(code)}
                aria-pressed={active}
                className={`h-12 min-w-12 rounded-full px-3 font-mono text-xs font-medium tracking-wide uppercase
                  transition-colors duration-200 ${
                    active
                      ? "bg-white/10 text-text-primary"
                      : "text-text-secondary hover:text-accent-cyan"
                  }`}
              >
                {code}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
