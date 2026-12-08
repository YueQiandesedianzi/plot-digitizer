# <img src="docs/images/readme-spectrum.svg" width="100%" alt="PlotDigitizer">

**把科研图表转化为可复核的结构化数据。**

从图片和多页 PDF 中提取曲线、散点和特征值。每张图可独立校准，v2.1 长表保留页码、图表、曲线、坐标轴设置与质量标记，便于复核和后续分析。图片和 PDF 在当前设备上处理。

[**在线试玩**](https://yueqiandesedianzi.github.io/plot-digitizer/) · [Windows v2.1.0](https://github.com/YueQiandesedianzi/plot-digitizer/releases/tag/v2.1.0) · [34 秒演示](#看一次光谱提取) · [English](README.md)

## 看一次光谱提取

![合成光谱的坐标校准、颜色追踪和数值导出画面](docs/images/workflow-preview.webp)

[**播放 34 秒视频（MP4）**](docs/media/plotdigitizer-demo.mp4?raw=true) · [照着做](QUICKSTART.md#合成吸收光谱示例)

<details open>
<summary><strong>34 秒操作动图</strong> · 导入原图 → 校准 → 追踪 → 导出</summary>

![在 PlotDigitizer 中加载合成光谱、校准坐标、追踪曲线并导出 CSV 的操作演示](docs/media/plotdigitizer-demo.gif)

[WebM 原始视频文件](docs/media/plotdigitizer-demo.webm)

</details>

在在线试玩中，点**查看采集结果**检查已校准的曲线，或点**加载合成示例**从原图开始。示例 CSV 有 **500 个插值点**。复核时可将参考曲线插值到相同波长，再比较提取数值。

[源图 PNG](public/examples/synthetic-spectrum.png) · [示例项目](public/examples/synthetic-spectrum.plotdigitizer) · [提取结果 CSV](public/examples/synthetic-spectrum-extracted.csv) · [参考数据 CSV](public/examples/synthetic-spectrum-reference.csv)

## 选择使用方式

- **浏览器。** 在电脑上打开在线版即可导入自己的图片或 PDF，也可以直接试用内置光谱。[打开网页](https://yueqiandesedianzi.github.io/plot-digitizer/)
- **Windows 10/11 x64。** 安装后可离线使用。可下载上方的示例项目，点击**打开项目**载入。[下载安装包](https://github.com/YueQiandesedianzi/plot-digitizer/releases/download/v2.1.0/PlotDigitizer.Setup.2.1.0.exe) · [SHA-256 校验文件](https://github.com/YueQiandesedianzi/plot-digitizer/releases/download/v2.1.0/plotdigitizer-v2.1.0-sha256.txt)
- **从源码。** 使用 Node.js 22.x 和 npm 10 或更新版本，运行 `npm ci` 和 `npm run dev`。[源码启动和桌面构建](QUICKSTART.md#从源码启动)

Windows 安装包未签名，SmartScreen 可能提示未知发布者。运行 `Get-FileHash -Algorithm SHA256 .\PlotDigitizer.Setup.2.1.0.exe`，可与发布页上的哈希核对。

## 从图表到数据

1. **导入并选图。** 支持 PNG、JPEG、WebP、GIF、BMP 和多页 PDF。PDF 在本地逐页渲染为图像。同页有多张图时，点击**新图**分开管理。
2. **校准坐标。** 在 X、Y 轴各对齐两个已知刻度，输入对应数值，再点击**确认校准 & 开始采集**。可使用线性、对数或公式坐标。
3. **采集与追踪。** 用**单点采集**记录散点或特征值。用**曲线采集**添加控制点，或先在目标曲线上放置一个种子点，再点**颜色补点**。确认候选点贴合曲线后加入，可用线性或三次样条插值生成整条曲线的采样值。
4. **保存与导出。** 点击**保存项目**保留可复查的源图和校准。单文件导出可选当前页或全部已采集页，按需取消勾选图、曲线或数据点。需要跨页交付时使用 ZIP 数据包。

## 选择导出格式

CSV、XLSX 和 JSON 默认使用 v2.1 长表。已有旧版流程可在导出 CSV 或 XLSX 时选择 `legacy-v2.0`。

| 格式 | 适合用途 |
| --- | --- |
| CSV | 导入 Origin、R、Python 或其他表格工具。按 `page`、`plot_id` 和 `series_id` 分组可找回同一图、同一曲线的数据。 |
| XLSX | 在 Excel 中查看数值、逐图校准信息和项目摘要，分别位于 `Data`、`Plots`、`Project` 工作表。 |
| JSON | 交给脚本或数据处理流程。`records` 里的 `x_value` 和 `y_value` 是数值。 |
| ZIP | 汇总各页勾选的内容。包含长表、逐图工作簿、已保存的截图、PowerPoint 摘要和 `manifest.json` 清单。 |
| `.plotdigitizer` | 继续采集或交给同事复核。项目文件内含原始图片或 PDF、校准和采集状态，打开时会校验内嵌源文件。 |

`data_type` 区分独立采集点 `point`、曲线控制点 `curve_control` 与插值生成点 `curve_interpolated`。校准范围外的点带有 `outside-calibration` 标记。复核原始采集时可筛选前两种数据类型，绘制重建曲线时可用插值点。[导出字段](docs/export-data.md) · [JSON Schema](docs/dataset-v2.1.schema.json)

## 校核精度与恢复工作

- **校核提取结果。** 对照原图复查刻度、峰值和端点，尤其留意同色交叉、低对比度和压缩图像。50 张合成图的基准中，48 张单曲线或异色交叉 PNG 的覆盖率至少为 **98.0%**，归一化均方根误差最高为 **2.99%**。同色交叉和压缩 JPEG 的误差更高。基准采用已知校准和种子点。[基准方法和结果](benchmarks/README.md)
- **保留可复查的项目。** 网页版最近一次未保存的恢复快照存放在当前浏览器的站点数据中。换设备或清理站点数据前，先把工作保存为 `.plotdigitizer` 文件。分享该文件时会一并包含原始图片或 PDF。

## 反馈与开发

反馈问题时，请附上版本、操作系统或浏览器、复现步骤及预期与实际结果。提取问题可补充页码、坐标轴设置和可分享的示例图。[GitHub Issues](https://github.com/YueQiandesedianzi/plot-digitizer/issues) · [检查、构建与部署命令](README.md#development)

## 许可证

[MIT](LICENSE)
