export const SITE_URL = "https://yushizehuohuo-gif.github.io/huohuoweb";
export const SITE_NAME = "HuoHuoOvO";
export const SITE_AUTHOR = "YUSHIZE";
export const SITE_TITLE = "YUSHIZE / 火火 — 游戏社区、内容与视觉实践";
export const SITE_DESCRIPTION =
  "YUSHIZE（火火）的个人网站：游戏社区与内容工作、AI 工作流、视觉实验与个人写作。";
export const SOCIAL_IMAGE = {
  url: `${SITE_URL}/opengraph-image.png`,
  width: 1200,
  height: 630,
  alt: "YUSHIZE / HuoHuoOvO personal field notes",
} as const;

export function siteUrl(path = "/") {
  return new URL(path.replace(/^\//, ""), `${SITE_URL}/`).toString();
}
