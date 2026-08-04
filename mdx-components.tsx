import type { MDXComponents } from "mdx/types";
import type { ComponentPropsWithoutRef } from "react";
import { assetPath } from "@/lib/site";

const components = {
  h1: ({ children }: ComponentPropsWithoutRef<"h1">) => (
    <h1 className="mdx-h1">{children}</h1>
  ),
  h2: ({ children }: ComponentPropsWithoutRef<"h2">) => (
    <h2 className="mdx-h2">{children}</h2>
  ),
  h3: ({ children }: ComponentPropsWithoutRef<"h3">) => (
    <h3 className="mdx-h3">{children}</h3>
  ),
  p: ({ children }: ComponentPropsWithoutRef<"p">) => (
    <p className="mdx-p">{children}</p>
  ),
  a: ({ href, children }: ComponentPropsWithoutRef<"a">) => (
    <a href={href} className="mdx-link">
      {children}
    </a>
  ),
  img: ({ src, alt }: ComponentPropsWithoutRef<"img">) => {
    const resolvedSrc =
      typeof src === "string" && src.startsWith("/") ? assetPath(src) : src;

    return (
      // MDX images may not have dimensions, so native lazy loading is the safe
      // option for this static-exported archive.
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={resolvedSrc}
        alt={alt || ""}
        loading="lazy"
        className="mdx-image"
      />
    );
  },
  pre: ({ children }: ComponentPropsWithoutRef<"pre">) => (
    <pre className="mdx-pre">{children}</pre>
  ),
  code: ({ children }: ComponentPropsWithoutRef<"code">) => (
    <code className="mdx-code">{children}</code>
  ),
  blockquote: ({ children }: ComponentPropsWithoutRef<"blockquote">) => (
    <blockquote className="mdx-quote">{children}</blockquote>
  ),
  ul: ({ children }: ComponentPropsWithoutRef<"ul">) => (
    <ul className="mdx-list">{children}</ul>
  ),
  ol: ({ children }: ComponentPropsWithoutRef<"ol">) => (
    <ol className="mdx-list mdx-list--ordered">{children}</ol>
  ),
} satisfies MDXComponents;

export function useMDXComponents(): MDXComponents {
  return components;
}
