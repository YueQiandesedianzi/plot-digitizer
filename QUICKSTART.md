# PlotDigitizer 快速开始

[在线体验](https://yueqiandesedianzi.github.io/plot-digitizer/) · [项目介绍](README.zh-CN.md) · [数据格式](docs/export-data.md)

## 选择启动方式

- **在线体验。** 在浏览器中打开网页，可直接导入自己的文件或选用内置示例。[浏览器版](https://yueqiandesedianzi.github.io/plot-digitizer/)
- **Windows 安装包。** 在 [GitHub Releases](https://github.com/YueQiandesedianzi/plot-digitizer/releases/latest) 下载安装包。安装包尚未签名，可使用发布页中的 SHA-256 校验文件完整性。本文操作以当前源码为准，安装包的功能以该版本的发布说明为准。
- **从源码运行。** 使用 Node.js 22.x、npm 10 或更新版本按下方命令启动。应用在本机处理文件，PDF worker 随应用打包。

### 从源码启动

```bash
git clone https://github.com/YueQiandesedianzi/plot-digitizer.git
cd plot-digitizer
npm ci
npm run dev
```

打开终端中显示的 Vite 地址。要在 Windows 上运行本地构建的桌面版，执行以下命令。

```bash
npm run build
npm run electron:dev
```

## 合成吸收光谱示例

在线版中选择**查看采集结果**可打开已完成的示例。也可下载 `.plotdigitizer` 文件，在应用中点击**打开项目**。[示例项目](public/examples/synthetic-spectrum.plotdigitizer)

1. 在浏览器空白工作区点击**加载合成示例**，或下载[合成光谱 PNG](public/examples/synthetic-spectrum.png)后选择**导入图片/PDF**。
2. X、Y 两轴均选择 **LINEAR**。拖动校准线对齐四个边界刻度，然后在右栏输入刻度值。轴标题可填写 `Wavelength (nm)` 和 `Absorbance`。

   | 校准线 | 图中位置 | 刻度值 |
   | --- | --- | --- |
   | X1 | 左边界 | 400 |
   | X2 | 右边界 | 800 |
   | Y1 | 底边界 | 0 |
   | Y2 | 顶边界 | 1.2 |

3. 点击**确认校准 & 开始采集**。选**曲线采集**，在第一个峰的左肩双击取种子点，波长约 480 nm，吸光度约 0.70。点击**颜色补点**后检查候选点是否贴合曲线，再选**确认加入**。也可以在各峰顶、谷底和端点手动双击补点。
4. 点击**保存项目**保存源图和操作结果。点击**导出**，选择**整条曲线插值点**和 **CSV**，再点**导出文件**。检查 `data_type`、`x_value` 和 `y_value`。参考 CSV 的 `x` 对应波长，`y` 对应吸光度。比较时可对齐相同的 X 值或在参考曲线上插值。[提取结果 CSV](public/examples/synthetic-spectrum-extracted.csv) · [参考数据 CSV](public/examples/synthetic-spectrum-reference.csv)

## 处理多页 PDF

1. **导入图片/PDF**后，用顶栏页码切换页面。支持 PNG、JPEG、WebP、GIF、BMP 和多页 PDF。
2. 一个页面有多张图时，在采集面板点**新图**，为每个图独立校准。需要校准辅助时选**框选识别**，再手动比对并调整四条校准线。可用线性、对数/自然对数或公式坐标。
3. 用**单点采集**记录散点或特征值，用**曲线采集**添加控制点。每条曲线至少需要两个控制点才能生成插值。**截图**将当前图的截图保存在项目里，供 ZIP 导出使用。
4. 单独导出文件前，在确认窗口核对页面、图、曲线和数据范围。需要同时交付所有页面的数据、已保存的截图、PowerPoint 摘要和 `manifest.json` 时，点**打包导出全部页数据 + 截图**生成 ZIP。

## 核对数据

- 校准跨度不足、端点相同、对数真实值非正或自定义公式非法或非单调时，应用会阻止采集和导出。范围外的数值可以外推，并标记为 `outside-calibration`。
- `point` 和 `curve_control` 记录采集或确认的点。`curve_interpolated` 记录插值生成的估计值。用于科研分析前，请按原图核对几处刻度与曲线特征。[数据字段与 ZIP 目录](docs/export-data.md)
