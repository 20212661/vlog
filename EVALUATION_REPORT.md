# Vlog项目评估与优化报告

> 评估日期：2026-04-14  
> 项目路径：`d:\CodingProject\VLOG`  
> 评估范围：全部源代码文件

---

## 1. 现状摘要

### 1.1 技术栈

| 层面 | 技术选型 | 说明 |
|------|----------|------|
| 框架 | **无框架** | 纯静态 HTML 多页面 |
| CSS | Tailwind CSS (CDN) | `cdn.tailwindcss.com` 开发版，**不适合生产** |
| 字体 | Google Fonts | Noto Serif SC + Work Sans + Material Symbols |
| JS | 原生 Vanilla JS | 单文件 `script.js` (174行) |
| 构建 | **无构建工具** | 无 package.json、无 bundler、无 transpiler |
| 后端 | **无后端** | 全静态，无 API、无数据库 |
| 视频/媒体 | **无** | 项目名为"VLOG"但实际无任何视频功能 |

### 1.2 核心功能列表

| 功能 | 状态 | 说明 |
|------|------|------|
| 博客首页（文章列表） | ✅ 存在 | 静态硬编码 3 篇文章 |
| 文章详情页 | ⚠️ 部分 | 只有 1 篇实际内容，`?id=2/3/4` 指向同一页面 |
| 分类页面 | ✅ 存在 | 分类/标签筛选（前端 DOM 过滤） |
| 关于页面 | ✅ 存在 | 静态个人介绍 |
| 搜索功能 | ⚠️ 假功能 | 仅过滤当前页面已有 DOM，非真正搜索 |
| 移动端菜单 | ✅ 存在 | 汉堡菜单展开/收起 |
| 评论系统 | ❌ 无 | stitch 设计稿中有但未实现 |
| 视频上传/播放 | ❌ 无 | **项目核心缺失** |
| 用户认证 | ❌ 无 | — |
| 后台管理 | ❌ 无 | — |
| 点赞/收藏 | ❌ 无 | — |

### 1.3 代码组织方式

```
VLOG/
├── blog/                    # 主站（4个HTML + 1个JS）
│   ├── index.html           # 首页 (303行)
│   ├── post.html            # 文章详情 (362行)
│   ├── categories.html      # 分类页 (309行)
│   ├── about.html           # 关于页 (318行)
│   └── script.js            # 全局交互 (174行)
└── stitch/                  # 设计迭代稿（8组 screen+code）
    ├── _1/ ~ _8/            # 各版本 UI 截图 + code.html
    ├── image.png/           # 参考资料
    └── scholar_s_ink/       # 设计系统文档
        └── DESIGN.md        # "Editorial Scholasticism" 设计规范
```

### 1.4 明显的"快速实现"痕迹

| 问题类型 | 具体表现 |
|----------|----------|
| **大量重复代码** | 4个HTML文件中 `tailwind.config` (约70行)、`<header>` 导航 (约35行)、`<footer>` (约15行)、`<style>` (约15行) 完全复制粘贴。总计约 **540行重复代码** |
| **硬编码数据** | 文章内容、分类统计（"24篇文章"、"18篇文章"均为虚假数字）、日期、作者全部硬编码 |
| **onclick 内联事件** | `<article onclick="window.location.href='post.html?id=1'">` — 不利于可访问性和维护 |
| **无真正路由** | `post.html?id=X` 的 id 参数完全被忽略，始终显示同一篇文章 |
| **CDN 开发模式** | `cdn.tailwindcss.com` 在浏览器端实时编译 CSS，生产环境性能极差 |
| **假搜索** | 搜索仅对当前页面已有 DOM 元素做 `textContent.includes()` 匹配 |
| **假分类统计** | "24篇文章"、"18篇文章"等数字是写死的，实际只有 3-4 篇 |
| **无 favicon** | 缺少网站图标 |
| **无 404 页面** | 错误链接无处理 |
| **scroll 监听未节流** | 返回顶部按钮的 scroll 事件未做 throttle/raf 优化 |
| **项目名不匹配** | 项目名为"VLOG"但实际是纯文本博客，无任何视频功能 |

---

## 2. 多维度评分表

