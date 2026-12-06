import { techStack } from "../data/profile";

export function TechStack({ t }) {
  return (
    <section aria-label={t.stack.region} className="relative z-10">
      <div className="flex items-center gap-3">
        <span className="font-mono text-xs tracking-wide text-text-secondary">
          {t.stack.label}
        </span>
        <span
          aria-hidden="true"
          className="h-px flex-1 bg-gradient-to-r from-hairline to-transparent"
        />
      </div>

      <ul className="mt-3.5 flex flex-wrap gap-2">
        {techStack.map((tech) => (
          <li
            key={tech}
            className="glass-surface rounded-lg px-2.5 py-1.5 font-mono text-xs text-text-secondary"
          >
            {tech}
          </li>
        ))}
      </ul>
    </section>
  );
}
