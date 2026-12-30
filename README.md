# 八九学运：历史全景与人物档案馆

**1989 Tiananmen Historical Archive**

一座纯前端、离线可用、面向零基础深度学习者的数字历史博物馆、人物档案馆与多源史料研究库（PWA）。

---

## 一、项目定位与研究原则

本馆不采用简短百科摘要或单一情绪化叙事，坚持十项史学工作纪律：

1. **严守史料真实性**：不编造历史事件、闭门对话、伤亡数字、书目信息或外部视频直链。
2. **区分史料性质**：全馆条目明确标示 `原始历史文件`、`官方资料`、`当事人回忆`、`学术研究`、`新闻报道`、`解密档案`、`纪录片` 与 `尚未证实的说法`。
3. **严格区分时间与空间**：明确区分 **天安门广场内部（6月4日凌晨和平撤离）** 与 **木樨地、复兴门、西单、六部口、前门、东长安街等周边街道**。
4. **严格区分人物身份**：不将1989年学生参与者、知识分子、工人组织者（工自联）与后世维权人士（如2008年后的赵连海）混为一谈。
5. **现状注明核查日期**：人物现状统一标注核查日期（当前版本核查截至 `2026年3月`），长期淡出视野者明确标注「公开资料不足」。
6. **尊重版权**：受版权保护的著作与纪录片仅提供核对后的书目信息、原创评介、必要短引与合法外部跳转入口。

---

## 二、馆藏规模概览（第一版完整内置，零占位符）

- **35 篇深度历史专题文章**：覆盖改革开放初期与八十年代矛盾（10篇）、政治决策与高层博弈（5篇）、六四事件专题（4篇）、学生与社会组织（4篇）、海外民运与流亡史（6篇）、三十余年长期历史影响（6篇）。
- **152 个有史料依据的时间轴节点**：涵盖前奏（1986—1989早春）、四月、五月、六月及后续三十七年重大历史坐标，支持按时段与空间分区筛选。
- **49 份独立人物档案**：
  - **5 位核心人物长篇专题**：刘晓波、王丹、柴玲、吾尔开希、李录；
  - **21 名被通缉学生领袖**：严格按 1989年6月13日公安部通缉令 1–21 顺序核对，并配「1989年 vs 今日」轨迹对照；
  - **11 位党内政治人物**：邓小平、赵紫阳、李鹏、杨尚昆、陈云、彭真、胡启立、乔石、万里、姚依林、胡耀邦；
  - **16+ 位其他关键人物**：王军涛、陈子明、李淑娴、包遵信、周舵、侯德健、刘苏里、沈彤、项小吉、赵昕、张健、吕京花、韩东方、丁子霖、徐勤先及身份辨析对照人物赵连海。
- **17 篇独立历史争议研究**：每篇包含问题背景、已确认事实、官方叙述、当事人叙述、学术研究、其他公开资料、证据矛盾、尚未解决问题与参考文献九大模块。
- **10 大组织机构档案**、**30 份原始文献与权威书目**、**14 条纪录片与影像索引**、**14 处北京历史地理交互地图坐标**、**8 阶段零基础系统学习路径**。

---

## 三、项目目录结构

```text
tiananmen-1989-archive/
├── DESIGN.md                      # 博物馆编辑部风格视觉与移动原生交互规范
├── CLAUDE.md / REVIEW.md          # 自动质检与评审约束
├── index.html                     # 移动端安全区、双 theme-color 与 PWA 入口
├── public/
│   ├── manifest.webmanifest       # Web App Manifest（添加到主屏幕）
│   ├── sw.js                      # 离线优先 Service Worker
│   └── icons/                     # 档案馆 SVG 图标（192 / 512）
├── src/
│   ├── types/archive.ts           # 全馆强类型数据模型
│   ├── lib/                       # 哈希路由、本地持久化(LS+IDB)、史料色标
│   ├── context/ArchiveContext.tsx # 阅读进度、收藏、笔记、外观与导入导出状态
│   ├── styles/                    # tokens / base / layout / components CSS 架构
│   ├── data/                      # 内置全量离线历史内容数据库
│   ├── components/                # AppShell、SourceBadge、EngagementBar、SettingsDrawer
│   └── pages/                     # 17 个展厅与详情视图组件
├── scripts/check.sh               # 唯一确定性自动质检脚本
├── tests/
│   ├── archive.test.ts            # 内容完整性、排序、搜索与备份单元测试（Vitest）
│   └── acceptance/smoke.test.mjs  # 生产构建与 PWA 产物烟雾验收测试
└── .github/workflows/
    ├── ci.yml                     # PR / Push 自动验收 CI
    └── deploy-pages.yml           # GitHub Pages 自动部署工作流
```