| 维度 | 评分 | 扣分原因 |
|------|------|----------|
| **代码可维护性** | **2/10** | 零组件化、零模块化；修改导航需同步4个文件；无模板系统；无构建流程；tailwind.config 在每个文件中重复70行 |
| **性能** | **2/10** | CDN Tailwind 运行时编译（~300KB JS + 实时CSS生成）；Google Fonts 渲染阻塞；图片使用外部 picsum.photos 无优化；无任何缓存策略；无静态资源压缩 |
| **可访问性 (a11y)** | **3/10** | 使用 `<article onclick>` 而非 `<a>` 导致键盘不可操作；搜索按钮无 aria-label；移动菜单无 aria-expanded；颜色对比度部分不足（`opacity-60` 的文字）；图片 alt 文本存在但不够描述性 |
| **移动端适配** | **5/10** | 基本响应式布局存在（md: 断点）；移动菜单可展开；但部分元素间距在小屏幕上可能过密；输入框在小屏上体验一般 |
| **安全性** | **3/10** | 无 CSP 头；无 SRI（Subresource Integrity）校验外部CDN；允许任意CDN脚本执行；无输入验证/净化（搜索功能虽简单但无 XSS 防护意识）；无 HTTPS 强制 |
| **错误处理与用户体验** | **2/10** | 无加载状态指示；无错误提示机制；无全局错误边界；假功能（搜索、分类统计）会误导用户；链接 `?id=X` 不生效但无提示；"加载更多"按钮无实际功能 |
| **开发体验** | **2/10** | 无热更新；无类型检查；无 lint；无构建速度可言（无构建）；代码提示差（纯HTML无框架支持）；调试依赖浏览器 DevTools |

### 综合评分：**19/70 (约 27%)**

---

## 3. 优先级问题清单

### P0 — 功能不可用 / 核心缺陷

| # | 问题 | 影响 |
|---|------|------|
| P0-1 | **项目名"VLOG"但无任何视频功能** | 核心定位缺失，项目名与实际内容完全不符 |
| P0-2 | **`post.html?id=X` 路由不工作** | id 参数被完全忽略，所有文章链接指向同一内容 |
| P0-3 | **"加载更多"按钮无功能** | 用户点击后无任何响应 |
| P0-4 | **搜索功能为假功能** | 仅过滤当前 DOM，无法搜索全站内容 |
| P0-5 | **CDN Tailwind 生产不可用** | 运行时编译导致首屏白屏时间长、JS 体积大、无法缓存 |

### P1 — 体验严重受损 / 架构问题

| # | 问题 | 影响 |
|---|------|------|
| P1-1 | **540+ 行重复代码**（header/footer/config） | 修改任何公共组件需同步4+文件 |
| P1-2 | **无构建系统** | 无法做代码压缩、Tree-shaking、资源优化 |
| P1-3 | **所有数据硬编码** | 增删文章需直接编辑 HTML |
| P1-4 | **onclick 内联事件代替语义化链接** | 键盘用户无法操作文章卡片；SEO 爬虫可能不追踪 |
| P1-5 | **无 SEO 基础设施** | 缺少 meta description、og:tags、sitemap.xml、robots.txt |
| P1-6 | **无暗色模式实现** | config 中定义了 darkMode 但未实现切换 |
| P1-7 | **分类统计数据虚假** | "24篇文章"实际只有3-4篇，误导用户 |
| P1-8 | **无 404 错误页面** | 访问不存在的路径无友好提示 |

### P2 — 优化与未来扩展

| # | 问题 |
|---|------|
| P2-1 | 无页面转场动画 |
| P2-2 | 无图片懒加载 |
| P2-3 | 无 PWA 支持 |
| P2-4 | 无 RSS feed 实际生成 |
| P2-5 | 无代码分割/预加载策略 |
| P2-6 | stitch 目录中的设计迭代稿未清理 |
| P2-7 | 无自动化测试 |
| P2-8 | 无 CI/CD 配置 |
| P2-9 | 评论系统（设计稿中有但未实现） |
| P2-10 | 无 i18n 国际化支持 |

---

## 4. 三阶段优化方案（带代码示例路径）

### 阶段一（紧急修复 — 解决 P0 问题）

#### P0-1: 重新定义项目定位

**问题**：项目名为 "VLOG" 但实际是纯文本博客。

