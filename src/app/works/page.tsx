import type { Metadata } from "next";
import GrainOverlay from "@/components/grain-overlay";
import SiteFooter from "@/components/site-footer";
import SiteNav from "@/components/site-nav";
import WorkEntry from "@/components/work-entry";
import { getAllWorks } from "@/lib/works";

export const metadata: Metadata = {
  title: "工作",
  description: "俞世泽的社区、内容与视觉项目。",
  alternates: {
    canonical: "https://yushizehuohuo-gif.github.io/huohuoweb/works/",
  },
  openGraph: {
    title: "工作 | 俞世泽 / HuoHuoOvO",
    description: "Boommunity、DOTA2 社区与内容工作、DOTA2 角色与视觉项目。",
    url: "https://yushizehuohuo-gif.github.io/huohuoweb/works/",
    type: "website",
    images: ["https://yushizehuohuo-gif.github.io/huohuoweb/og.png"],
  },
};

export default async function WorksPage() {
  const works = await getAllWorks();

  return (
    <>
      <GrainOverlay />
      <SiteNav />
      <main
        id="main-content"
        tabIndex={-1}
        className="page-shell relative z-10 overflow-x-clip"
      >
        <div className="mx-auto max-w-[1240px]">
          <header className="page-header">
            <div className="flex items-center justify-between gap-4">
              <p className="eyebrow eyebrow-accent">Selected work</p>
              <p className="micro-meta text-muted">
                {String(works.length).padStart(2, "0")} projects
              </p>
            </div>
            <div className="page-header__title">
              <h1>工作</h1>
              <p>社区、内容与视觉实践。</p>
            </div>
          </header>

          <div className="work-index-list">
            {works.map((work, index) => (
              <WorkEntry key={work.slug} work={work} index={index} />
            ))}
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
