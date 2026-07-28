import type { Metadata } from "next";
import ArchiveFooter from "@/components/home/archive-footer";
import CoverHero from "@/components/home/cover-hero";
import MotionObserver from "@/components/home/motion-observer";
import NotesFragments from "@/components/home/notes-fragments";
import PersonalIndex from "@/components/home/personal-index";
import VisualField from "@/components/home/visual-field";
import WorkTrace from "@/components/home/work-trace";
import GrainOverlay from "@/components/grain-overlay";
import SiteFooter from "@/components/site-footer";
import SiteNav from "@/components/site-nav";
import {
  coverCopy,
  heroLinks,
  nowEntries,
  workTraces,
} from "@/lib/homepage-content";
import { getAllNotes } from "@/lib/notes";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://yushizehuohuo-gif.github.io/huohuoweb/",
  },
  openGraph: {
    type: "website",
    locale: "zh_CN",
    url: "https://yushizehuohuo-gif.github.io/huohuoweb/",
    siteName: "HuoHuoOvO",
    title: "俞世泽 / YUSHIZE / HuoHuoOvO",
    description:
      "俞世泽（火火）的个人网站：游戏社区与内容工作、视觉实践、AI 工作流与个人写作。",
    images: [
      {
        url: "https://yushizehuohuo-gif.github.io/huohuoweb/og.png",
        width: 1730,
        height: 909,
        alt: "俞世泽 / YUSHIZE / HuoHuoOvO",
      },
    ],
  },
};

export default async function Home() {
  const notes = await getAllNotes();

  return (
    <>
      <MotionObserver />
      <GrainOverlay />
      <SiteNav />
      <main
        id="main-content"
        tabIndex={-1}
        className="relative z-10 overflow-x-clip bg-paper"
      >
        <CoverHero copy={coverCopy} links={heroLinks} />
        <PersonalIndex entries={nowEntries} />
        <WorkTrace items={workTraces} />
        <VisualField />
        <NotesFragments notes={notes} />
        <ArchiveFooter />
      </main>
      <SiteFooter />
    </>
  );
}
