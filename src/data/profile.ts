export const profile = {
  nameZh: "曹建飞",
  nameEn: "Jianfei (Jeffrey) Cao",
  shortName: "Jeffrey Cao",
  handle: "6GR",
  email: "mch1559@gmail.com",
  github: "https://github.com/mch1559",
  // Replace with exact LinkedIn vanity URL if different
  linkedin: "https://www.linkedin.com/in/jeffrey-cao-3gpp",
  siteUrl: "https://mch1559.github.io",
  cvPdfPath: "/Jeffrey_Cao_CV.pdf",
  avatar: "/images/avatar.webp",
  stats: {
    patents: "200+",
    contributions: "100+",
    years: "14+",
    seps: "10+",
    papers: "13",
    citations: "120+",
  },
  focusAreas: [
    {
      titleZh: "6G 宽带与叠加参考信号",
      titleEn: "6G Wideband & Superimposed DMRS",
      descZh: "Rel-20 400 MHz 宽带 DMRS、Superimposed DMRS 与低开销信道估计。",
      descEn:
        "Rel-20 400 MHz wideband DMRS, Superimposed DMRS, and low-overhead channel estimation.",
      tag: "Rel-20 / 6GR",
    },
    {
      titleZh: "AI/ML 原生空口",
      titleEn: "AI/ML-Native Air Interface",
      descZh: "波束预测、CSI 压缩、持续学习与生命周期管理（LCM）。",
      descEn:
        "Beam prediction, CSI compression, continual learning, and lifecycle management (LCM).",
      tag: "Rel-18–20",
    },
    {
      titleZh: "5G-A / 6G 大规模 MIMO",
      titleEn: "5G-A & 6G Massive MIMO",
      descZh: "多 TRP 协作、统一 TCI 框架、两阶段 MU-MIMO 与高频段波束管理。",
      descEn:
        "Multi-TRP, unified TCI framework, two-stage MU-MIMO, and mmWave beam management.",
      tag: "3GPP RAN1",
    },
  ],
  giscus: {
    repo: "mch1559/mch1559.github.io",
    repoId: "", // Populate via https://giscus.app after enabling Discussions
    category: "Announcements",
    categoryId: "", // Populate via https://giscus.app after enabling Discussions
  },
} as const;
