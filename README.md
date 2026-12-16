# AI 中转站推荐

在线同步前，在仓库 Settings → Secrets and variables → Actions 添加 `EXPORT_DATA_API_KEY`（只填密钥，不含 `Bearer ` 前缀）。本地同步使用同名环境变量。只有同步步骤接收密钥；缺少密钥或下载失败即停止，离线构建不需要密钥。

面向 GitHub Pages 的原生静态 HTML 排名站：<https://aizhongzhuanzhan.github.io/>。榜单、模型专题、选择指南与 FAQ 都在构建时写入 HTML，不依赖客户端渲染。

## 本地构建

```bash
npm run build
npm test
```

同步最新公开数据并重新生成：

```bash
npm run sync
```

从禾维 AI 鉴权接口同步站点目录。构建器先按来源名次排序并去重，最多保留 120 条；随后依据数据日期，在每 5 条的相近名次带内做可复现的轻微轮换。同一数据日期重复构建会产生相同结果。

## 生成内容

- `index.html`、`page/2/index.html`：每页最多 30 条的静态榜单
- `*-zhongzhuanzhan/index.html`：GPT、Claude、Codex、Gemini、GLM、Qwen、Kimi 专题
- `data.json`：最多 120 条的构建快照，包含展示名次与来源名次
- `sitemap.xml`、`robots.txt`、`404.html`：搜索引擎抓取与错误页资源
- `assets/styles.min.css`：由可维护的 `assets/styles.css` 构建

## GitHub Pages

首次构建先设置 `EXPORT_DATA_API_KEY` 并运行 `npm run sync`。`npm run build` 和 `npm test` 需要已有本地快照。原始数据仅在本地或临时 runner 中使用，不提交。工作流每次从接口构建，校验后由 `python3 -I scripts/package-pages.py` 将 sitemap 对应页面及指定资源打包到空的 `dist/`，不回写仓库。只预览或发布 `dist/`，不要把仓库根目录作为公开站点。

Pages 的 Source 选择 **GitHub Actions**。`.github/workflows/update-site.yml` 每天北京时间 09:41、13:41、17:41、21:41 自动同步；同步失败会重试，通过测试后才部署。