**方案**：二选一——
- **方案 A**：更名为 "Blog"，承认这是博客项目，围绕博客功能迭代
- **方案 B**：如果确实要做 Vlog，引入视频播放器、视频上传、封面提取等功能

> **建议先走方案 A**，当前代码库离 Vlog 差距过大。

#### P0-2: 修复文章路由

**问题**：`post.html?id=X` 不生效。

**解决方案**：在 `post.html` 中添加基于 URL 参数的内容渲染逻辑。

**修改文件**：`blog/post.html` + `blog/script.js`

```javascript
// script.js 中添加
function initPostPage() {
  const params = new URLSearchParams(window.location.search);
  const postId = params.get('id') || '1';
  
  // 文章数据（后续可替换为 API 或 Markdown 文件）
  const posts = {
    '1': {
      title: '极简主义架构：构建可维护的前端系统',
      category: '技术思考',
      date: '2024年10月24日',
      readTime: '15 分钟阅读',
      content: '...' // 文章内容
    },
    // ...更多文章
  };
  
  const post = posts[postId];
  if (!post) {
    // 显示 404 提示
    document.querySelector('main').innerHTML = '<div class="text-center py-32"><h1 class="font-headline text-4xl">文章未找到</h1><a href="index.html" class="mt-8 inline-block text-primary">返回首页</a></div>';
    return;
  }
  
  // 渲染文章内容
  document.title = `${post.title} - The Silent Curator`;
  // ... 更新 DOM
}
```

#### P0-3: 修复"加载更多"按钮

**修改文件**：`blog/index.html`

将：
```html
<button class="px-8 py-4 bg-primary ...">加载更多文章</button>
```

改为：
```html
<button id="loadMoreBtn" class="px-8 py-4 bg-primary text-on-primary font-label text-sm tracking-widest hover:opacity-90 transition-opacity" onclick="loadMoreArticles()">
    加载更多文章
</button>
```

```javascript
// script.js
function loadMoreArticles() {
  const btn = document.getElementById('loadMoreBtn');
  btn.textContent = '加载中...';
  btn.disabled = true;
  // 模拟加载（后续替换为真实 API 调用）
  setTimeout(() => {
    btn.textContent = '没有更多文章了';
    btn.disabled = true;
    btn.classList.add('opacity-50');
  }, 1000);
}
```

#### P0-4: 搜索功能增加提示

临时方案：在搜索框下添加提示文字说明搜索范围。

```html
<div id="searchBar" class="max-w-5xl mx-auto mt-8 hidden">
  <div class="relative">
    <!-- 搜索输入框 -->
    <p class="text-xs text-on-surface-variant mt-2 opacity-50">搜索当前页面文章标题和摘要</p>
  </div>
</div>
```

#### P0-5: 迁移到构建版 Tailwind

**解决方案**：引入最小构建系统。

```bash
# 初始化项目
npm init -y

# 安装依赖
npm install -D tailwindcss @tailwindcss/cli

# 创建 Tailwind 输入文件
# blog/css/input.css
```

```css
/* blog/css/input.css */
@import "tailwindcss";
```

```bash
# 构建命令
npx @tailwindcss/cli -i ./blog/css/input.css -o ./blog/css/output.css --minify
```

将 HTML 中的：
```html
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<script>tailwind.config = { ... }</script>
```

替换为：
```html
<link rel="stylesheet" href="css/output.css">
```

---

### 阶段二（体验与架构提升 — 解决 P1）

#### P1-1: 消除重复代码 — 引入模板系统

**推荐方案**：迁移到 **Astro** 静态站点生成器（最适合内容型网站）

```bash
npm create astro@latest
```

Astro 的优势：
- 原生支持组件（`.astro` 文件）
- 零 JS 默认输出（极致性能）
- 内置 Markdown/MDX 支持
- 可与 Tailwind 无缝集成

**目标结构**：
```
src/
├── components/
│   ├── Header.astro        # 统一头部
│   ├── Footer.astro        # 统一底部
│   ├── ArticleCard.astro   # 文章卡片
│   └── SearchBar.astro     # 搜索组件
├── layouts/
│   └── BaseLayout.astro    # 基础布局（含 head/meta）
├── pages/
│   ├── index.astro         # 首页
│   ├── about.astro         # 关于
│   ├── categories.astro    # 分类
│   └── posts/[id].astro    # 动态文章页 ← 自动解决路由问题
├── content/
│   └── posts/              # Markdown 文章
│       ├── minimalism-architecture.md
│       ├── design-systems-future.md
│       └── attention-management.md
└── styles/
    └── global.css          # 全局样式 + Tailwind
```

