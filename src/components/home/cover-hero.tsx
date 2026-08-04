import Link from "next/link";
import type { CoverCopy, HeroLink } from "@/lib/homepage-content";
import HeroPointerInteraction from "./hero-pointer-interaction";
import TextPattern from "./text-pattern";

export default function CoverHero({
  copy,
  links,
}: {
  copy: CoverCopy;
  links: HeroLink[];
}) {
  return (
    <section
      id="cover"
      aria-labelledby="cover-title"
      className="cover-shell relative overflow-hidden bg-paper px-5 pb-8 pt-24 text-ink sm:px-8 md:min-h-screen md:px-10 md:pb-10 md:pt-28 lg:px-16"
    >
      <HeroPointerInteraction />
      <TextPattern className="cover-pattern" />

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-8rem)] max-w-[1480px] flex-col justify-end">
        <div className="hero-reveal hero-reveal--0 mb-auto flex items-start justify-between gap-6 border-t border-rule pt-4">
          <p className="eyebrow eyebrow-accent">{copy.chineseName}</p>
          <p className="micro-meta max-w-[16rem] text-right text-muted">
            {copy.fields.join(" / ")}
          </p>
        </div>

        <div className="pb-10 pt-24 md:pb-14">
          <h1
            id="cover-title"
            className="hero-reveal hero-reveal--1 font-display text-[clamp(4.4rem,13vw,12.5rem)] font-medium leading-[0.76] tracking-[-0.065em] text-ink"
          >
            {copy.name}
          </h1>

          <div className="mt-8 grid gap-8 md:grid-cols-[0.38fr_0.62fr] md:items-end">
            <p className="hero-reveal hero-reveal--2 font-display text-sm text-deep">
              {copy.handle}
            </p>
            <p className="hero-reveal hero-reveal--3 font-cjk text-[clamp(1.8rem,4.5vw,4.8rem)] font-medium leading-[1.06] text-ink md:text-right">
              {copy.anchor}
            </p>
          </div>
        </div>

        <nav
          aria-label="首页入口"
          className="hero-reveal hero-reveal--4 cover-index grid border-y border-rule sm:grid-cols-2 lg:grid-cols-4"
        >
          {links.map((item) => {
            const content = (
              <>
                <span className="micro-meta text-muted">{item.label}</span>
                <span className="font-display text-lg font-medium text-ink">
                  {item.title}
                </span>
                <span className="cover-index-line" />
              </>
            );

            return item.href.startsWith("#") ? (
              <a key={item.href} href={item.href} className="cover-index-link">
                {content}
              </a>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className="cover-index-link"
              >
                {content}
              </Link>
            );
          })}
        </nav>
      </div>
    </section>
  );
}
