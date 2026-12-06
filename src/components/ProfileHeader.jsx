import { profile } from "../data/profile";

export function ProfileHeader({ t }) {
  return (
    <header className="relative z-10 flex flex-col items-center text-center">
      <div className="relative">
        <span
          aria-hidden="true"
          className="absolute -inset-3 rounded-full bg-accent-blue/20 blur-xl"
        />
        <div className="bg-brand-gradient relative rounded-full p-[2px]">
          <div className="rounded-full bg-obsidian p-[3px]">
            <img
              src={profile.photoUrl}
              alt={t.avatarAlt}
              width="96"
              height="96"
              className="h-24 w-24 rounded-full bg-surface object-cover object-[center_22%]"
            />
          </div>
        </div>
      </div>

      <p className="mt-5 font-mono text-sm tracking-wide text-accent-cyan">
        {profile.eyebrow}
      </p>

      <h1 className="mt-2 font-mono text-2xl font-bold tracking-tight text-text-primary sm:text-[28px]">
        {profile.displayName}
      </h1>

      <p className="mt-2 text-sm text-text-secondary sm:text-[15px]">{t.roleLine}</p>
    </header>
  );
}
