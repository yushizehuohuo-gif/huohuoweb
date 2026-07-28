import type { Metadata } from "next";
import Link from "next/link";
import GrainOverlay from "@/components/grain-overlay";
import SiteFooter from "@/components/site-footer";
import SiteNav from "@/components/site-nav";

export const metadata: Metadata = {
  title: "视觉档案",
  description: "俞世泽的角色、活动视觉、编辑排版与视觉系统练习。",
  alternates: {
    canonical: "https://yushizehuohuo-gif.github.io/huohuoweb/visual/",
  },
  openGraph: {
    title: "视觉档案 | 俞世泽",
    description: "角色、活动视觉、编辑排版与视觉系统。",
    type: "website",
    url: "https://yushizehuohuo-gif.github.io/huohuoweb/visual/",
    images: ["https://yushizehuohuo-gif.github.io/huohuoweb/og.png"],
  },
};

const archiveGroups = [
  {
    number: "01",
    label: "Character",
    title: "角色与轮廓",
    mode: "character",
  },
  {
    number: "02",
    label: "Event",
    title: "活动视觉",
    mode: "event",
  },
  {
    number: "03",
    label: "Editorial",
    title: "编辑与封面",
    mode: "editorial",
  },
  {
    number: "04",
    label: "Interface",
    title: "界面与秩序",
    mode: "interface",
  },
  {
    number: "05",
    label: "Generation",
    title: "生成图实验",
    mode: "generation",
  },
  {
    number: "06",
    label: "Process",
    title: "过程与版本",
    mode: "process",
  },
] as const;

export default function VisualPage() {
  return (
    <>
      <GrainOverlay />
      <SiteNav />
      <main
        id="main-content"
        tabIndex={-1}
        className="page-shell visual-page relative z-10 overflow-x-clip"
      >
        <div className="mx-auto max-w-[1240px]">
          <header className="page-header">
            <div className="flex items-center justify-between gap-4">
              <p className="eyebrow eyebrow-accent">Visual archive</p>
              <p className="micro-meta text-muted">06 fields</p>
            </div>
            <div className="page-header__title">
              <h1>图像</h1>
              <p>角色、活动视觉、编辑排版与视觉系统。</p>
            </div>
          </header>

          <div className="visual-archive-grid">
            {archiveGroups.map((item) => (
              <article
                key={item.number}
                className="visual-archive-card"
                data-mode={item.mode}
              >
                <div className="visual-archive-card__field" aria-hidden="true">
                  <span className="visual-archive-card__a" />
                  <span className="visual-archive-card__b" />
                  <span className="visual-archive-card__c" />
                  <i>{item.label}</i>
                </div>
                <div className="visual-archive-card__caption">
                  <span className="micro-meta text-muted">{item.number}</span>
                  <div>
                    <p>{item.label}</p>
                    <h2>{item.title}</h2>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <section className="visual-work-link">
            <p className="eyebrow eyebrow-accent">Applied visual work</p>
            <Link href="/works/dota2-visual/">
              DOTA2 角色与视觉项目 <span aria-hidden="true">↗</span>
            </Link>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
