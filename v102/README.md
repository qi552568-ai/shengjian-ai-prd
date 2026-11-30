# 声笺 AI · 1.0.2 产品需求文档（Blue Theme）

按参考站点《声笺 AI · 1.0.1 产品需求文档》的结构与阅读节奏，基于本地原型
`http://127.0.0.1:8088/?v=9` 的全部 27 个界面状态重新编写。

## 内容范围

- 执行摘要、背景目标、用户场景、1.0.2 变更清单、设计原则
- 信息架构与页面地图、导航与状态保持、Blue Theme 设计规范、全局交互规范
- 20 个功能章节，覆盖 27 个界面：每章包含功能说明、交互流程、关键规则、状态与反馈、验收条件、边界与待确认
- 附录：27 页状态矩阵、全局异常矩阵、字段校验、中英文案对照、非功能需求、埋点建议、风险与发布验收

## 预览

任选一种静态服务器：

```powershell
node "D:\AI_Workspaces\outputs\VoiceNote\tool\preview_server.mjs" "D:\AI_Workspaces\outputs\shengjian-ai-prd-102" 8090
# 打开 http://127.0.0.1:8090/
```

或：

```powershell
cd D:\AI_Workspaces\outputs\shengjian-ai-prd-102
npx serve .
```

支持 `?section=splash` 这类深链接直接打开某一章节。

## 文件结构

```
shengjian-ai-prd-102/
├─ index.html          页面骨架
├─ styles.css          Blue Theme 文档样式（含打印样式）
├─ content.js          全部文档内容（数据驱动）
├─ app.js              渲染、目录、滚动高亮、图片预览、章节深链接
├─ assets/pages/       27 张原型截图（1170 × 2532，3×）
└─ README.md
```

## 截图说明

截图由本地原型 `?only=01` … `?only=27` 逐页导出，设备视口 390 × 844、3 倍像素密度，
因此得到 1170 × 2532 的 PNG。原型为 Blue Theme 英文预览版，中文文案以文中《界面文案对照表》为准。

## 维护方式

正文集中在 `content.js` 的 `overview` / `architecture` / `features` / `appendices` 四个数组；
新增页面时同步更新 `screens` 与对应 feature 的 `images`、`steps`、`rules`、`states`、`accept`。
