import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="site-footer relative z-10 bg-paper px-5 py-7 sm:px-8 md:px-10 lg:px-16">
      <div className="mx-auto grid max-w-[1240px] gap-5 border-t border-rule pt-6 sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <p className="font-cjk text-sm text-ink">俞世泽 / HuoHuoOvO</p>
          <p className="micro-meta mt-2 text-muted">
            一些低温燃烧的东西
          </p>
        </div>
        <nav aria-label="页脚导航" className="footer-nav">
          <Link href="/works/">工作</Link>
          <Link href="/visual/">图像</Link>
          <Link href="/notes/">文字</Link>
          <Link href="/about/">关于</Link>
          <Link href="/#cover">↑ Top</Link>
        </nav>
      </div>
    </footer>
  );
}
