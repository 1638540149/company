# Frontend Home · 公司门户系统

本文档描述了公司门户网站的整体开发计划，包括 UI 参考、功能范围、技术栈、目录结构与开发流程。界面设计以 [Tat Ming Flooring](https://tatmingflooring.com/zh/) 为蓝本，重点复刻其导航、模块排版与语言切换体验。

## 1. 产品概述

- **目标**：构建覆盖品牌介绍、产品分类、项目案例、资讯、多媒体与联系线索的多语言门户（简体 / 繁体 / 英语 / 阿拉伯语 / 德语 / 法语 / 日语 / 韩语）。
- **参考 UI**：横向主菜单 + 下拉子菜单、宽屏横幅、交错式内容分组、页头语言切换、页脚多联系方式，与 [Tat Ming Flooring](https://tatmingflooring.com/zh/) 保持一致风格。
- **面向人群**：潜在客户、合作伙伴、求职者；需要快速了解产品线、案例、新闻及联络方式。

## 2. 架构与技术栈

| 层级 | 选型 | 说明 |
| --- | --- | --- |
| UI 框架 | Vue 2.x + Element UI | 响应式布局、导航、表单组件。 |
| 路由 | `vue-router` | 单页路由，分发各门户版块。 |
| HTTP 客户端 | Axios 封装（`src/util/request.js`） | 统一 `/api` 基础路径、拦截器、错误提示。 |
| 国际化 | `vue-i18n@8` | 默认优先 `zh-CN`，支持语言持久化与运行时切换。 |
| 构建工具 | Vue CLI 2 Webpack 模板 | 现有工程，开发代理转发至 `http://localhost:8080`。 |

## 3. 功能拆解

1. **全局框架**
   - 固定页头：Logo、客服热线、一级菜单（含多级下拉）。
   - 首页横幅：背景图 + 核心信息 + Call-to-Action。
   - 页脚：展厅地址、电话/WhatsApp、资质认证、社交链接。
2. **内容板块**
   - *集团介绍*：公司历史、客户案例、加入我们。
   - *合作品牌与产品目录*：按材质展示卡片（无缝地板、复合木、PVC、榻榻米、SPC、地毯等）。
   - *项目分享*：可筛选的住宅 / 餐饮 / 商业 / 医疗 / 零售案例。
   - *最新消息*：新闻列表、文章摘要。
   - *多媒体推介*：图集或嵌入视频内容。
3. **辅助功能**
   - 联系表单、快捷电话 / WhatsApp。
   - 语言切换与内容多语言对齐。
   - 响应式适配桌面 / 平板 / 移动。

## 4. API 与数据约定

- 所有 HTTP 调用统一经 `this.$request`（axios 实例）。
- 开发环境默认基地址 `/api`，在 `config/index.js` 中代理至 `http://localhost:8080`。
- 约定响应结构 `{ code, data, message }`；拦截器中判断 `code`，非 0/200 触发 Element UI 错误提示。
- 若存在登录态，`localStorage` 中的 `token` 会注入 `Authorization: Bearer ...`。

## 5. 目录结构

```
src/
├─ assets/
│  ├─ logo.png
│  └─ styles/
│     └─ theme.css      # 主题变量 & 全局样式（Classic/Modern）
├─ i18n/
│  ├─ index.js          # vue-i18n 初始化 & 语言持久化
│  └─ messages.js       # 语言包（zh-CN, zh-TW, en, ...）
├─ util/
│  └─ request.js        # axios 实例与 CRUD 帮助函数
├─ components/          # 公共组件（导航、横幅、产品网格等）
├─ router/
│  └─ index.js          # 门户各页面路由
├─ App.vue              # 根布局
└─ main.js              # 启动入口（Element UI、axios、i18n、主题）
```

## 6. 开发流程

1. **环境启动**
   ```bash
   npm install
   npm run dev
   ```
   开发服务器运行在 `http://localhost:3000`，自动将 `/api` 请求转发至 `http://localhost:8080`。

2. **编码规范**
   - UI 组件优先使用 Element UI，保持视觉一致。
   - 所有文案键值集中在 `messages.js`，方便同步翻译。
   - API 调用统一通过 `this.$request.<method>`，便于错误处理与日志收敛。

3. **分支与发布**
   - 功能模块独立分支（例：`feature/header-nav`、`feature/project-showcase`）。
   - 合并前附带 UI 截图 & i18n 覆盖检查。
   - 生产构建命令：`npm run build`，产出 `dist/`。

## 7. 下一步计划

1. 制定与参考站一致的设计变量（颜色、字体、留白）。
2. 完成 `App.vue` 框架、头尾布局与路由视图。
3. 逐步实现各内容模块，确保多语言文案同步。
4. 等待后端接口就绪后切换真实数据；期间可用静态 JSON Mock。

README 会随项目进度持续更新，确保成为门户系统的统一文档。如果需要增加测试策略、部署流程等章节，可随时告知。

## 9. 页面模块规划

| 菜单 & 子项 | 页面说明 | 组成模块 | 依赖数据 key（`src/mock/portalData.js`） | 状态 |
| --- | --- | --- | --- | --- |
| 主页（Home） | Hero、集团概览、服务摘要、开发节奏 | Hero Banner、摘要卡片 | `heroSlides`, `groupProfile` | ✅ |
| 企业服务 · 关于我们 | 品牌故事、发展历程、核心能力 | 里程碑、数字卡片、价值观 | `groupProfile.timeline`, `groupProfile.stats` | ✅ |
| 企业服务 · 客户网络 | 客户行业分布、logo 墙、合作感言 | Logo Grid、行业标签 | `groupProfile.clients` | ✅ |
| 企业服务 · 加入我们 | 招聘岗位、福利介绍 | 职位列表、CTA | `groupProfile.careers` | ✅ |
| 合作伙伴 | 品牌分类、品牌介绍、合作流程 | 栅格卡片、轮播 | `brands.categories` | ✅ |
| 产品类型 | 各类地材规格与卖点 | 标签切换、规格列表 | `products.catalog` | ✅ |
| 解决方案 | 典型场景与方案组合 | 折叠面板、指标标签 | `solutions` | ✅ |
| 项目案例 + 子类 | 住宅/餐饮/商业/医疗/零售案例库 | 筛选、图文卡 | `projects.cases` | ✅ |
| 新闻洞察 | 文章列表、标签筛选、置顶内容 | List + Tag Filter | `news.articles` | ✅ |
| 多媒体内容 | 视频/图集合集 | 视频卡片、画廊 | `media.videos`, `media.galleries` | ✅ |
| 联系我们 | 办公地址、联系渠道、表单 | Office Cards、表单 | `contact.offices`, `contact.channels`, `contact.formFields` | ✅ |

> 开发顺序：企业服务（关于/客户/招聘） → 合作伙伴 → 产品类型 → 项目案例 → 新闻 → 多媒体 → 联系我们。每完成一页即落地视图、路由、组件与 README 记录。

## 10. Mock 数据结构

- Mock 文件：`src/mock/portalData.js`
- 数据结构概览：

```js
{
  heroSlides: [{ id, cover, title: { [locale]: string }, description, ctaText, ctaLink }],
  groupProfile: {
    timeline: [{ year, title, description }],
    stats: [{ label, value }],
    clients: [{ name, industry, logo }],
    careers: [{ id, title, location, type, summary }]
  },
  brands: { categories: [{ id, name, description, heroImage, partners: [{ name, country, logo }] }] },
  products: { catalog: [{ key, title, summary, specs: string[], thumbnail }] },
  solutions: [{ id, title, industry, challenge, approach: string[], deliverables: string[], cover }],
  projects: { cases: [{ id, category, name, city, area, cover, summary, metrics: { durationWeeks, satisfaction } }] },
  news: { articles: [{ id, title, summary, cover, publishAt, tags: string[] }] },
  media: {
    videos: [{ id, title, duration, cover, url }],
    galleries: [{ id, title, images: string[] }]
  },
  contact: {
    offices: [{ city, address, phone, email }],
    channels: { hotline, email, wecom, whatsapp },
    formFields: [{ key, label, type, required }]
  }
}
```

- 所有图片链接均为可替换的占位图（Unsplash / dummyimage）；后端可返回 CDN 地址。
- 多语言字段示例：`title: { 'zh-CN': '...', 'en': '...' }`，若后端提供多语言数据，前端按当前 locale 取值；未提供语言时回退到 `zh-CN`。
- 后续若新增模块（如解决方案 `solutions`），在该文件扩展即可，并同步更新 README。

## 8. 实施进度

- **2025-11-18**：完成 `App.vue` 全局骨架——含顶部热线与语言切换条、Element UI 横向菜单（覆盖企业服务、产品类型、项目案例等导航），以及符合门户风格的 Hero 区与三列页脚；`router-view` 嵌入内容区。
- **2025-11-18**：新增 `views/HomePortal.vue` 作为首页占位，去除 Vue 默认 “创建项目” 文案；导航点击默认回到 `Home` 路由。所有展示信息均为自拟内容，避免直接引用参考站点数据。
- **2025-11-18**：实现可用的语言切换下拉（带旗帜图标），所有导航、Hero、页脚与首页模块均接入 `vue-i18n` 文案，切换任意语言即时生效；`HomePortal` 服务列表等内容由多语言词条驱动。
- **2025-11-18**：梳理完整菜单与页面计划，输出 Mock 数据结构（`src/mock/portalData.js`），作为后端对接与前端占位内容的统一来源。
- **2025-11-18**：完成全部菜单页面（企业服务三页、合作伙伴、产品类型、解决方案、项目案例、新闻、多媒体、联系我们），并建立相应路由、视图组件与 mock 数据绑定，菜单交互与路由联动已全部打通。
- **2025-11-18**：头部新增 Logo+名称点击返回首页功能；首页 Hero 区改为 3 张轮播图（取自 `heroSlides` 模拟数据），非首页不再显示该宣传语，CTA 可跳转至解决方案/联系我们。
- **2025-11-18**：优化导航交互——增大一级菜单点击区域，并为二级菜单自定义白底阴影样式（`popper-class="nav-submenu"`），提升可读性与易操作性。
- **2025-11-18**：根据最新需求，仅保留简体/繁体/英文语言选项，二级菜单改为深色背景与浅色文字，确保对比度与在暗色背景下的可视性。
- **2025-11-18**：引入 “Modern / Classic” 主题切换：`theme.css` 定义 CSS 变量与 Element UI 主题色，顶部可切换并记忆偏好，整体视觉采用国际化冷色调与大留白，Hero 渐变与按钮颜色随主题联动。