**BaseLayout.astro 示例**：
```astro
---
export interface Props {
  title: string;
  description?: string;
}
const { title, description = 'The Silent Curator - 个人博客' } = Astro.props;
---
<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{title}</title>
    <meta name="description" content={description} />
    <link rel="stylesheet" href="/css/output.css" />
</head>
<body class="font-body selection:bg-primary-container selection:text-on-primary-container">
    <Header />
    <slot />
    <Footer />
</body>
</html>
```

#### P1-2: 文章内容 Markdown 化

将硬编码文章迁移到 Markdown：

```markdown
---
title: 极简主义架构：构建可维护的前端系统
date: 2024-10-24
category: 技术思考
tags: [架构, 前端, 极简主义]
readTime: 15
image: /images/architecture2024.jpg
---

在复杂的前端生态中，如何保持代码的简洁性和可维护性？
...
```

#### P1-3: 语义化链接替代 onclick

**Before**:
```html
<article class="group cursor-pointer" onclick="window.location.href='post.html?id=1'">
```

**After**:
```html
<a href="posts/minimalism-architecture" class="group block">
  <article>
    <!-- 内容 -->
  </article>
</a>
```

#### P1-4: SEO 基础设施

```astro
<!-- BaseLayout.astro 中添加 -->
<meta name="description" content={description} />
<meta property="og:title" content={title} />
<meta property="og:description" content={description} />
<meta property="og:type" content="website" />
<meta property="og:image" content={ogImage} />
<meta name="twitter:card" content="summary_large_image" />
<link rel="canonical" href={Astro.url.href} />
```

#### P1-5: 暗色模式

```javascript
// 在 BaseLayout 中添加主题切换
function initTheme() {
  const saved = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  if (saved === 'dark' || (!saved && prefersDark)) {
    document.documentElement.classList.add('dark');
  }
}
```

---

### 阶段三（进阶迭代 — P2 与未来扩展）

#### P2-1: 图片优化

```astro
<!-- 使用 Astro Image 组件自动优化 -->
<Image src={post.image} alt={post.title} width={800} height={600} format="webp" />
```

#### P2-2: RSS Feed

Astro 内置支持：
```bash
npm install @astrojs/rss
```

#### P2-3: PWA 支持

```bash
npm install @vite-pwa/astro
```

#### P2-4: 全站搜索

推荐方案：
- **Pagefind**：静态站点专用搜索，零 JS 运行时
- 构建后自动索引所有页面

```bash
npm install pagefind
# 构建后运行
npx pagefind --site dist
```

#### P2-5: 评论系统

轻量方案选择：
- **Giscus**（基于 GitHub Discussions，免费）
- **Utterances**（基于 GitHub Issues）

#### P2-6: 视频功能（如果定位为 Vlog）— 完整实现路线

如果确认项目定位为 Vlog，以下是从零到一添加视频功能的完整路线：

**a) 视频播放器统一封装（支持封面、预加载、错误重试）**

```
src/components/VideoPlayer.astro  或  src/components/VideoPlayer.tsx
```

