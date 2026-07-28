# HuoHuoOvO

俞世泽（YUSHIZE / HuoHuoOvO / 火火）的个人网站，收录游戏社区与内容工作、视觉实践、AI 工作流和个人写作。

线上地址：https://yushizehuohuo-gif.github.io/huohuoweb/

网站改版素材请放入 [`materials/`](./materials/README.md)。原始素材默认不会进入 Git；确认可公开并完成处理后，再进入 `public/media/`。

## 技术栈

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS 4
- MDX 内容
- `output: "export"` 静态导出到 GitHub Pages

## 目录结构

- `src/app/`：App Router 页面、布局、metadata route
- `src/components/`：站点组件和首页区块
- `src/lib/`：内容读取、排序和 frontmatter 校验
- `content/works/`：作品 MDX
- `content/notes/`：笔记 MDX
- `materials/`：原始素材整理区，默认不进入 Git
- `docs/`：设计、实现和任务文档
- `public/`：静态资源

当前公开页面包括首页、工作、视觉档案、Notes、About，以及 3 个工作子页面和 9 个文章子页面。

## 本地开发

```bash
npm ci
npm run dev
```

开发服务器默认运行在 http://localhost:3000/。

提交前检查：

```bash
npm run build
npx tsc --noEmit
npm run lint
```

## 部署

项目使用静态导出。推送到 `master` 后，GitHub Actions 构建 Next.js，生成 `out/`，再发布到 GitHub Pages。生产环境使用 `/huohuoweb` 作为 base path。
