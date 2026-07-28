"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navigationItems = [
  { href: "/works/", label: "WORK" },
  { href: "/visual/", label: "VISUAL" },
  { href: "/notes/", label: "NOTES" },
  { href: "/about/", label: "ABOUT" },
] as const;

function normalizePath(path: string) {
  return path.replace(/\/+$/, "") || "/";
}

export default function SiteNav() {
  const pathname = usePathname();
  const currentPath = normalizePath(pathname);

  return (
    <header className="site-topbar fixed inset-x-0 top-0 z-20 px-5 py-5 sm:px-8 md:px-10 lg:px-16">
      <a className="skip-link" href="#main-content">
        跳到主要内容
      </a>
      <nav
        aria-label="主要导航"
        className="mx-auto flex max-w-[1480px] items-start justify-between gap-5"
      >
        <Link href="/" className="site-mark" aria-label="HuoHuoOvO 首页">
          <span>火火</span>
          <span>HUOHUO</span>
        </Link>

        <div className="site-nav-links">
          {navigationItems.map((item) => {
            const itemPath = normalizePath(item.href);
            const isActive =
              currentPath === itemPath ||
              currentPath.startsWith(`${itemPath}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={isActive ? "is-active" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
