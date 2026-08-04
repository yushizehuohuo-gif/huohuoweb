import type { ComponentType } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import GrainOverlay from "@/components/grain-overlay";
import SiteFooter from "@/components/site-footer";
import SiteNav from "@/components/site-nav";
import WorkCover from "@/components/work-cover";
import StructuredData from "@/components/structured-data";
import {
  assetPath,
  siteUrl,
  SITE_AUTHOR,
  SITE_NAME,
  SITE_URL,
  SOCIAL_IMAGE,
} from "@/lib/site";
import {
  formatWorkStatus,
  formatWorkType,
  getAllWorks,
  getWorkBySlug,
  getWorkSlugs,
} from "@/lib/works";
import Boommunity from "../../../../content/works/boommunity.mdx";
import Dota2Community from "../../../../content/works/dota2-community.mdx";
import Dota2Visual from "../../../../content/works/dota2-visual.mdx";

const mdxModules: Record<string, ComponentType> = {
  boommunity: Boommunity,
  "dota2-community": Dota2Community,
  "dota2-visual": Dota2Visual,
};

type WorkPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export async function generateStaticParams() {
  const slugs = await getWorkSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: WorkPageProps): Promise<Metadata> {
  const { slug } = await params;
  const work = await getWorkBySlug(slug);
  if (!work) return { title: "Not Found" };

  const url = `${SITE_URL}/works/${work.slug}/`;

  return {
    title: work.title,
    description: work.description,
    alternates: { canonical: url },
    openGraph: {
      title: `${work.title} | 俞世泽`,
      description: work.description,
      type: "article",
      url,
      ...(work.coverExists &&
        work.cover && {
          images: [{ url: siteUrl(work.cover), alt: work.title }],
        }),
      ...(!work.coverExists && {
        images: [SOCIAL_IMAGE],
      }),
    },
  };
}

export default async function WorkPage({ params }: WorkPageProps) {
  const { slug } = await params;
  const work = await getWorkBySlug(slug);
  if (!work) notFound();

  const works = await getAllWorks();
  const currentIndex = works.findIndex((item) => item.slug === slug);
  const previousWork = currentIndex > 0 ? works[currentIndex - 1] : null;
  const nextWork =
    currentIndex < works.length - 1 ? works[currentIndex + 1] : null;
  const MdxContent = mdxModules[slug];

  if (!MdxContent) {
    throw new Error(`MDX module not found for slug: ${slug}`);
  }

  return (
    <>
      <GrainOverlay />
      <SiteNav />
      <main
        id="main-content"
        tabIndex={-1}
        className="page-shell relative z-10 overflow-x-clip"
      >
        <article className="mx-auto max-w-[1240px]">
          <StructuredData
            data={{
              "@context": "https://schema.org",
              "@type": "CreativeWork",
              name: work.title,
              description: work.description,
              url: `${SITE_URL}/works/${work.slug}/`,
              temporalCoverage: work.period,
              genre: formatWorkType(work.type),
              keywords: work.tags,
              creator: {
                "@type": "Person",
                name: SITE_AUTHOR,
                url: `${SITE_URL}/`,
              },
              isPartOf: {
                "@type": "CollectionPage",
                name: `${SITE_NAME} Works`,
                url: `${SITE_URL}/works/`,
              },
            }}
          />
          <header className="case-header">
            <div>
              <Link href="/works/" className="back-link">
                ← 全部工作
              </Link>
              <p className="micro-meta mt-8 text-muted">
                {work.period} / {formatWorkStatus(work.status)}
              </p>
            </div>

            <div>
              <p className="eyebrow eyebrow-accent">
                {formatWorkType(work.type)}
              </p>
              <h1>{work.title}</h1>
              <p className="case-header__description">{work.description}</p>
            </div>
          </header>

          {work.coverExists && work.cover ? (
            <div className="case-cover">
              {/* eslint-disable-next-line @next/next/no-img-element -- Static export uses native images for optional project assets. */}
              <img src={assetPath(work.cover)} alt="" />
            </div>
          ) : (
            <div className="case-cover">
              <WorkCover work={work} />
            </div>
          )}

          <div className="case-facts">
            <div>
              <span>Period</span>
              <strong>{work.period}</strong>
            </div>
            <div>
              <span>Role</span>
              <strong>{work.role}</strong>
            </div>
            <div>
              <span>Status</span>
              <strong>{formatWorkStatus(work.status)}</strong>
            </div>
            <div>
              <span>Focus</span>
              <strong>{work.tags.join(" / ")}</strong>
            </div>
          </div>

          <div className="case-body">
            <MdxContent />
          </div>

          <nav aria-label="相邻项目" className="content-pagination">
            {previousWork ? (
              <Link href={`/works/${previousWork.slug}/`}>
                <span>上一个项目</span>
                <strong>{previousWork.title}</strong>
              </Link>
            ) : (
              <span aria-hidden="true" />
            )}
            {nextWork ? (
              <Link href={`/works/${nextWork.slug}/`}>
                <span>下一个项目</span>
                <strong>{nextWork.title}</strong>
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
