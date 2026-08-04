import type { Metadata } from "next";
import Link from "next/link";
import GrainOverlay from "@/components/grain-overlay";
import SiteFooter from "@/components/site-footer";
import SiteNav from "@/components/site-nav";
import { assetPath, SITE_URL, SOCIAL_IMAGE } from "@/lib/site";

export const metadata: Metadata = {
  title: "视觉档案",
  description: "俞世泽参与的 DOTA2 活动传播、内容视觉、角色场景与合作项目公开切片。",
  alternates: {
    canonical: `${SITE_URL}/visual/`,
  },
  openGraph: {
    title: "视觉档案 | 俞世泽",
    description: "活动传播、内容视觉、角色场景与合作项目的公开工作切片。",
    type: "website",
    url: `${SITE_URL}/visual/`,
    images: [SOCIAL_IMAGE],
  },
};

const archiveGroups = [
  {
    number: "01",
    label: "Event",
    title: "BW 2026 参展传播",
    image: "/media/work/dota2-community/bw2026-exhibition.webp",
    alt: "DOTA2 参加 BilibiliWorld 2026 的公开传播画面",
    fit: "cover",
  },
  {
    number: "02",
    label: "Editorial",
    title: "DOTA2 交响音乐会",
    image: "/media/work/dota2-community/concert-2026.webp",
    alt: "DOTA2 交响音乐会公开售票信息画面",
    fit: "cover",
  },
  {
    number: "03",
    label: "Matchday",
    title: "TI 赛事信息",
    image: "/media/work/dota2-community/ti2026-results.webp",
    alt: "TI2026 中国区预选赛赛果信息图",
    fit: "cover",
  },
  {
    number: "04",
    label: "World",
    title: "信使小镇",
    image: "/media/visual/courier-town.webp",
    alt: "信使小镇主题长幅场景",
    fit: "contain",
  },
  {
    number: "05",
    label: "Scene",
    title: "秘密商店场景单元",
    image: "/media/visual/secret-shop.webp",
    alt: "信使小镇中的秘密商店场景单元",
    fit: "contain",
  },
  {
    number: "06",
    label: "Collaboration",
    title: "城市交通卡",
    image: "/media/work/dota2-visual/transit-card.webp",
    alt: "DOTA2 城市交通卡合作项目公开画面",
    fit: "cover",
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
              <p>真实项目里的活动传播、内容视觉、角色场景与合作切片。</p>
            </div>
          </header>

          <div className="visual-archive-grid">
            {archiveGroups.map((item) => (
              <article
                key={item.number}
                className="visual-archive-card"
                data-fit={item.fit}
              >
                <div className="visual-archive-card__field">
                  {/* eslint-disable-next-line @next/next/no-img-element -- Archive images are static-exported and already optimized as WebP. */}
                  <img
                    src={assetPath(item.image)}
                    alt={item.alt}
                    loading="lazy"
                  />
                  <i aria-hidden="true">{item.label}</i>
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
