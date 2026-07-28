import Link from "next/link";

const facts = [
  "游戏社区与内容运营",
  "视觉、AI 工具与个人项目",
  "九篇从大学留到现在的旧文",
];

export default function ArchiveFooter() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="section-editorial about-home bg-paper px-5 py-20 text-ink sm:px-8 md:px-10 md:py-28 lg:px-16"
    >
      <div className="mx-auto max-w-[1240px] border-t border-rule pt-8">
        <div className="grid gap-14 md:grid-cols-[0.36fr_0.64fr]">
          <div data-reveal>
            <p className="eyebrow eyebrow-accent">About</p>
            <h2 id="about-title">俞世泽</h2>
            <p className="mt-3 font-display text-sm text-muted">
              YUSHIZE / HuoHuoOvO / 火火
            </p>
          </div>

          <div data-reveal>
            <ul className="about-fact-list">
              {facts.map((fact, index) => (
                <li key={fact}>
                  <span className="micro-meta text-muted">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{fact}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4">
              <Link href="/about/" className="section-link">
                关于我 <span aria-hidden="true">↗</span>
              </Link>
              <a
                href="https://github.com/yushizehuohuo-gif"
                className="section-link"
              >
                GitHub <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
