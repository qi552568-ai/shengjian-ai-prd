# 声笺 AI 产品需求文档

- 1.0.1：仓库根目录（当前默认文档）
- 1.0.2 Blue Theme：102/ 子目录，访问 https://qi552568-ai.github.io/shengjian-ai-prd/v102/

以下说明以根目录 1.0.1 文档为例，1.0.2 结构相同。

这是一个纯静态网页项目，不需要安装依赖或执行构建命令，可直接部署到 GitHub Pages。

## 文件说明

```text
.
├── index.html          # 页面入口
├── styles.css          # 页面样式
├── app.js              # 页面渲染和交互
├── content.js          # 需求文档内容
├── assets/pages/*.png  # 27 张页面图片
└── .nojekyll           # 关闭 GitHub Pages 的 Jekyll 处理
```

## 方式一：GitHub 网页上传

1. 登录 GitHub，点击 `New repository`。
2. 仓库名建议填写 `shengjian-ai-prd`，可见性选择 `Public`。
3. 创建仓库后点击 `uploading an existing file`。
4. 把本目录中的**全部文件和 assets 文件夹**上传到仓库根目录。
5. 提交 Commit。
6. 打开仓库的 `Settings → Pages`。
7. 在 `Build and deployment` 中选择 `Deploy from a branch`。
8. Branch 选择 `main`，目录选择 `/ (root)`，点击 `Save`。
9. 等待 1–5 分钟。

最终网址格式：

```text
https://<GitHub用户名>.github.io/shengjian-ai-prd/
```

## 方式二：使用 Git 命令上传

先在 GitHub 创建空仓库，然后在本目录执行：

```powershell
git init
git add .
git commit -m "Add Shengjian AI 1.0.1 PRD"
git branch -M main
git remote add origin https://github.com/<GitHub用户名>/shengjian-ai-prd.git
git push -u origin main
```

推送后按上面的步骤进入 `Settings → Pages` 开启发布。

## 更新内容

修改 `content.js` 或替换 `assets/pages` 中的图片后，重新提交并推送即可。GitHub Pages 会自动更新页面。

## 注意

- GitHub Pages 适合静态 HTML/CSS/JavaScript。
- 不要删除 `.nojekyll`。
- 仓库设为 Public 时，其他人可以查看仓库源码。
- 页面中的手机截图和需求内容会随网站公开。

