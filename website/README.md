# DSH Go 官网

本站是 `https://go.chimneys.ai/` 的完整复刻，由 SsuJojo 维护，线上域名为 `https://dshgo.paig.top/`。

## 目录结构

- `public/`：实际部署的静态站点（`index.html`、样式、交互脚本、配置 `site-config.js` 与 `assets/`）
- `src/index.js`：Cloudflare Worker 入口，把请求交给静态资源绑定 `ASSETS`
- `wrangler.toml`：Worker 名称、路由 `dshgo.paig.top/*` 与 `[assets]` 配置

仓库、下载与贡献者链接指向 `SsuJojo/dsh-Go`。页脚与 `README.md` 保留上游 DSH Go（chimney / `@ccch1mneyyy`）的署名与第三方声明。

## 本地预览

在仓库根目录执行：

```powershell
python -m http.server 8080 --directory website/public
```

然后访问 `http://127.0.0.1:8080/`。

## 部署

在 `website/` 目录执行：

```powershell
wrangler deploy
```
