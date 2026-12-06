import { useCallback, useState } from "react";
import { AuroraBackground } from "./components/AuroraBackground";
import { ContactButton } from "./components/ContactButton";
import { Footer } from "./components/Footer";
import { LinkList } from "./components/LinkList";
import { ProfileHeader } from "./components/ProfileHeader";
import { QrModal } from "./components/QrModal";
import { SocialLinks } from "./components/SocialLinks";
import { TechStack } from "./components/TechStack";
import { UtilityBar } from "./components/UtilityBar";
import { profile } from "./data/profile";
import { useLanguage } from "./hooks/useLanguage";
import { useShare } from "./hooks/useShare";

export default function App() {
  const { language, setLanguage, t } = useLanguage();
  const [qrOpen, setQrOpen] = useState(false);

  const { share, shared } = useShare({
    title: `${profile.brand} — ${profile.name}`,
    text: t.roleLine,
  });

  const closeQr = useCallback(() => setQrOpen(false), []);

  return (
    <div className="relative min-h-[100dvh] w-full overflow-x-hidden bg-obsidian">
      <AuroraBackground />

      <main className="pt-safe pb-safe relative mx-auto flex w-full max-w-[580px] flex-col gap-7 px-5 md:max-w-[540px] md:gap-8 xl:max-w-[580px]">
        <UtilityBar
          t={t}
          language={language}
          onLanguageChange={setLanguage}
          onOpenQr={() => setQrOpen(true)}
          onShare={share}
          shared={shared}
        />

        <ProfileHeader t={t} />
        <SocialLinks t={t} />
        <ContactButton t={t} />
        <LinkList t={t} />
        <TechStack t={t} />
        <Footer t={t} />
      </main>

      <QrModal open={qrOpen} onClose={closeQr} t={t} />
    </div>
  );
  <div className="min-h-dvh pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]">
  {/* Tu barra superior y contenido */}
</div>
}
