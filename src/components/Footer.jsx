import { profile } from "../data/profile";

export function Footer({ t }) {
  return (
    <footer className="relative z-10 text-center text-xs text-text-secondary/70">
      <p>
        {t.footer} •{" "}
        <span className="font-mono text-text-secondary">{profile.displayName}</span>
      </p>
    </footer>
  );
}
