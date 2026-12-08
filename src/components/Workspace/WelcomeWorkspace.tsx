import { ArrowRight, Download, FileUp, FolderOpen, LineChart, ShieldCheck } from 'lucide-react';
import './welcome-workspace.css';

const exampleAssets = `${import.meta.env.BASE_URL}examples/`;

interface WelcomeWorkspaceProps {
  disabled: boolean;
  onImport: () => void;
  onLoadImage: () => void;
  onOpenExample: () => void;
}

export function WelcomeWorkspace({
  disabled,
  onImport,
  onLoadImage,
  onOpenExample
}: WelcomeWorkspaceProps) {
  return (
    <main className="welcome-workspace" aria-labelledby="welcome-heading">
      <div className="welcome-workspace__layout">
        <div className="welcome-workspace__intro">
          <p className="welcome-workspace__privacy">
            <ShieldCheck size={17} aria-hidden="true" />
            文件在当前设备中处理
          </p>
          <h2 id="welcome-heading">
            把科研图表转成<span>结构化数据</span>
          </h2>
          <p className="welcome-workspace__description">
            在同一份多页 PDF 中校准坐标、采集曲线，并导出保留页码和质量标记的数据集。
          </p>
          <div className="welcome-workspace__actions">
            <button type="button" className="welcome-workspace__primary" onClick={onImport} disabled={disabled}>
              <FileUp size={18} aria-hidden="true" />
              导入图片或 PDF
            </button>
            <button type="button" className="welcome-workspace__secondary" onClick={onLoadImage} disabled={disabled}>
              加载合成示例
              <ArrowRight size={17} aria-hidden="true" />
            </button>
          </div>
          <p className="welcome-workspace__formats">支持 PDF、PNG、JPEG、WebP、GIF 和 BMP</p>
        </div>

        <section className="welcome-example" aria-labelledby="example-heading">
          <div className="welcome-example__heading">
            <div className="welcome-example__icon"><LineChart size={20} aria-hidden="true" /></div>
            <div>
              <h3 id="example-heading">合成吸收光谱</h3>
              <p>400–800 nm · 合成数据</p>
            </div>
          </div>
          <img
            className="welcome-example__chart"
            src={`${exampleAssets}synthetic-spectrum.png`}
            alt="400 至 800 纳米的合成吸收光谱原图，带有三个吸收峰"
            width={640}
            height={400}
          />
          <div className="welcome-example__actions">
            <button type="button" onClick={onOpenExample} disabled={disabled}>
              <FolderOpen size={16} aria-hidden="true" />
              查看采集结果
            </button>
            <a href={`${exampleAssets}synthetic-spectrum-extracted.csv`} download>
              <Download size={16} aria-hidden="true" />
              下载结果 CSV
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
