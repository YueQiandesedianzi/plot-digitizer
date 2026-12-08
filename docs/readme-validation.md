# README 改造验收记录

验收日期为 2026-12-09（东八区）。文档分支 `docs/readme-product-refresh` 基于 `main` 提交 `c88a0c7`，改造前英文 README 的 blob 为 `d765901d6e6249bd218b10118962686ff0afd2e0`。应用示例和 Windows 下载均按 v2.1.0 核对。[英文 README](../README.md) · [中文 README](../README.zh-CN.md) · [v2.1.0 发布页](https://github.com/YueQiandesedianzi/plot-digitizer/releases/tag/v2.1.0)

## 首屏对照

| 检查点 | 改造前 | 改造后 |
| --- | --- | --- |
| 标题与定位 | H1 内容是 SVG 图片，软件名称和用途由图片及后文传达。 | 纯文本 H1 可选中与检索。两份简介均说明科研曲线与散点、多页 PDF 以及 CSV、Excel 和 JSON 输出。横幅保留真实曲线，图内文案改为来源页、图组和序列。 |
| 试用与演示 | 首屏播放 34 秒完整教程。 | 在线试用、Windows、上手步骤和文档均置于演示前。内嵌的 14.83 秒动图展示校准、追踪与导出，完整教程保留链接。 |
| 证据与限制 | 基准以段落为主，结果和限制集中于页面后半部。 | 示例旁提示数值来自插值，并前置合成基准结果及困难场景。详细表格、工作流截图和数据追溯图供复核。 |

使用本地 GitHub 风格 Markdown 预览对照改造前后首屏。两种语言分别检查了桌面 900 CSS px 正文宽度、390 px 手机视口和浅色、深色模式。图像均成功解码，均有替代文字，页面无横向溢出。移动端约 358 CSS px 的正文宽度下，短动图末帧的 500 个插值点提示可辨认，精确数值可从示例 CSV 读取。预览使用本地分支内容。

## 素材与数据来源

| 素材 | 规格及来源 |
| --- | --- |
| [快速动图](media/plotdigitizer-quick-demo.gif) | 1,858,432 字节，1024×656，12 fps，178 帧，14.83 秒。由完整教程的同一份真实浏览器录屏剪辑，结尾引用 [真实流程截图](images/workflow-preview.webp)。 |
| [完整 GIF](media/plotdigitizer-demo.gif) · [MP4](media/plotdigitizer-demo.mp4) · [WebM](media/plotdigitizer-demo.webm) | 分别为 2,697,385、1,271,233、1,528,688 字节。完整录屏约 34 秒，MP4 和 WebM 为 1280×820。 |
| [横幅](images/readme-spectrum.svg) | 1200×240 SVG。复用原横幅的采样曲线，坐标来自 [提取结果 CSV](../public/examples/synthetic-spectrum-extracted.csv)。 |
| [流程三视图](images/workflow-preview.webp) | 1536×510 WebP，72,800 字节。图像使用真实应用画面，数据表来自合成光谱的导出。 |
| [数据追溯图](images/dataset-provenance.svg) | 760×384 SVG，2,229 字节。字段按 [导出规范](export-data.md) 和 [JSON Schema](dataset-v2.1.schema.json) 校对。 |
| [分享封面](images/social-preview.png) | 1280×640 PNG，61,238 字节，内容距边缘至少 60 px。左侧曲线取自 [参考 CSV](../public/examples/synthetic-spectrum-reference.csv) 的 201 个点，右侧是导出 CSV 中最接近 480、600、700 nm 的三行，X 显示两位小数，Y 显示三位小数。 |

短片用 Cirro 0.4.0 压缩真实操作间隔，再由 FFmpeg 9.0.2 生成共享调色板的 12 fps GIF。约 0–1.85 秒导入，1.85–5.22 秒标定 X = 400–800 nm、Y = 0–1.2 吸光度，5.22–6.94 秒在约 480 nm 处放置种子点，6.94–9.63 秒预览并确认候选点，9.63–12.33 秒选择插值点并导出 CSV。结尾把真实校准、追踪和导出并排展示，停留 2.50 秒。录屏导出的 CSV 含 500 行 `curve_interpolated` 记录，末帧提示采用同一口径。

## 实测与引用

| 项目 | 结果 |
| --- | --- |
| 文档链接 | 英文 24 处、中文 25 处本地相对路径及锚点通过。两版 README 各内嵌一张短 GIF。在线入口、发布页、公开校验文件和安装包入口均已检查。提交 Issue 的链接会进入 GitHub 登录页。 |
| 在线应用 | 生产网页通过 4 项 Playwright 测试，覆盖示例载入、窄窗口打开已完成的项目、双页 PDF、保存和重开项目、CSV 与 JSON 导出。 |
| Windows 发布资产 | 发布页及 SHA-256 文件均返回 HTTP 200。安装包返回 HTTP 206，读取到 Windows PE 文件头，总长 97,465,138 字节。公开 SHA-256 与本地安装包一致，产品版本为 2.1.0。已从解包目录在临时用户配置中启动桌面程序，双页 PDF 渲染和翻页通过。 |
| 本地测试 | Node.js 22.15.0、npm 10.9.2。`npm test` 通过 31 项单元测试和 6 项集成测试。`git diff --check` 通过。 |
| 合成基准 | `npm run benchmark` 在 Chromium 149.0.7827.55 运行成功并报告 50 个图表案例。48 张单曲线或异色交叉 PNG 的最低覆盖率为 98.01%，NRMSE 为 0.09–2.99%。同色交叉的覆盖率约 98.01%，NRMSE 22.91%。压缩 JPEG 的覆盖率 100%，NRMSE 37.95%。通过阈值应用于干净单曲线 PNG，交叉和压缩案例用于诊断。双语 README 采用[已有基准](../benchmarks/README.md)的报告口径，复跑结果在所展示的精度内一致。 |

**适用边界。** 基准使用已知标定和种子点的合成栅格图。真实论文图表、PDF 渲染、自动轴检测与种子点选择的准确率属于本次基准范围之外。示例数值由图像恢复和插值产生，应与源图及原始记录复核。

**验收范围。** 390 px 检查使用 Chromium 视口，覆盖窄屏布局与关键结果的可读性。本次 Windows 检查覆盖下载、校验与包内程序运行，完整安装和卸载向导尚未实测。本机未提供 Windows Sandbox。新 README 使用本地渲染验证，公开页面检查针对当前在线应用与现有正式发布资产。

## 仓库设置建议

| 项目 | 2026-12-09 核对值 | 发布建议 |
| --- | --- | --- |
| 名称 | `plot-digitizer` | 沿用当前名称和 URL。 |
| Description | `A local-first scientific plot digitizer for multi-page PDFs, curve reconstruction, and structured research datasets.` | `Local-first scientific plot digitizer: extract curves and scatter data from images and multi-page PDFs into traceable CSV, Excel and JSON datasets.` |
| Homepage | [在线试玩](https://yueqiandesedianzi.github.io/plot-digitizer/) | 继续使用在线试玩地址。 |
| Topics | `curve-tracing`、`data-extraction`、`electron`、`pdf`、`plot-digitizer`、`research-tools`、`scientific-data` | 在 7 个现有主题基础上添加 `graph-digitizer`、`curve-digitization`、`data-digitization`、`scientific-computing`。 |
| Social Preview | [封面 PNG](images/social-preview.png) 已随分支交付。 | 设置变更获授权后，可将 PNG 用作仓库的 Social Preview。[GitHub 分享封面规范](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/customizing-your-repositorys-social-media-preview) |

发布前基线取自 GitHub API。仓库有 1 颗 Star，Traffic API 的 14 个日桶为 2026-11-24 至 2026-12-07（UTC），返回 0 次访问、0 个独立访客。发布后可用相同口径记录 14 日数据。访问量和 Star 的变化会受发布、分享及其他因素共同影响。
