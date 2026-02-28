# 书籍网站（GitHub Pages + Markdown 阅读 + Giscus 讨论）

作者显示名：**随心随笔**（可在 `config/site.config.js` 修改）

本项目是一个**纯静态网站**，可直接部署到 **GitHub Pages**：
- 主页（自我介绍）
- 书籍目录 + 阅读页（Markdown 渲染，阅读设置：明/暗/羊皮纸/护眼绿）
- 讨论区（总讨论区 + 按章节讨论，基于 GitHub Discussions 的 giscus）
- 赞助页（加密货币地址 + 二维码占位）

---

## 1. 上传到 GitHub 并开启 Pages

1) 在 GitHub 新建一个仓库（例如：`my-book`）
2) 把本压缩包解压后的所有文件上传到仓库根目录
3) 进入仓库：`Settings` → `Pages`
4) `Build and deployment` 选择：
   - Source: **Deploy from a branch**
   - Branch: **main**（或 master）
   - Folder: **/ (root)**
5) 保存后等待 1~2 分钟，GitHub 会给你一个访问地址：
   - 常见形式：`https://<username>.github.io/<repo>/`

> 如果你希望使用 `https://<username>.github.io/` 这种根域名形式，需要把仓库命名为 `<username>.github.io`。

---

## 2. 配置书的目录与章节

- 章节文件放在：`book/chapters/`，每章一个 `.md`
- 章节清单在：`config/site.config.js`：

```js
chapters: [
  { id: 'ch-01', title: '第 1 章：示例章节', file: 'chapters/ch-01.md' },
  ...
]
```

### 章节命名建议
- `ch-01.md`、`ch-02.md` ...
- 标题用 Markdown 标题：

```md
# 第 1 章：示例章节
## 小节标题
```

---

## 3. 配置讨论区（Giscus）

你选择了 **Giscus（GitHub Discussions）**，支持：
- `discuss.html`：总讨论区
- `book/read.html`：每章独立讨论（按页面路径自动分区）

### 3.1 在仓库启用 Discussions
1) 进入仓库 `Settings`
2) 找到 `Features`，勾选 **Discussions**
3) 建议新建一个分类，例如：`剧情讨论`

### 3.2 安装 giscus app
1) 打开 https://giscus.app
2) 按页面指引授权并选择你的仓库
3) giscus 会生成一段配置，并提供 `repoId`、`categoryId`

### 3.3 填入配置
打开 `config/site.config.js`，把下面四项替换为你自己的：

- `repo`: `YOUR_GITHUB_OWNER/YOUR_REPO`
- `repoId`: `YOUR_REPO_ID`
- `category`: 分类名（如 `剧情讨论`）
- `categoryId`: `YOUR_CATEGORY_ID`

> **防滥用/刷屏**：giscus 要求 GitHub 登录才能发言；你可以在 GitHub Discussions 里删除、锁定话题、屏蔽用户。

---

## 4. 赞助页配置（加密货币地址 + 二维码）

1) 在 `config/site.config.js` 的 `sponsor.crypto` 填写地址
2) 把你的二维码图片放到：`assets/img/`
3) 在 `sponsor.qrImages` 中引用图片路径

---

## 5. 本地预览（可选）

不依赖任何程序也能预览（有限）：
- 直接双击打开 `index.html` 也能看页面

但**阅读页加载 Markdown**使用 `fetch()`，有些浏览器会阻止 `file://` 跨域读取。
最稳妥的预览方式是：
- 直接推到 GitHub 后用 Pages 地址打开

---

## 6. 你需要改的最少内容

- 修改站点标题：`config/site.config.js` → `siteTitle`
- 章节文件替换：`book/chapters/*.md`
- 更新章节目录：`config/site.config.js` → `chapters[]`
- 配置 giscus：同上
- 替换赞助二维码与地址：同上

祝你写作顺利！
