# 网站素材库

这里存放网站改版用的原始素材。`materials/` 中的图片、视频、文档默认被 Git 忽略，不会被推到 GitHub，也不会自动出现在网站上。

确认可以公开并完成压缩、裁切、模糊处理后，成品才会进入 `public/media/`。

## 最简单的使用方法

1. 不确定放哪里：先丢进 `00-inbox/`。
2. 能确定所属项目：直接放进对应项目文件夹。
3. 涉及内部数据、聊天、未授权图片或隐私：只能放进 `90-private-never-publish/`。
4. 不要把原始素材直接放进 `public/media/`，那里属于公开发布区。

## 文件夹对应关系

| 文件夹 | 放什么 |
| --- | --- |
| `00-inbox/` | 暂时无法分类的素材 |
| `10-identity/` | 姓名、头像、签名、Logo、个人识别元素 |
| `20-now/` | 最近正在做的事情和当前状态 |
| `30-selected-work/boommunity/` | Boommunity 的真实界面、流程、背景和成果 |
| `30-selected-work/dota2-community/` | DOTA2 社区、内容、赛事和活动工作 |
| `30-selected-work/dota2-visual/` | DOTA2 角色、饰品、海报和视觉项目 |
| `40-visual-archive/` | 不必包装成完整项目的视觉作品与过程稿 |
| `50-about/` | 个人照片、工作环境、简介和公开联系方式 |
| `90-private-never-publish/` | 内部资料、隐私、未获授权和仅供理解背景的内容 |

## 命名规则

原始素材在 `materials/` 中可以暂时保留原文件名。准备公开时统一使用：

```text
项目-内容-序号.扩展名
```

示例：

```text
boommunity-dashboard-01.png
dota2-ti-event-stage-01.jpg
dota2-crystal-maiden-character-01.png
huohuo-editorial-illustration-03.jpg
yushize-portrait-01.jpg
```

公开文件名使用小写英文、数字和连字符，不使用空格、中文括号或“最终版2”一类名字。

## 推荐格式

- 现场照片、作品图：保留最高质量的 JPG、PNG 或原始文件。
- UI 截图：PNG，尽量保留完整窗口和原始分辨率。
- 透明角色图：PNG、WebP 或原始 PSD。
- 矢量图：SVG、AI、PDF。
- 视频：MP4，最好同时保留原始版本。
- 数据证明：截图或文档均可，但先遮挡账号、群名、手机号和内部数据。

## 每份素材最好补充的信息

把说明写进项目里的 `project-info.md`：

- 发生时间
- 你负责什么
- 素材展示的是什么
- 是否允许公开
- 是否需要打码、裁切或署名
- 有没有可公开的结果或数据

## 发布区

处理后的公开文件会进入：

```text
public/media/
├── identity/
├── work/
│   ├── boommunity/
│   ├── dota2-community/
│   └── dota2-visual/
├── visual/
└── about/
```

`public/media/` 会进入 Git 和线上网站，因此那里不能出现原始内部资料。
