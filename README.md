# CollectionGuides

CollectionGuides 是一个围绕“常用向导优先报价”业务流程的前端演示与评审项目，用于快速验证跨页面产品闭环、统一术语口径，并支撑产品评审与联调准备。

## 项目目标

- 还原并演示“发单前选择向导 -> 发单后查看报价进展 -> 选择成交”的核心流程。
- 提供常用向导维护与回流路径，覆盖有数据与空数据两类关键状态。
- 为 PRD 评审提供可视化页面依据，降低跨角色沟通成本。

## 技术栈

- `Vue 3`
- `Vite`

## 快速开始

### 1) 安装依赖

```bash
npm install
```

### 2) 启动开发环境

```bash
npm run dev
```

默认使用 `http://localhost:3000/`（已在 `vite.config.js` 配置）。

### 3) 构建生产包

```bash
npm run build
```

### 4) 本地预览构建结果

```bash
npm run preview
```

## 页面模块说明

应用启动后可通过右上角导航切换页面（定义在 `src/App.vue`）：

- `包车预订确认页（新样式）`：主流程入口，展示信息确认与费用区。
- `包车预订确认页（向导控制态）`：无常用向导时的控制态与回流入口。
- `常用向导库`：向导搜索、筛选、推荐收藏等维护能力。
- `向导响应中-选向导`：展示报价进展状态并完成最终选择。

## 目录结构（核心）

```text
CollectionGuides/
├─ src/
│  ├─ App.vue
│  ├─ main.js
│  ├─ BookingConfirmPageNewStyle.vue
│  ├─ BookingConfirmPageGuideControlState.vue
│  ├─ GuideLibraryRecommendPage.vue
│  └─ GuideSelectionPage.vue
├─ docs/
│  ├─ PRD-CollectionGuides-v1.md
│  ├─ 常用向导优先报价产品设计.md
│  ├─ 分模块功能清单.md
│  └─ degisn.md
├─ artifacts/
│  └─ ui-screenshots/
├─ index.html
├─ package.json
└─ vite.config.js
```

## 文档与评审材料

- PRD 主文档：`docs/PRD-CollectionGuides-v1.md`
- 产品设计稿：`docs/常用向导优先报价产品设计.md`
- 模块清单：`docs/分模块功能清单.md`
- UI 截图交付：`artifacts/ui-screenshots/`

## 当前定位与说明

- 本仓库当前以产品评审与交互演示为主，强调流程可视化与状态口径一致。
- 代码侧重点是页面表现与交互状态，不等同于完整线上业务系统实现。
- 若进入后续联调阶段，建议在现有 PRD 基础上补充接口与数据详细设计文档。

