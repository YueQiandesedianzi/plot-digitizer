# PlotDigitizer — 科研曲线与图表数据提取工具

![从合成光谱提取的曲线及其数据组织方式](docs/images/readme-spectrum.svg)

**将科研图片与多页 PDF 中的曲线、散点恢复为可追溯、可复核的结构化数据。**

在本机完成坐标标定、人工取点、颜色辅助追踪与曲线插值。导出的 CSV、Excel（XLSX）和 JSON 保留来源页、图组、序列、坐标轴设置及质量标记。

[**立即在线试用**](https://yueqiandesedianzi.github.io/plot-digitizer/) · [Windows v2.1.0](https://github.com/YueQiandesedianzi/plot-digitizer/releases/tag/v2.1.0) · [快速开始](#从图表到数据) · [文档](QUICKSTART.md) · [English](README.md)

## 看一次光谱提取

**15 秒快速演示** · 导入合成光谱 → 对齐四个已知刻度 → 预览并确认追踪 → 导出数值

![实际操作录屏，展示载入合成光谱、标定坐标、确认颜色辅助追踪并导出数据](docs/media/plotdigitizer-quick-demo.gif)

[下载完整版 MP4（34 秒）](docs/media/plotdigitizer-demo.mp4?raw=true) · [完整动图](docs/media/plotdigitizer-demo.gif) · [原始 WebM](docs/media/plotdigitizer-demo.webm) · [照着做](QUICKSTART.md#合成吸收光谱示例)

在线版中，点击 **查看采集结果** 可打开已完成的示例。点击 **加载合成示例** 则从原图开始，按 X = 400–800 nm、Y = 0–1.2 吸光度标定，在约 480 nm 处放置追踪种子点。示例 CSV 中的 500 个点由插值生成，参考 CSV 来自合成光谱的生成函数。

[源图 PNG](public/examples/synthetic-spectrum.png) · [可重开的项目](public/examples/synthetic-spectrum.plotdigitizer) · [提取结果 CSV](public/examples/synthetic-spectrum-extracted.csv) · [参考数据 CSV](public/examples/synthetic-spectrum-reference.csv)

已知校准与种子点的合成测试中，48 张单曲线或异色交叉 PNG 的归一化误差最高为 2.99%。同色交叉和 JPEG 压缩的误差更高。[查看基准结果与适用范围](#合成基准)

## 适合哪些科研数据整理工作

- **多页 PDF 与多图。** 按来源页切换，在同一页为不同坐标轴建立独立图组。
- **可人工复核的采集。** 支持线性、对数和自定义公式坐标，颜色辅助追踪的候选点经预览确认后加入。
- **可追溯的数值数据。** 长表保留页码、图组、序列和质量标记，便于定位同一条曲线。保存项目可保留源文件、校准和采集状态，供再次打开核对。

适合整理应力–应变曲线、吸收光谱、热重曲线和松弛曲线。导出的数值是根据图像恢复的估计值，科研复核应结合源图和原始仪器记录。

## 选择使用方式

- **浏览器。** 在电脑上打开网页即可导入自己的图片或 PDF，也可以直接试用内置光谱。界面为简体中文。[打开网页](https://yueqiandesedianzi.github.io/plot-digitizer/)
- **Windows 10/11 x64。** 安装后可离线使用。下载上方示例文件，再点击 **打开项目** 载入。[v2.1.0 安装包](https://github.com/YueQiandesedianzi/plot-digitizer/releases/download/v2.1.0/PlotDigitizer.Setup.2.1.0.exe) · [SHA-256 校验文件](https://github.com/YueQiandesedianzi/plot-digitizer/releases/download/v2.1.0/plotdigitizer-v2.1.0-sha256.txt) · [发布说明](https://github.com/YueQiandesedianzi/plot-digitizer/releases/tag/v2.1.0)
- **从源码运行。** 使用 Node.js 22.x 和 npm 10 或更新版本。[开发命令](#开发与复现)

Windows 安装包未签名，SmartScreen 可能提示未知发布者。运行下列命令，将所得哈希与发布页的校验文件比对。

```powershell
Get-FileHash -Algorithm SHA256 .\PlotDigitizer.Setup.2.1.0.exe
```

## 从图表到数据

1. **导入并选图。** 支持 PNG、JPEG、WebP、GIF、BMP 和多页 PDF。PDF 在当前设备上逐页渲染为图像。同页有多张图时，点击 **新图** 分开管理。
2. **校准坐标。** 在 X、Y 轴各对齐两个已知刻度，输入对应数值，再点击 **确认校准 & 开始采集**。
3. **采集与复核。** 用 **单点采集** 记录散点或特征值。用 **曲线采集** 添加控制点，或在曲线上放置种子点后点击 **颜色补点**。检查候选点，再点击 **确认加入**。可用线性或三次样条插值生成整条曲线的采样值。
4. **保存与导出。** 点击 **保存项目** 保留源文件和校准。CSV、XLSX 与 JSON 可选择当前页或全部已采集页。跨页交付可用 ZIP 汇总勾选的数据和已保存的截图。

![合成光谱在坐标校准、颜色追踪与数值导出三个阶段的实际画面](docs/images/workflow-preview.webp)

使用前对照原图检查刻度、峰值、交叉处和端点。[详细快速开始](QUICKSTART.md)

## 选择导出格式

| 格式 | 内容与用途 |
| --- | --- |
| CSV、XLSX、JSON | v2.1 长表保留来源页、图组、序列、轴设置与质量标记。v2.2 源码中的 Excel 工作簿包含 `Data`、`Plots`、`Evidence`、`Project` 四张工作表。 |
| ZIP | 汇总选中的长表、逐图工作簿、已保存截图、PowerPoint 摘要、`manifest.json` 清单，v2.2 新增 `evidence/evidence_report.json`。 |
| `.plotdigitizer` | 包含源文件、校准和采集状态的可重开项目。打开时会校验内嵌源文件的 SHA-256。 |

可用 `page`、`plot_id` 和 `series_id` 回查数值。`data_type` 区分独立采集点 `point`、曲线控制点 `curve_control` 和生成的插值点 `curve_interpolated`。`quality_flags` 里的 `outside-calibration` 表示该点位于标定范围之外。v2.2 证据报告记录校准问题、点数及图组复核状态，质量标记区分手动点、控制点、插值点和自动追踪点，并提示低置信度风险；长表仍使用 v2.1 字段。v2.1.0 的 CSV 和 XLSX 仍可选择 `legacy-v2.0`。[导出字段](docs/export-data.md) · [JSON Schema](docs/dataset-v2.1.schema.json)

![从来源页、图组、序列追溯到结构化数据行](docs/images/dataset-provenance.svg)

## 校核精度与恢复工作

### 合成基准

用 50 张已知坐标校准和种子点的合成栅格图评估颜色辅助追踪，覆盖应力–应变、光谱、热重和对数时间松弛曲线。

| Chromium 149 报告的场景 | 覆盖率 | 归一化均方根误差（NRMSE） |
| --- | --- | --- |
| 48 张单曲线或异色交叉 PNG | ≥98.0% | 0.09–2.99% |
| 同色交叉 | ≥98.0% | 22.91% |
| 压缩 JPEG | ≥98.0% | 37.95% |

基准的适用范围是上述已知校准、已知种子点的合成图，PDF 渲染、轴检测、种子点选择与真实论文图表均在该范围之外。覆盖率高的追踪仍可能沿错曲线，量化分析前应检查提取结果。[方法、测试图与复现步骤](benchmarks/README.md)

### 数据处理与限制

图片和 PDF 在当前设备上处理。在线版最近一次未保存的恢复快照位于浏览器站点数据中。需要换设备或清理站点数据时，先保存 `.plotdigitizer`。分享项目文件会一并包含源图片或 PDF，请先确认其可分享范围。

低对比度、同色或重叠曲线、JPEG 压缩和误校准均可能带来误差。训练模型或报告科研结论前，请核对校准结果和源图曲线。

## 开发与复现

使用 Node.js 22.x 和 npm 10 或更新版本。从仓库根目录运行 `npm ci` 和 `npm run dev`，打开 Vite 输出的地址。[完整源码启动与构建](README.md#development)

复现合成基准可运行 `npx playwright install chromium` 和 `npm run benchmark`。[测试及输出说明](benchmarks/README.md)

## 反馈与开发

反馈时请附上版本、操作系统或浏览器、复现步骤与预期和实际结果。涉及提取的问题可补充页码、坐标轴设置和可分享的原图或合成示例。[GitHub Issues](https://github.com/YueQiandesedianzi/plot-digitizer/issues/new) · [更新记录](CHANGELOG.md)

## 许可证

[MIT](LICENSE)。如果它对你的科研有帮助，欢迎 Star 或分享一个可复现的示例。
