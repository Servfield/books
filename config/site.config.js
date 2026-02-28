// 站点配置（请按 README 指引替换为你自己的信息）
window.SITE_CONFIG = {
  siteTitle: '《X》',
  authorDisplayName: '随心随笔',
  description: '一个用 GitHub Pages 发布的书籍网站（静态站点）。',

  // 章节清单（目录页与阅读页使用）
  chapters: [
    { id: 'ch-01', title: '第 1 章：示例章节', file: 'chapters/ch-01.md' },
    { id: 'ch-02', title: '第 2 章：继续示例', file: 'chapters/ch-02.md' },
    { id: 'ch-03', title: '第 3 章：尾声（示例）', file: 'chapters/ch-03.md' },
  ],

  // Giscus 配置（必须在 GitHub 仓库启用 Discussions，并安装 giscus app 后填入）
  // 参考：https://giscus.app
  giscus: {
    enabled: true,

    // 你的 GitHub 仓库："owner/repo"
    repo: 'YOUR_GITHUB_OWNER/YOUR_REPO',

    // 仓库 ID（giscus 会生成给你）
    repoId: 'YOUR_REPO_ID',

    // Discussions 分类名与分类 ID（建议新建分类："剧情讨论"）
    category: 'General',
    categoryId: 'YOUR_CATEGORY_ID',

    // 语言
    lang: 'zh-CN',

    // 映射方式：
    // - 按页面路径：每个页面一个 Discussion（适合“按章节分讨论”）
    // - 也可用于 discuss.html 形成“总讨论区”
    mapping: 'pathname',

    // 主题：与本站主题联动（light/dark等）
    // 我们在 JS 中会动态设置 giscus 的 theme。
    themeLight: 'light',
    themeDark: 'dark',

    // 输入框位置
    inputPosition: 'top',
  },

  sponsor: {
    headline: '如果你喜欢这本书，欢迎赞助支持 ❤️',
    crypto: [
      { label: 'BTC', address: 'bc1qxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx' },
      { label: 'ETH', address: '0x0000000000000000000000000000000000000000' },
      { label: 'USDT(TRC20)', address: 'Txxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx' },
    ],
    // 赞助二维码图片（放在 /assets/img 下）
    qrImages: [
      { alt: '赞助二维码示例 1', src: 'assets/img/qr-placeholder-1.svg' },
      { alt: '赞助二维码示例 2', src: 'assets/img/qr-placeholder-2.svg' },
    ],
  }
};
