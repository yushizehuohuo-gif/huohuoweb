import Link from "next/link";
import type { WorkTrace as WorkTraceItem } from "@/lib/homepage-content";

function ProjectGraphic({ item }: { item: WorkTraceItem }) {
  return (
    <div
      aria-hidden="true"
      className="project-graphic"
      data-visual={item.visual}
    >
      <div className="project-graphic__top micro-meta">
        <span>HUOHUO / {item.number}</span>
        <span>{item.period}</span>
      </div>

      {item.visual === "signals" && (
        <div className="signal-board">
          <span />
          <span />
          <span />
          <span />
          <i />
          <i />
          <i />
        </div>
      )}

      {item.visual === "community" && (
        <div className="community-board">
          <span>DOTA2</span>
          <span>TI</span>
          <i />
          <i />
        </div>
      )}

      {item.visual === "characters" && (
        <div className="character-board">
          <span />
          <span />
          <span />
          <i />
          <i />
        </div>
      )}

      <p className="project-graphic__title">{item.title}</p>
    </div>
  );
}

export default function WorkTrace({ items }: { items: WorkTraceItem[] }) {
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="section-editorial bg-paper px-5 py-20 text-ink sm:px-8 md:px-10 md:py-28 lg:px-16"
    >
      <div className="mx-auto max-w-[1240px]">
        <header className="section-heading" data-reveal>
          <div>
            <p className="eyebrow eyebrow-accent">Selected work</p>
            <h2 id="work-title">工作</h2>
          </div>
          <Link href="/works/" className="section-link">
            全部项目 <span aria-hidden="true">↗</span>
          </Link>
        </header>

        <div className="selected-work-grid">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="selected-work-card"
              data-reveal
            >
              <ProjectGraphic item={item} />
              <div className="selected-work-card__copy">
                <div className="micro-meta flex items-center justify-between gap-4 text-muted">
                  <span>{item.period}</span>
                  <span>{item.role}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <ul aria-label="项目关键词">
                  {item.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
