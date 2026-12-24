# DSH Go 官网复刻

本目录是对 `https://go.chimneys.ai/` 的静态复刻，用于本地预览与后续独立部署。

- `index.html`：页面结构
- `styles.css` / `refinements.css`：样式
- `site-config.js`：作者、下载、仓库等动态内容配置
- `config-utils.js` / `author-ui.js` / `app.js`：页面交互
- `assets/`：图标、头像与功能截图

仓库相关链接已统一指向 `SsuJojo/dsh-Go`。

## 本地预览

在仓库根目录执行：

```powershell
python -m http.server 8080 --directory website
```

然后访问 `http://127.0.0.1:8080/`。