```typescript
// 推荐使用 Plyr —— 轻量、可定制、支持多种格式
// npm install plyr

interface VideoPlayerProps {
  src: string;           // 视频源地址
  poster?: string;       // 封面图
  preload?: 'none' | 'metadata' | 'auto';
  autoplay?: boolean;
  retryCount?: number;   // 失败重试次数
}

class VideoPlayer {
  private retryCount: number;
  private maxRetries: number;
  
  constructor(container: HTMLElement, props: VideoPlayerProps) {
    this.retryCount = 0;
    this.maxRetries = props.retryCount || 3;
    this.init(container, props);
  }

  private init(container: HTMLElement, props: VideoPlayerProps) {
    const video = document.createElement('video');
    video.poster = props.poster || '';
    video.preload = props.preload || 'metadata';
    
    const source = document.createElement('source');
    source.src = props.src;
    source.addEventListener('error', () => this.handleRetry(video, props));
    video.appendChild(source);
    
    container.appendChild(video);
    // 初始化 Plyr UI
  }

  private handleRetry(video: HTMLVideoElement, props: VideoPlayerProps) {
    if (this.retryCount < this.maxRetries) {
      this.retryCount++;
      console.warn(`视频加载失败，第 ${this.retryCount} 次重试...`);
      setTimeout(() => { video.load(); }, 2000 * this.retryCount);
    } else {
      this.showError(video.parentElement!, '视频加载失败，请稍后重试');
    }
  }

  private showError(container: HTMLElement, msg: string) {
    container.innerHTML = `
      <div class="flex flex-col items-center justify-center py-20 text-on-surface-variant">
        <span class="material-symbols-outlined text-4xl mb-4">error</span>
        <p class="font-body">${msg}</p>
        <button class="mt-4 px-6 py-2 bg-primary text-on-primary text-sm" 
                onclick="location.reload()">刷新重试</button>
      </div>`;
  }
}
```

**b) 视频列表虚拟滚动**

当视频列表增长到数十/数百条时，DOM 节点过多会严重影响性能。

```typescript
// npm install @tanstack/react-virtual（如用 React）
// 或使用原生 IntersectionObserver 实现简易虚拟滚动

// Astro 静态方案：分页 + 无限滚动
// pages/videos/[page].astro — 静态分页生成

// 动态方案：IntersectionObserver 无限加载
function initInfiniteScroll() {
  const sentinel = document.getElementById('scroll-sentinel');
  if (!sentinel) return;
  
  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      loadMoreVideos();
    }
  }, { rootMargin: '200px' });
  
  observer.observe(sentinel);
}

async function loadMoreVideos() {
  const page = currentPage++;
  const res = await fetch(`/api/videos?page=${page}`);
  const videos = await res.json();
  renderVideoCards(videos);
}
```

**c) 路由懒加载 + 组件异步加载**

```javascript
// Astro 默认零 JS 输出，天然"懒加载"
// 如需交互式岛屿（Islands），使用 client:* 指令

// React 组件示例
---
import VideoPlayer from '../components/VideoPlayer';
---
<!-- 仅在可见时加载 JS -->
<VideoPlayer client:visible src={video.url} poster={video.poster} />

<!-- 非关键组件延迟加载 -->
<Comments client:idle />
<RelatedVideos client:visible />
```

**d) 状态管理重构（避免 props drilling）**

```
src/stores/
├── videoStore.ts      # 视频列表、当前播放、收藏状态
├── userStore.ts       # 用户信息、认证状态
└── uiStore.ts         # 侧边栏、主题、搜索状态
```

```typescript
// 使用轻量状态管理（如 Zustand for React Islands）
// npm install zustand

import { create } from 'zustand';

interface VideoState {
  currentVideo: Video | null;
  playlist: Video[];
  isPlaying: boolean;
  play: (video: Video) => void;
  pause: () => void;
  addToPlaylist: (video: Video) => void;
}

export const useVideoStore = create<VideoState>((set) => ({
  currentVideo: null,
  playlist: [],
  isPlaying: false,
  play: (video) => set({ currentVideo: video, isPlaying: true }),
  pause: () => set({ isPlaying: false }),
  addToPlaylist: (video) => set((state) => ({ 
    playlist: [...state.playlist, video] 
  })),
}));
```

**e) 视频上传断点续传**

```
src/pages/api/upload.ts   — 服务端上传接口
src/utils/uploader.ts     — 前端分片上传逻辑
```

