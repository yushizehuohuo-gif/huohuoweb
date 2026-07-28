import type { Metadata } from "next";
import Link from "next/link";
import GrainOverlay from "@/components/grain-overlay";
import SiteFooter from "@/components/site-footer";
import SiteNav from "@/components/site-nav";
import { nowEntries, toolFootnotes } from "@/lib/homepage-content";

export const metadata: Metadata = {
  title: "关于俞世泽",
  description: "俞世泽 / YUSHIZE / HuoHuoOvO / 火火。",
  alternates: {
    canonical: "https://yushizehuohuo-gif.github.io/huohuoweb/about/",
  },
  openGraph: {
    title: "关于俞世泽 | HuoHuoOvO",
    description: "游戏社区与内容运营、视觉实践、AI 工作流与个人项目。",
    type: "profile",
    url: "https://yushizehuohuo-gif.github.io/huohuoweb/about/",
    images: ["https://yushizehuohuo-gif.github.io/huohuoweb/og.png"],
  },
};

const practices = [
  {
    number: "01",
    title: "社区与内容",
    text: "围绕游戏社区工作：官方内容、活动传播、创作者合作与玩家反馈。",
  },
  {
    number: "02",
    title: "视觉",
    text: "角色、活动视觉、编辑排版，以及让复杂内容更容易被看懂的视觉系统。",
  },
  {
    number: "03",
    title: "工具",
    text: "把 AI 和本地工作流放进研究、修改、协作与复盘，而不是只做一次性的展示。",
  },
  {
    number: "04",
    title: "文字",
    text: "保留从大学时期到现在的文章，也继续记录工作与生活里的具体问题。",
  },
] as const;

export default function AboutPage() {
  return (
    <>
      <GrainOverlay />
      <SiteNav />
      <main
        id="main-content"
        tabIndex={-1}
        className="page-shell about-page relative z-10 overflow-x-clip"
      >
        <div className="mx-auto max-w-[1240px]">
          <header className="about-header">
            <p className="eyebrow eyebrow-accent">About</p>
            <h1>俞世泽</h1>
            <div>
              <p className="about-header__alias">
                YUSHIZE / HuoHuoOvO / 火火
              </p>
              <p className="about-header__intro">
                我做游戏社区与内容运营，也做视觉实践和 AI 工作流。这个网站收录真实工作、个人项目与九篇旧文。
              </p>
            </div>
          </header>

          <section aria-labelledby="practice-title" className="about-block">
            <header>
              <p className="eyebrow eyebrow-accent">Practice</p>
              <h2 id="practice-title">在做什么</h2>
            </header>
            <div className="practice-grid">
              {practices.map((item) => (
                <article key={item.number}>
                  <span className="micro-meta text-muted">{item.number}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </section>

          <section aria-labelledby="about-now-title" className="about-block">
            <header>
              <p className="eyebrow eyebrow-accent">Now / 2026.07</p>
              <h2 id="about-now-title">现在</h2>
            </header>
            <div className="about-now-list">
              {nowEntries.map((entry) => (
                <Link key={entry.label} href={entry.href}>
                  <span className="micro-meta text-muted">{entry.label}</span>
                  <strong>{entry.title}</strong>
                  <span>{entry.description}</span>
                  <i>{entry.status}</i>
                </Link>
              ))}
            </div>
          </section>

          <section
            id="tools"
            aria-labelledby="tools-title"
            className="about-block"
          >
            <header>
              <p className="eyebrow eyebrow-accent">Working set</p>
              <h2 id="tools-title">工具</h2>
            </header>
            <ul className="tool-grid">
              {toolFootnotes.map((item) => (
                <li key={item.tool}>
                  <strong>{item.tool}</strong>
                  <span>{item.role}</span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="contact-title" className="about-contact">
            <div>
              <p className="eyebrow eyebrow-accent">Contact</p>
              <h2 id="contact-title">找到我</h2>
            </div>
            <a href="https://github.com/yushizehuohuo-gif">
              GitHub / yushizehuohuo-gif <span aria-hidden="true">↗</span>
            </a>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
