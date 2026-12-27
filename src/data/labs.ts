export interface LabItem {
  slug: string;
  titleZh: string;
  titleEn: string;
  subtitleZh: string;
  subtitleEn: string;
  descriptionZh: string;
  descriptionEn: string;
  tags: string[];
  year: string;
  relatedArticleSlug?: string;
}

export const labs: LabItem[] = [
  {
    slug: "superimposed-pilot",
    titleZh: "Superimposed Pilot 交互示波器",
    titleEn: "Superimposed Pilot Bench",
    subtitleZh: "把导频叠进数据符号里的 6G 物理层信号链仿真",
    subtitleEn: "Interactive 6G PHY signal chain for superimposed pilots & data",
    descriptionZh:
      "从时频资源格、复平面向量叠加、互相关去噪到实时 SNR/功率占比（α）权衡曲线，直观对比传统正交 TDM 导频与叠加导频的频谱效率与信道估计误差。",
    descriptionEn:
      "Walk through the time-frequency resource grid, IQ vector superposition, correlation estimation, and live SNR vs. pilot power ratio (α) trade-off curves comparing TDM and superimposed pilots.",
    tags: ["6G", "DMRS", "PHY Simulation", "Interactive"],
    year: "2026",
    relatedArticleSlug: "superimposed-dmrs-6g",
  },
];