---

## 四、Windows 本地开发与运行说明

### 环境要求
- Windows 10 / 11
- Node.js 20+（推荐 Node 22+）与 npm
- （运行质检脚本可选）Git for Windows 自带的 Git Bash

### 常用命令（PowerShell）

```powershell
# 1. 进入项目目录
cd C:\Users\1\.gemini\antigravity\scratch\tiananmen-1989-archive

# 2. 安装依赖
npm install

# 3. 启动本地开发服务器（支持局域网手机扫码/IP 访问测试）
npm run dev

# 4. 类型检查与生产构建
npm run build

# 5. 本地预览生产版本（包含 Service Worker 离线注册）
npm run preview

# 6. 运行单元测试与生产验收测试
npm test
npm run test:acceptance
```

### 一键自动质检（Git Bash）
```bash
bash scripts/check.sh
```

---

## 五、GitHub Pages 部署指南

本项目采用纯前端静态架构 + Hash 路由（`#/...`）+ 相对路径资源配置（`VITE_BASE` 默认 `./`），无需任何后端服务器或 API 密钥，可直接部署至 GitHub Pages（如 `https://xiaguowei-simon.github.io/tiananmen-1989-archive/`）：

1. 在 GitHub 账号 `xiaguowei-simon` 下创建仓库 `tiananmen-1989-archive` 并推送代码至 `main` 分支。
2. 在仓库 **Settings → Pages → Build and deployment** 中将 Source 设置为 **GitHub Actions**。
3. 仓库已内置 `.github/workflows/deploy-pages.yml`，推送至 `main` 分支后将自动执行 `VITE_BASE="/tiananmen-1989-archive/" npm run build` 并发布到 GitHub Pages。
4. 手机端（iPhone Safari 点击分享 →「添加到主屏幕」；Android Chrome 点击菜单 →「安装应用」）即可获得接近原生的全屏离线阅读体验。

---

## 六、内容维护与资料更新说明

由于本馆为纯静态离线 PWA，不虚构“实时联网抓取”功能。后续增补史料、校订人物近况或新增文献时，请按以下流程维护：

1. **修改对应数据文件**（位于 `src/data/` 下）：
   - 深度文章：`articlesBackground.ts`、`articlesPoliticsAndJune4.ts`、`articlesOrgsOverseasImpact.ts`
   - 编年时间轴：`timelineApril.ts`、`timelineMay.ts`、`timelineJuneAndAfter.ts`、`timelineDetailedChronicle.ts`
   - 人物档案：`peopleCore5.ts`、`peopleWanted21.ts`、`peoplePolitical.ts`、`peopleOther.ts`
   - 争议/组织/文献/影像/地图：`controversies.ts`、`organizations.ts`、`documents.ts`、`videos.ts`、`locations.ts`
2. **强制更新核查日期**：任何人物近况修改必须同步更新该人物的 `statusUpdatedAt` 字段；新文献与文章须更新 `lastVerified` 字段。
3. **执行质量门禁**：修改后务必运行 `bash scripts/check.sh`（涵盖 TypeScript 类型检查、Vitest 数据完整性测试、子路径生产构建及 PWA 产物烟雾测试），全部绿灯后再提交。
4. **更新离线缓存版本号**：当发布重要史料更新时，将 `public/sw.js` 顶部的 `CACHE_NAME` 递增（如 `v2`），以确保已安装的离线 PWA 自动刷新缓存。
