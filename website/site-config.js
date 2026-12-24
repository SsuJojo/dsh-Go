/* 作者只需修改本文件，填写方法见 site/home/README.md。
   所有内容会公开显示，请不要填写密钥或私人信息。图片放在 assets/author/。
   头像和二维码只能用本站的 assets/ 路径：页面的 CSP 只允许加载本站图片，外链图片显示不出来。
   空链接不会跳转；贡献者留空不会生成虚构姓名。保存后刷新网页生效。 */
window.DSH_GO_CONFIG = {
  // 分享元信息：填写后执行 npm run prepare:publish，写入静态 HTML。
  // 不更换品牌时保留标题、描述；siteUrl 填最终完整网址，目录网址以 / 结尾。
  metadata: {
    title: "DSH Go · 你的 AI Agent，手机和电脑一起用",
    description: "基于 DeepSeek Harness 的多端开源社区客户端，支持接入 Claude Code、Codex、Antigravity 等多款编码 Agent，提供跨设备蜂巢协作、Live2D 伙伴小屋与插件生态，覆盖 Android、iOS、鸿蒙与 Windows。",
    siteUrl: "https://SsuJojo.github.io/dsh-Go/",
    shareImage: "assets/author/share-v2.png", // 可选：本站图片或完整 HTTPS 图片地址，推荐 1200×630 PNG/JPEG
    shareImageAlt: "DSH Go 跨端界面：Windows 桌面蜂巢、Live2D 伙伴小屋与多 Agent 列表"
  },
  author: {
    avatar: "assets/author/chimney-avatar.jpg",
    id: "chimney",
    handle: "@ccch1mneyyy",
    tagline: "一个试图用 AI 做点东西的普通人",
    message: "一个试图用 AI 做点东西的普通人。DSH Go 与 DSH-TUI 的作者——写顺手的开源 AI 工具，空闲时也拍点照片。\n\nDSH Go 是免费开源的社区客户端，非 DeepSeek 官方应用。",
    links: [
      { kind: "site", label: "chimneys.ai", url: "https://chimneys.ai/" },
      { kind: "github", label: "GitHub", url: "https://github.com/SsuJojo" },
      { kind: "bilibili", label: "哔哩哔哩", url: "https://b23.tv/9WBns6Y" },
      { kind: "x", label: "X", url: "https://x.com/cccch1mneyyyy" }
    ]
  },
  download: {
    label: "下载 DSH Go",
    platform: "Android 8+ · iOS 15+ · 鸿蒙 7+ · Windows x64",
    title: "获取 DSH Go",
    description: "支持 Android 8+、iOS 15+、鸿蒙 7+ 与 Windows x64。下载页提供各平台安装包与可用线路，首次启动可选本机运行、连远程主机或只用酒馆。",
    
    qrNote: "扫码打开下载页",
    url: "https://github.com/SsuJojo/dsh-Go/releases/latest", // 下载入口：GitHub Releases 最新版本
    urlLabel: "打开下载页",
    altUrl: "", // 第二个入口：留空隐藏
    altLabel: "从 GitHub 下载"
  },
  // 代码框和 Star 气泡都链接到这里；气泡上的 Star 数由本站的 /api/github/stars
  // 提供（services/share-worker/src/github.ts，固定查 ccch1mneyyy/dsh-go）。
  repository: {
    label: "github / SsuJojo / dsh-Go", // 整行文字均可修改
    url: "https://github.com/SsuJojo/dsh-Go"
  },
  // 三行从右向左滚动。每项可指定 row: 1、2 或 3；省略则轮流分配。
  // name 只用于无平台链接的姓名。平台对象的 label 是对应平台显示名。
  // 示例：{ name: "贡献者ID", row: 1 }
  // 示例：{ github: { label: "GitHub ID", url: "https://github.com/用户名" }, row: 2 }
  // 示例：{ bilibili: { label: "B站昵称", url: "https://space.bilibili.com/数字ID" } }
  // 同一项同时写 github、bilibili 即可得到「GitHub ID / B站昵称」。
  contributors: [
    {
      github: { label: "SsuJojo", url: "https://github.com/SsuJojo" },
      bilibili: { label: "ccchimneyyy", url: "https://b23.tv/9WBns6Y" },
      row: 1
    }
  ]
};
