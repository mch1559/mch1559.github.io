export interface ExperienceProject {
  titleZh: string;
  titleEn: string;
  period: string;
  bulletsZh: string[];
  bulletsEn: string[];
}

export interface ExperienceItem {
  companyZh: string;
  companyEn: string;
  roleZh: string;
  roleEn: string;
  periodZh: string;
  periodEn: string;
  locationZh: string;
  locationEn: string;
  summaryZh: string;
  summaryEn: string;
  projects: ExperienceProject[];
}

export const experiences: ExperienceItem[] = [
  {
    companyZh: "OPPO 研究院（北京）",
    companyEn: "OPPO Beijing Telecom Co., Ltd",
    roleZh: "高级通信标准化研究员 · 3GPP RAN1 代表",
    roleEn: "Senior Communication Standardization Researcher · 3GPP RAN1 Delegate",
    periodZh: "2021.12 — 至今",
    periodEn: "Dec 2021 — Present",
    locationZh: "北京",
    locationEn: "Beijing",
    summaryZh:
      "代表 OPPO 参与 3GPP RAN1 标准化会议，负责 Rel-18/19（5G-A）与 Rel-20（6GR）的 MIMO 及 AI/ML 课题研究与全球团队对齐；任职期间提交 40+ 篇 3GPP RAN1 提案，申请发明专利 100+ 件。",
    summaryEn:
      "Represent OPPO at 3GPP RAN1 across MIMO and AI/ML study items in Rel-18/19 (5G-A) and Rel-20 (6GR). Coordinate internal research strategy and global standardization alignment; authored 40+ 3GPP RAN1 contributions and filed 100+ invention patents during tenure.",
    projects: [
      {
        titleZh: "Rel-20 / 6GR MIMO 与 AI/ML",
        titleEn: "Rel-20 / 6GR MIMO & AI/ML",
        period: "2025 — 2026",
        bulletsZh: [
          "研究 AI/ML 持续学习机制（Agentic CL、主动式持续学习、网络侧模型与时间线匹配）及生命周期管理（数据采集、模型运行指示）。",
          "研究面向 6G 的 400 MHz 宽带 DMRS（手风琴式图样、锚点/扫描设计、滑动窗、自适应密度与 FD-OCC）以及双射频链 400 MHz 运行机制（SSB 测量、PT-RS 设计）。",
          "探索预测性调度机制（基于 UCI 的预测性 BSR、软缓存状态报告与显式 BSR）。",
        ],
        bulletsEn: [
          "Research AI/ML continual learning (agentic CL, proactive CL, NW-side model, matched timeline) and AI/ML lifecycle management (data collection, model operation indication).",
          "Investigate 400 MHz wideband DMRS for 6G (accordion pattern, anchor/sweeping design, sliding window, adaptive density and FD-OCC) and dual RF chain operations (SSB measurement, PT-RS design).",
          "Research predictive scheduling (predictive BSR with UCI format, soft buffer status report, explicit BSR).",
        ],
      },
      {
        titleZh: "Rel-19 NR MIMO 增强",
        titleEn: "Rel-19 NR MIMO Enhancement",
        period: "2024 — 2025",
        bulletsZh: [
          "研究早期 CSI 获取与增强型统一 TCI 框架，设计两阶段 MU-MIMO PDCCH 以提升调度灵活性。",
          "研究 DMRS 开销降低（图样设计、监测与训练）以及 Superimposed DMRS / Pilot 关键机制（功率配比、速率匹配、性能监测）。",
        ],
        bulletsEn: [
          "Studied early CSI acquisition and enhanced TCI framework; designed two-stage MU-MIMO PDCCH for improved scheduling flexibility.",
          "Researched DMRS overhead reduction (pattern design, monitoring, training) and Superimposed DMRS / Pilot mechanisms (power ratio, rate matching, performance monitoring).",
        ],
      },
      {
        titleZh: "Rel-18/19 NR MIMO 与 AI/ML 空口",
        titleEn: "Rel-18/19 NR MIMO & AI/ML Air Interface",
        period: "2022 — 2024",
        bulletsZh: [
          "研究多 TRP 增强技术（波束失败恢复、统一 TCI 框架、sTRP/mTRP 动态切换、TRP 级定时提前）。",
          "设计 AI/ML 赋能的波束管理（时/频域波束预测、L1-SINR 波束上报、小区间波束管理）、移动性预测（时空移动性预测、LTM 事件预测）以及基于 JSCC 的波束上报压缩与 CSI 预测一致性。",
        ],
        bulletsEn: [
          "Studied multi-TRP enhancements (beam failure recovery, unified TCI framework, sTRP/mTRP dynamic switching, TRP-specific TA).",
          "Designed AI/ML-enabled beam management (time/frequency domain beam prediction, L1-SINR reporting, inter-cell BM), mobility prediction (spatial/temporal mobility and LTM event prediction), and JSCC beam reporting compression with CSI prediction consistency.",
        ],
      },
    ],
  },
  {
    companyZh: "索尼（中国）研究院",
    companyEn: "Sony China Research Lab.",
    roleZh: "首席工程师 · Sony 3GPP 本地负责人",
    roleEn: "Principal Engineer · Sony's 3GPP Local Lead",
    periodZh: "2016.04 — 2021.12",
    periodEn: "Apr 2016 — Dec 2021",
    locationZh: "北京",
    locationEn: "Beijing",
    summaryZh:
      "全面统筹索尼北京研究院的 3GPP 标准化活动，涵盖 MIMO、52.6–71 GHz 高频段、NTN 与 Sidelink；作为 RAN1 代表撰写 60+ 篇提案，申请 100+ 件 MIMO 相关专利并主导与清华大学、北京邮电大学的产学研联合研究。",
    summaryEn:
      "Led 3GPP standardization activities at Sony Beijing Lab across MIMO, 52.6–71 GHz, NTN, and sidelink. Attended 3GPP RAN1 as delegate, authored 60+ RAN1 contributions, filed 100+ MIMO patents, and managed co-research with Tsinghua University and BUPT.",
    projects: [
      {
        titleZh: "Sony 3GPP 本地负责人",
        titleEn: "Sony's 3GPP Local Lead",
        period: "2018.04 — 2021.12",
        bulletsZh: [
          "统筹索尼北京实验室 3GPP 标准化方向（MIMO、52.6–71 GHz、NTN 与 Sidelink），组织技术研讨、跟踪进展并制定提案策略。",
        ],
        bulletsEn: [
          "Managed 3GPP activities in Sony Beijing Lab (MIMO, 52.6–71 GHz, NTN, sidelink); coordinated technical discussions, analyzed standard progress, and formulated standardization strategy.",
        ],
      },
      {
        titleZh: "Rel.15/16/17 NR MIMO 标准化",
        titleEn: "Rel.15/16/17 NR MIMO Standardization",
        period: "2016.05 — 2021.12",
        bulletsZh: [
          "自 2021 年 8 月起任 Sony MIMO Topic Lead，协调 Rel.17 RAN1 与 Rel.18 RANP 标准化输出。",
          "申请 5G MIMO 专利 100+ 件（含波束管理专利族 30+ 件）；主导与清华大学、北京邮电大学合作项目，产出专利 60+ 件。",
        ],
        bulletsEn: [
          "Served as Sony Topic Lead (from Aug 2021) coordinating MIMO research and 3GPP inputs for Rel.17 RAN1 and Rel.18 RANP.",
          "Filed 100+ MIMO inventions (including 30+ beam management patent portfolio) and led co-research with Tsinghua University and BUPT yielding 60+ patents.",
        ],
      },
      {
        titleZh: "Rel.17 NR 52.6–71 GHz 高频段研究",
        titleEn: "Rel.17 NR 52.6–71 GHz",
        period: "2019.12 — 2021.08",
        bulletsZh: [
          "担任 Sony 52.6–71 GHz Topic Lead，研究大子载波间隔（480 kHz / 960 kHz）下的波束管理并向 RAN1 提交提案。",
        ],
        bulletsEn: [
          "Served as Sony Topic Lead for Rel.17 52.6–71 GHz SI/WI; investigated beam management for high SCS (480 kHz and 960 kHz) and contributed to RAN1.",
        ],
      },
    ],
  },
  {
    companyZh: "三星电子（中国）研究院",
    companyEn: "Samsung Research Center-Beijing",
    roleZh: "高级工程师",
    roleEn: "Senior Engineer",
    periodZh: "2014.05 — 2016.04",
    periodEn: "May 2014 — Apr 2016",
    locationZh: "北京",
    locationEn: "Beijing",
    summaryZh:
      "聚焦 LTE FD-MIMO 预编码与多用户调度算法设计，以及 Cloud-RAN 架构下的多小区串行干扰消除（Multi-Cell SIC）接收机与系统级仿真评估。",
    summaryEn:
      "Focused on LTE FD-MIMO precoding, MU-MIMO scheduling algorithms, and Cloud-RAN Multi-Cell SIC receiver design with system-level evaluation.",
    projects: [
      {
        titleZh: "LTE FD-MIMO 与 Multi-Cell SIC 接收机",
        titleEn: "LTE FD-MIMO & Multi-Cell SIC Rx",
        period: "2014.05 — 2016.04",
        bulletsZh: [
          "基于 Precoded CSI-RS（Class B）与 Kronecker 积设计垂直/水平维 PMI 反馈、波束赋形与低复杂度 MU-MIMO 调度算法，并完成系统级性能对比。",
          "在上行 Cloud-RAN 框架下设计 SIC-aware 调度器、链路自适应算法与多小区 SIC 接收机，完成 SLS 评估并输出产品线报告。",
        ],
        bulletsEn: [
          "Designed MU-MIMO scheduling (including legacy UEs) using precoded CSI-RS (Class B) and Kronecker-product vertical/horizontal PMI feedback; evaluated Class A vs. Class B FD-MIMO performance via SLS.",
          "Within Cloud-RAN, designed SIC-aware scheduler, link adaptation, and Multi-Cell SIC receiver with system-level performance evaluation.",
        ],
      },
    ],
  },
  {
    companyZh: "NEC（中国）研究院",
    companyEn: "NEC China Research Lab.",
    roleZh: "研究员",
    roleEn: "Researcher",
    periodZh: "2012.07 — 2014.04",
    periodEn: "Jul 2012 — Apr 2014",
    locationZh: "北京",
    locationEn: "Beijing",
    summaryZh:
      "研究基于 Cloud-RAN 基带池（BBU Pool）的无线基站协作算法，包括负载均衡与干扰对齐（Interference Alignment）预编码技术。",
    summaryEn:
      "Researched Cloud-RAN base station algorithms for BBU pool deployments, including load balancing and interference alignment precoding.",
    projects: [],
  },
];