```typescript
// utils/uploader.ts
interface UploadOptions {
  file: File;
  chunkSize?: number;     // 分片大小，默认 5MB
  onProgress?: (percent: number) => void;
  onComplete?: (url: string) => void;
  onError?: (error: Error) => void;
}

class ChunkedUploader {
  private chunkSize: number;
  private uploadedChunks: Set<number>;
  
  constructor() {
    this.chunkSize = 5 * 1024 * 1024; // 5MB
    this.uploadedChunks = new Set();
  }

  async upload(options: UploadOptions) {
    const { file } = options;
    const totalChunks = Math.ceil(file.size / this.chunkSize);
    
    // 1. 检查服务端已上传的分片（断点续传关键）
    const uploaded = await this.getUploadedChunks(file);
    this.uploadedChunks = new Set(uploaded);

    // 2. 逐片上传
    for (let i = 0; i < totalChunks; i++) {
      if (this.uploadedChunks.has(i)) continue; // 跳过已上传分片
      
      const start = i * this.chunkSize;
      const end = Math.min(start + this.chunkSize, file.size);
      const chunk = file.slice(start, end);
      
      await this.uploadChunk(chunk, i, file.name, totalChunks);
      this.uploadedChunks.add(i);
      
      options.onProgress?.(
        Math.round((this.uploadedChunks.size / totalChunks) * 100)
      );
    }

    // 3. 通知服务端合并分片
    const url = await this.completeUpload(file.name, totalChunks);
    options.onComplete?.(url);
  }

  private async uploadChunk(chunk: Blob, index: number, 
                            filename: string, total: number) {
    const formData = new FormData();
    formData.append('chunk', chunk);
    formData.append('index', String(index));
    formData.append('filename', filename);
    formData.append('total', String(total));

    const res = await fetch('/api/upload/chunk', { 
      method: 'POST', body: formData 
    });
    if (!res.ok) throw new Error(`分片 ${index} 上传失败`);
  }

  private getUploadedChunks(file: File): Promise<number[]> {
    return fetch(`/api/upload/progress?filename=${file.name}&size=${file.size}`)
      .then(r => r.json())
      .then(data => data.uploadedChunks || []);
  }

  private completeUpload(filename: string, total: number): Promise<string> {
    return fetch('/api/upload/complete', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ filename, totalChunks: total })
    }).then(r => r.json()).then(data => data.url);
  }
}
```

**f) 评论系统实时性（WebSocket）**

```typescript
// 轻量方案：Server-Sent Events (SSE) — 比 WebSocket 更简单
// src/pages/api/comments/stream.ts

export async function GET({ request }) {
  const stream = new ReadableStream({
    start(controller) {
      const encoder = new TextEncoder();
      
      // 每 30 秒发送心跳
      const heartbeat = setInterval(() => {
        controller.enqueue(encoder.encode(': heartbeat\n\n'));
      }, 30000);
      
      // 监听新评论事件
      const onComment = (comment) => {
        controller.enqueue(
          encoder.encode(`data: ${JSON.stringify(comment)}\n\n`)
        );
      };
      
      // 清理
      request.signal.addEventListener('abort', () => {
        clearInterval(heartbeat);
      });
    }
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
    }
  });
}
```

```javascript
// 前端监听
function listenForComments(postId, onNewComment) {
  const source = new EventSource(`/api/comments/stream?post=${postId}`);
  source.onmessage = (event) => {
    const comment = JSON.parse(event.data);
    onNewComment(comment);
  };
  source.onerror = () => {
    // 自动重连由浏览器处理
    console.warn('评论连接中断，正在重连...');
  };
  return source;
}
```

**g) 自动生成视频封面/摘要**

```typescript
// utils/video-thumbnails.ts
// 使用 ffmpeg.wasm 在浏览器端提取视频帧作为封面

// npm install @ffmpeg/ffmpeg @ffmpeg/util

import { FFmpeg } from '@ffmpeg/ffmpeg';

async function generateThumbnail(videoFile: File): Promise<string> {
  const ffmpeg = new FFmpeg();
  await ffmpeg.load();
  
  const fileData = await videoFile.arrayBuffer();
  await ffmpeg.writeFile('input.mp4', new Uint8Array(fileData));
  
  // 在第 2 秒提取一帧作为封面
  await ffmpeg.exec([
    '-i', 'input.mp4',
    '-ss', '2',
    '-frames:v', '1',
    '-q:v', '2',
    'thumbnail.jpg'
  ]);
  
  const data = await ffmpeg.readFile('thumbnail.jpg');
  const blob = new Blob([data], { type: 'image/jpeg' });
  return URL.createObjectURL(blob);
}

// AI 摘要生成（调用 LLM API）
async function generateSummary(videoUrl: string): Promise<string> {
  // 1. 提取音频轨道
  // 2. 使用 Whisper API 转录
  // 3. 使用 GPT API 生成摘要
  const transcript = await transcribeAudio(videoUrl);
  const summary = await fetch('/api/summarize', {
    method: 'POST',
    body: JSON.stringify({ transcript })
  }).then(r => r.json());
  return summary.text;
}
```

