export const SITE_URL = "https://yushizehuohuo-gif.github.io/huohuoweb";
export const SITE_NAME = "HuoHuoOvO";
export const SITE_AUTHOR = "俞世泽";
export const SITE_AUTHOR_EN = "YUSHIZE";
export const SITE_TITLE = "俞世泽 / YUSHIZE — 游戏社区、内容与视觉实践";
export const SITE_DESCRIPTION =
  "俞世泽（火火）的个人网站：游戏社区与内容工作、视觉实践、AI 工作流与个人写作。";
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const SOCIAL_IMAGE = {
  url: `${SITE_URL}/og.png`,
  width: 1730,
  height: 909,
  alt: "俞世泽 / YUSHIZE / HuoHuoOvO",
} as const;

export function siteUrl(path = "/") {
  return new URL(path.replace(/^\//, ""), `${SITE_URL}/`).toString();
}

export function assetPath(path: string) {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${BASE_PATH}${normalizedPath}`;
}
