# 如果国宝会说话 · AI 文物解说台

《人工智能基础与应用》课程大作业交互网页作品。以央视百集纪录片《如果国宝会说话》四季全部 100 件国宝为对象，提供按时代筛选、四种风格的 AI 解说词生成、语音朗读、知识问答与分集原文跳转。

## 在线访问

- **GitHub Pages（正式成果链接，已验证）**：https://bululu-84.github.io/story/
- **GitHub 仓库（公开）**：https://github.com/bululu-84/story （分支 `main`，公开仓库；线上 100 件定稿版已验证）
- 备用预览链接（WorkBuddy 托管，需分享码）：https://ai-guobao-guide.app.workbuddy.host/?sharecode=BZKOJGY6FI

部署状态：Pages 来源为 `main` / `root`，构建状态 `built`；线上首页 HTTP 200、文物照片 HTTP 200（`image/jpeg`）、浏览器实拍渲染无破图。2026-11-29 复核：当时线上首页 319,584 字节与本地 `index.html` 的 SHA-256 一致，新增文物图片与 `sources.json` 均返回 200，无头浏览器渲染 100 件卡片、破图计数 0。此后本地为首屏新增「点击任意处直达 AI 解说工作台」交互（支持键盘 Enter / 空格，内部按钮保持原跳转），`index.html` 更新为 320,266 字节，**该增量待重新上传覆盖线上同名文件**；图片与其余资源未变，线上 100 件版仍为已验证的可用版本。

## 本地运行

纯静态站点，**无需安装、无需构建、无需联网**：

1. 双击 `index.html` 用 Chrome / Edge 打开即可完整运行（含真实文物照片）。
2. 也可启动本地服务：`python3 -m http.server 8080`，然后访问 `http://localhost:8080/`。
3. 首屏任意非按钮区域可点击直达 AI 解说工作台（键盘 Tab 聚焦后按 Enter / 空格同样有效）；首屏三个按钮仍分别前往解说台、文物长廊与分集索引。

> 说明：解说词由页面内置的离线知识库 + 风格模板实时生成，用于演示 AI 辅助内容生产的交互流程，并非实时调用大模型。

## 目录结构

```
index.html              单页应用（HTML + CSS + 原生 JS，零依赖）
images/                 100 件国宝的真实实物照片（原图 + 4:3 卡片图，共 200 张）
images/sources.json     100 条图片检索来源留档
.nojekyll               让 GitHub Pages 跳过 Jekyll 处理
.github/workflows/      推送时自动执行的站点校验（JS 语法 / 资源完整性 / HTTP 冒烟测试）
.github/scripts/        verify.mjs 校验脚本
```

部署时 `index.html` 与整个 `images/` 目录必须一起上传，图片使用相对路径引用。

## 部署到 GitHub Pages

1. 在 GitHub 新建**公开**仓库，推荐命名为 `<用户名>.github.io`（该命名会自动启用 Pages，无需手动配置 Source）。
2. 把仓库根目录的所有文件推送到 `main` 分支的 `/ (root)`：
   ```bash
   git init
   git add index.html images README.md .nojekyll .github .gitignore
   git commit -m "Add AI artifact guide site"
   git branch -M main
   git remote add origin https://github.com/<用户名>/<仓库名>.git
   git push -u origin main
   ```
3. 若是普通仓库名，还需在 Settings → Pages → Build and deployment 中选择 `Deploy from a branch` → `main` / `root`；访问地址为 `https://<用户名>.github.io/<仓库名>/`。
4. 推送后 `.github/workflows/verify.yml` 会自动校验站点完整性，Actions 全绿即代表部署产物正常。
5. 等待约 1 分钟构建，访问 Pages 地址确认页面与图片加载正常。

本项目是静态站点，不存在编译构建步骤；「构建完成」以 Pages 部署成功 + Actions 校验通过 + 线上可访问为准。

## 内容与版权

- 文物史实、馆藏与分集信息依据公开资料整理，外链指向央视网、国家文物局及博物馆等官方站点。
- 文物照片来自公开网络检索，仅用于课程教学展示，版权归原摄影者及机构所有；检索来源记录见 `images/sources.json`。若正式公开发布，建议替换为馆方授权图片。
