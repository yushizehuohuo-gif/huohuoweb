import Link from "next/link";
import type { NowEntry } from "@/lib/homepage-content";

export default function PersonalIndex({ entries }: { entries: NowEntry[] }) {
  return (
    <section
      id="now"
      aria-labelledby="now-title"
      className="section-editorial bg-paper px-5 py-20 text-ink sm:px-8 md:px-10 md:py-28 lg:px-16"
    >
      <div className="mx-auto max-w-[1240px]">
        <header className="section-heading" data-reveal>
          <div>
            <p className="eyebrow eyebrow-accent">Now / 2026.07</p>
            <h2 id="now-title">现在</h2>
          </div>
          <p>正在推进的四件事。</p>
        </header>

        <div className="now-list border-y border-rule">
          {entries.map((entry) => (
            <Link
              key={entry.label}
              href={entry.href}
              className="now-row editorial-link"
              data-reveal
            >
              <span className="micro-meta text-muted">{entry.label}</span>
              <span className="now-row__title">{entry.title}</span>
              <span className="font-cjk text-sm leading-7 text-deep">
                {entry.description}
              </span>
              <span className="micro-meta text-accent">{entry.status}</span>
              <span className="now-row__arrow" aria-hidden="true">
                ↗
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
