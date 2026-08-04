import type { ComponentType } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import GrainOverlay from "@/components/grain-overlay";
import SiteFooter from "@/components/site-footer";
import SiteNav from "@/components/site-nav";
import StructuredData from "@/components/structured-data";
import { getAllNotes, getNoteBySlug, getNoteSlugs } from "@/lib/notes";
import {
  SITE_AUTHOR,
  SITE_NAME,
  SITE_URL,
  SOCIAL_IMAGE,
} from "@/lib/site";
import AfterSinglesDay from "../../../../content/notes/after-singles-day.mdx";
import ConsciousnessDiffusion from "../../../../content/notes/consciousness-diffusion.mdx";
import DisgustAndBurning from "../../../../content/notes/disgust-and-burning.mdx";
import Falling from "../../../../content/notes/falling.mdx";
import Friendship from "../../../../content/notes/friendship.mdx";
import GoodNight from "../../../../content/notes/good-night.mdx";
import Gathering from "../../../../content/notes/gathering.mdx";
import LoveAndAffection from "../../../../content/notes/love-and-affection.mdx";
import PullYourselfTogether from "../../../../content/notes/pull-yourself-together.mdx";

const noteModules: Record<string, ComponentType> = {
  "after-singles-day": AfterSinglesDay,
  "consciousness-diffusion": ConsciousnessDiffusion,
  "disgust-and-burning": DisgustAndBurning,
  falling: Falling,
  friendship: Friendship,
  "good-night": GoodNight,
  gathering: Gathering,
  "love-and-affection": LoveAndAffection,
  "pull-yourself-together": PullYourselfTogether,
};

type NotePageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export async function generateStaticParams() {
  const slugs = await getNoteSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: NotePageProps): Promise<Metadata> {
  const { slug } = await params;
  const note = await getNoteBySlug(slug);
  if (!note) return { title: "Not Found" };

  const url = `${SITE_URL}/notes/${note.slug}/`;

  return {
    title: note.title,
    description: note.description,
    alternates: { canonical: url },
    openGraph: {
      title: `${note.title} | 俞世泽`,
      description: note.description,
      type: "article",
      url,
      images: [SOCIAL_IMAGE],
    },
  };
}

export default async function NotePage({ params }: NotePageProps) {
  const { slug } = await params;
  const note = await getNoteBySlug(slug);
  if (!note) notFound();

  const notes = await getAllNotes();
  const currentIndex = notes.findIndex((item) => item.slug === slug);
  const previousNote = currentIndex > 0 ? notes[currentIndex - 1] : null;
  const nextNote =
    currentIndex < notes.length - 1 ? notes[currentIndex + 1] : null;
  const MdxContent = noteModules[slug];

  if (!MdxContent) {
    throw new Error(`MDX module not found for note slug: ${slug}`);
  }

  return (
    <>
      <GrainOverlay />
      <SiteNav />
      <main
        id="main-content"
        tabIndex={-1}
        className="page-shell note-page relative z-10 overflow-x-clip"
      >
        <article className="mx-auto max-w-[1240px]">
          <StructuredData
            data={{
              "@context": "https://schema.org",
              "@type": "Article",
              headline: note.title,
              description: note.description,
              url: `${SITE_URL}/notes/${note.slug}/`,
              inLanguage: "zh-CN",
              author: {
                "@type": "Person",
                name: SITE_AUTHOR,
                url: `${SITE_URL}/`,
              },
              isPartOf: {
                "@type": "CollectionPage",
                name: `${SITE_NAME} Notes`,
                url: `${SITE_URL}/notes/`,
              },
            }}
          />
          <header className="note-header">
            <div>
              <Link href="/notes/" className="back-link">
                ← 留下来的灰烬
              </Link>
              <p className="micro-meta mt-8 text-muted">
                {note.era} / 俞世泽
              </p>
            </div>
            <div>
              <p className="eyebrow eyebrow-accent">Personal note</p>
              <h1>{note.title}</h1>
              <p>{note.description}</p>
            </div>
          </header>

          <div className="note-body">
            <MdxContent />
          </div>

          <nav aria-label="相邻文章" className="content-pagination">
            {previousNote ? (
              <Link href={`/notes/${previousNote.slug}/`}>
                <span>上一篇</span>
                <strong>{previousNote.title}</strong>
              </Link>
            ) : (
              <span aria-hidden="true" />
            )}
            {nextNote ? (
              <Link href={`/notes/${nextNote.slug}/`}>
                <span>下一篇</span>
                <strong>{nextNote.title}</strong>
              </Link>
            ) : (
              <span aria-hidden="true" />
            )}
          </nav>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
