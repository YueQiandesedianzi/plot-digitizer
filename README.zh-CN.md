# PlotDigitizer

**把科研图表转化为可复核的结构化数据。**

从图片和多页 PDF 中提取曲线与散点。导出的每行数据保留页码、所属图和曲线、坐标轴设置与质量标记，方便回查。源文件在本机处理。

[**在线体验**](https://yueqiandesedianzi.github.io/plot-digitizer/) · [下载 Windows 安装包](https://github.com/YueQiandesedianzi/plot-digitizer/releases/latest) · [快速开始](QUICKSTART.md) · [English](README.md)

## 试做一次光谱提取

![PlotDigitizer 中描出的合成吸收光谱曲线](docs/images/synthetic-spectrum-workbench.png)

打开网页后，点**查看采集结果**检查示例的校准和曲线，或点**加载合成示例**从原图开始。示例导出含 500 个插值点，可与生成光谱时的已知数值比对。[操作步骤](QUICKSTART.md#合成吸收光谱示例)

[源图 PNG](public/examples/synthetic-spectrum.png) · [示例项目](public/examples/synthetic-spectrum.plotdigitizer) · [提取结果 CSV](public/examples/synthetic-spectrum-extracted.csv) · [参考数据 CSV](public/examples/synthetic-spectrum-reference.csv)

## 开始使用

- **Windows 10/11 x64。** 从 [GitHub Releases](https://github.com/YueQiandesedianzi/plot-digitizer/releases/latest) 下载已发布的安装包。安装包尚未签名，可按发布页提供的 SHA-256 校验文件完整性。此处功能和示例基于当前源码，安装包功能以对应的发布说明为准。
- **本地源码。** 使用 Node.js 22.x 和 npm 10 或更新版本，运行 `npm ci` 和 `npm run dev`。打开 Vite 输出的本地地址。[源码启动和桌面构建](QUICKSTART.md#从源码启动)

## 提取与导出

1. 导入 PNG、JPEG、WebP、GIF、BMP 或 PDF，并选定要采集的页面。
2. 将校准线对齐已知刻度，分别给每个图设置线性、对数或公式坐标。
3. 采集离散点或曲线控制点。颜色补点需要先在目标曲线上选一个种子点，检查预览后再确认加入。整条曲线可通过线性或三次样条插值重建。
4. 保存自包含的 `.plotdigitizer` 项目文件留待复核。项目文件封装源文件并用 SHA-256 校验，应用还可通过 IndexedDB 恢复本地快照。
5. 选择要导出的页面、图和曲线。分析前，按原图刻度、峰值或端点复核校准与提取值。曲线交叉、低对比度或严重压缩的图像可能需要人工修正。

[v2.1 数据格式](docs/export-data.md)分别记录单点（`point`）、曲线控制点（`curve_control`）和插值生成点（`curve_interpolated`）。校准范围外的点标记为 `outside-calibration`。支持长表 CSV、JSON 和 Excel。ZIP 数据包还可包含逐图工作簿、已保存的截图、PPT 摘要和清单。

## 复现实验与开发

[合成曲线基准测试](benchmarks/README.md)使用已知原始数值评估颜色辅助追踪。安装依赖和 Playwright Chromium 后，运行 `npm run benchmark`。[检查、构建与部署命令](README.md#development)

## 许可证

[MIT](LICENSE)
