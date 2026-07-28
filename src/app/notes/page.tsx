import type { Metadata } from "next";
import Link from "next/link";
import GrainOverlay from "@/components/grain-overlay";
import SiteFooter from "@/components/site-footer";
import SiteNav from "@/components/site-nav";
import { getAllNotes } from "@/lib/notes";

export const metadata: Metadata = {
  title: "留下来的灰烬",
  description: "俞世泽从大学时期到现在留下的九篇文章。",
  alternates: {
    canonical: "https://yushizehuohuo-gif.github.io/huohuoweb/notes/",
  },
  openGraph: {
    title: "留下来的灰烬 | 俞世泽",
    description: "关于相聚、晚安、友谊、爱情、意识与燃烧。",
    type: "website",
    url: "https://yushizehuohuo-gif.github.io/huohuoweb/notes/",
    images: ["https://yushizehuohuo-gif.github.io/huohuoweb/og.png"],
  },
};

export default async function NotesPage() {
  const notes = await getAllNotes();

  return (
    <>
      <GrainOverlay />
      <SiteNav />
      <main
        id="main-content"
        tabIndex={-1}
        className="page-shell notes-page relative z-10 overflow-x-clip"
      >
        <div className="mx-auto max-w-[1240px]">
          <header className="page-header">
            <div className="flex items-center justify-between gap-4">
              <p className="eyebrow eyebrow-accent">Notes / Personal writing</p>
              <p className="micro-meta text-muted">
                {String(notes.length).padStart(2, "0")} essays
              </p>
            </div>
            <div className="page-header__title">
              <h1 className="font-serif-cjk">留下来的灰烬</h1>
              <p>从大学时期到现在。</p>
            </div>
          </header>

          <div className="notes-index border-y border-rule">
            {notes.map((note, index) => (
              <Link
                key={note.slug}
                href={`/notes/${note.slug}/`}
                className="notes-index-row"
              >
                <span className="micro-meta text-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h2>{note.title}</h2>
                  <p>{note.description}</p>
                </div>
                <span className="micro-meta text-muted">{note.era}</span>
                <span aria-hidden="true">↗</span>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
