export type CoverCopy = {
  name: string;
  chineseName: string;
  handle: string;
  anchor: string;
  fields: string[];
};

export type HeroLink = {
  label: string;
  title: string;
  href: string;
};

export type NowEntry = {
  label: string;
  title: string;
  status: string;
  description: string;
  href: string;
};

export type WorkTrace = {
  number: string;
  period: string;
  title: string;
  role: string;
  description: string;
  tags: string[];
  href: string;
  visual: "signals" | "community" | "characters";
};

export type ToolFootnote = {
  tool: string;
  role: string;
};

export const coverCopy: CoverCopy = {
  name: "YUSHIZE",
  chineseName: "俞世泽",
  handle: "HuoHuoOvO / 火火",
  anchor: "一些低温燃烧的东西",
  fields: ["工作", "图像", "文字", "工具"],
};

export const heroLinks: HeroLink[] = [
  { label: "01", title: "WORK", href: "#work" },
  { label: "02", title: "VISUAL", href: "/visual/" },
  { label: "03", title: "NOTES", href: "/notes/" },
  { label: "04", title: "ABOUT", href: "/about/" },
];

export const nowEntries: NowEntry[] = [
  {
    label: "01",
    title: "Boommunity",
    status: "In progress",
    description: "整理玩家反馈，把分散讨论变成议题、证据与后续动作。",
    href: "/works/boommunity/",
  },
  {
    label: "02",
    title: "DOTA2 / TI",
    status: "Ongoing",
    description: "社区内容、活动传播、创作者合作与玩家反馈。",
    href: "/works/dota2-community/",
  },
  {
    label: "03",
    title: "HuoHuoOvO",
    status: "Building",
    description: "持续整理工作、图像与从大学留到现在的文字。",
    href: "/about/",
  },
  {
    label: "04",
    title: "AI workflow",
    status: "Testing",
    description: "让研究、修改与复盘共享同一份上下文。",
    href: "/about/#tools",
  },
];

export const workTraces: WorkTrace[] = [
  {
    number: "01",
    period: "2026—",
    title: "Boommunity",
    role: "Community product / Method",
    description: "面向游戏社区反馈的整理方法与工具实践。",
    tags: ["Feedback", "Evidence", "Action"],
    href: "/works/boommunity/",
    visual: "signals",
  },
  {
    number: "02",
    period: "2025—2026",
    title: "DOTA2 社区与内容工作",
    role: "Community / Content",
    description: "官方内容、活动传播、创作者合作与社区反馈。",
    tags: ["Publishing", "Events", "Community"],
    href: "/works/dota2-community/",
    visual: "community",
  },
  {
    number: "03",
    period: "2025—",
    title: "DOTA2 角色与视觉项目",
    role: "Character / Visual",
    description: "角色、饰品、活动视觉与创作过程的阶段整理。",
    tags: ["Characters", "Items", "Posters"],
    href: "/works/dota2-visual/",
    visual: "characters",
  },
];

export const toolFootnotes: ToolFootnote[] = [
  { tool: "Obsidian", role: "知识与上下文" },
  { tool: "ChatGPT", role: "思考与写作" },
  { tool: "Codex", role: "代码与交付" },
  { tool: "Hermes", role: "任务编排" },
  { tool: "ComfyUI", role: "图像实验" },
  { tool: "Figma", role: "界面与版式" },
];
