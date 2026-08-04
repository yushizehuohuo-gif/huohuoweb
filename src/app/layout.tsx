import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Noto_Sans_SC, Space_Grotesk } from "next/font/google";
import StructuredData from "@/components/structured-data";
import {
  SITE_AUTHOR,
  SITE_AUTHOR_EN,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
  SOCIAL_IMAGE,
} from "@/lib/site";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-space-grotesk-next",
});

const ibmPlexMono = IBM_Plex_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-ibm-plex-mono-next",
});

const notoSansSc = Noto_Sans_SC({
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-noto-sans-sc-next",
});

export const metadata: Metadata = {
  metadataBase: new URL(`${SITE_URL}/`),
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  applicationName: SITE_NAME,
  creator: `${SITE_AUTHOR} / ${SITE_AUTHOR_EN}`,
  authors: [
    {
      name: `${SITE_AUTHOR} / ${SITE_AUTHOR_EN}`,
      url: `${SITE_URL}/`,
    },
  ],
  category: "portfolio",
  keywords: [
    "HuoHuoOvO",
    "YUSHIZE",
    "俞世泽",
    "游戏社区",
    "内容运营",
    "玩家反馈",
    "game community",
    "AI workflow",
    "visual system",
    "field notes",
  ],
  description: SITE_DESCRIPTION,
  openGraph: {
    type: "website",
    locale: "zh_CN",
    url: `${SITE_URL}/`,
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [SOCIAL_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [{ url: SOCIAL_IMAGE.url, alt: SOCIAL_IMAGE.alt }],
  },
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#f1f0eb",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="zh-CN"
      className={`${spaceGrotesk.variable} ${ibmPlexMono.variable} ${notoSansSc.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <StructuredData
          data={[
            {
              "@context": "https://schema.org",
              "@type": "Person",
              "@id": `${SITE_URL}/#person`,
              name: SITE_AUTHOR,
              alternateName: [SITE_AUTHOR_EN, "火火", SITE_NAME],
              url: `${SITE_URL}/`,
              knowsAbout: [
                "游戏社区",
                "内容运营",
                "玩家反馈",
                "视觉实践",
                "AI 工作流",
              ],
            },
            {
              "@context": "https://schema.org",
              "@type": "WebSite",
              "@id": `${SITE_URL}/#website`,
              url: `${SITE_URL}/`,
              name: SITE_NAME,
              alternateName: SITE_TITLE,
              description: SITE_DESCRIPTION,
              inLanguage: ["zh-CN", "en"],
              author: { "@id": `${SITE_URL}/#person` },
            },
          ]}
        />
        <script
          id="html-js-class"
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
      </head>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}