---

## 5. 自我迭代检查清单

### 编码前：技术选型 Checklist

- [ ] 项目定位是否明确？（Blog / Vlog / 混合型）
- [ ] 框架选型是否匹配需求复杂度？（静态站→Astro / 动态站→Next.js）
- [ ] CSS 方案是否确定？（Tailwind 编译版 / CSS Modules / Scoped CSS）
- [ ] 内容管理方案？（Markdown 文件 / Headless CMS / 数据库）
- [ ] 部署目标？（Vercel / Netlify / Cloudflare Pages / 自建服务器）
- [ ] 是否需要后端？（无 → SSG / 是 → SSR 或 API）
- [ ] 是否有构建系统？（Vite / Webpack / esbuild）
- [ ] 是否有类型系统？（TypeScript / JSDoc / 无）

### 编码中：每新增一个功能需检查的 5 项

| 检查项 | 具体要点 |
|--------|----------|
| **性能** | 是否按需加载？大组件是否懒加载？图片是否 WebP + 懒加载？是否有不必要的重渲染？ |
| **安全** | 用户输入是否净化？外部资源是否有 SRI？是否有 CSRF 防护？API 密钥是否暴露？ |
| **错误处理** | 网络请求是否有 fallback？组件是否有 Error Boundary？是否有加载状态？失败是否友好提示？ |
| **可访问性** | 交互元素是否可用键盘操作？是否有 ARIA 属性？颜色对比度是否足够？是否有 focus 管理？ |
| **移动端** | 触摸目标是否 ≥ 44px？文字是否可缩放？是否在 320px-768px 范围内测试？横屏是否正常？ |

### 编码后：自动化检查建议

```bash
# 1. Lint 检查
npx eslint ./src --ext .js,.ts,.astro

# 2. 类型检查（如使用 TypeScript）
npx tsc --noEmit

# 3. 构建验证
npm run build

# 4. Lighthouse CI（性能/可访问性/SEO 审计）
npx lighthouse http://localhost:4321 --output=json --output-path=./lighthouse-report.json

# 5. Bundle 分析
npx vite-bundle-visualizer

# 6. 死链接检查
npx linkinator ./dist --recurse

# 7. 格式化检查
npx prettier --check ./src
```

---

## 6. 建议下一步立即执行的动作（不超过 3 个）

### 动作 1：引入 Astro + Tailwind 构建系统（解决 P0-5 + P1-1 + P1-2）

这是**最高优先级**的动作。当前的纯 HTML + CDN Tailwind 方式既不可维护也不可部署。迁移到 Astro 后：
- 组件复用（消除 540+ 行重复代码）
- 文章 Markdown 化（解决硬编码问题）
- 自动路由（解决 `?id=X` 失效问题）
- 生产级 Tailwind（解决性能问题）

### 动作 2：修复所有"假功能"（解决 P0-2/3/4 + P1-7）

- 让文章路由真正工作（或迁移到 Astro 文件路由）
- 让"加载更多"按钮有实际功能或移除
- 在搜索框添加范围说明或接入 Pagefind
- 修正虚假的分类统计数字

### 动作 3：添加 SEO 基础 + favicon + 404 页面（解决 P1-5 + P1-8）

这三个是"一次性"工作但影响极大：
- 添加 `meta description`、`og:tags` 到所有页面
- 创建 `404.html` 页面
- 添加 favicon
- 添加 `robots.txt` 和 `sitemap.xml`

---

## 附录：项目真实状态一句话总结

> **这是一个名为"VLOG"的纯文本静态博客项目，使用 CDN Tailwind + 原生 HTML 构建，无构建系统、无后端、无视频功能。包含 4 个高度重复的 HTML 页面（总计约 1290 行代码，其中 540+ 行为跨文件复制粘贴），174 行 JavaScript 提供基础交互。设计系统文档完善但代码实现质量远低于设计意图。建议迁移到 Astro 框架进行根本性重构。**
</task_progress>
</task_progress>
</write_to_file>