import type { Metadata } from "next";
import Link from "next/link";
import GrainOverlay from "@/components/grain-overlay";
import SiteFooter from "@/components/site-footer";
import SiteNav from "@/components/site-nav";

export const metadata: Metadata = {
  title: "页面未找到",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <>
      <GrainOverlay />
      <SiteNav />
      <main
        id="main-content"
        tabIndex={-1}
        className="page-shell relative z-10 grid min-h-[calc(100svh-5rem)] place-items-center"
      >
        <section className="w-full max-w-[1240px] border-y border-rule py-12 md:py-16">
          <p className="eyebrow eyebrow-accent">404</p>
          <div className="mt-10 grid gap-10 md:grid-cols-[0.36fr_0.64fr] md:items-end">
            <h1 className="font-display text-[clamp(5rem,16vw,13rem)] font-medium leading-[0.72] tracking-[-0.06em] text-ink">
              404
            </h1>
            <div>
              <h2 className="font-cjk text-3xl font-medium text-ink md:text-5xl">
                这里没有内容。
              </h2>
              <p className="mt-5 font-cjk text-base text-muted">
                页面可能已经移动，也可能从未存在。
              </p>
              <Link href="/" className="section-link mt-10">
                返回首页 <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
