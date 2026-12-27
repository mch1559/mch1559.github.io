export interface EducationItem {
  period: string;
  schoolZh: string;
  schoolEn: string;
  degreeZh: string;
  degreeEn: string;
  majorZh: string;
  majorEn: string;
}

export const education: EducationItem[] = [
  {
    period: "2006.09 — 2012.07",
    schoolZh: "北京交通大学",
    schoolEn: "Beijing Jiaotong University",
    degreeZh: "博士学位",
    degreeEn: "Ph.D.",
    majorZh: "通信与信息系统",
    majorEn: "Communication & Information Systems",
  },
  {
    period: "2009.09 — 2010.10",
    schoolZh: "英国南安普敦大学",
    schoolEn: "University of Southampton, UK",
    degreeZh: "联合培养博士",
    degreeEn: "Joint Ph.D. Researcher",
    majorZh: "无线通信",
    majorEn: "Wireless Communications",
  },
  {
    period: "2002.09 — 2006.06",
    schoolZh: "湖南大学",
    schoolEn: "Hunan University",
    degreeZh: "学士学位",
    degreeEn: "B.Eng.",
    majorZh: "电子信息工程",
    majorEn: "Electronic and Information Engineering",
  },
];

export interface SkillGroup {
  nameZh: string;
  nameEn: string;
  detailZh: string;
  detailEn: string;
}

export const skills: SkillGroup[] = [
  {
    nameZh: "3GPP 标准化",
    nameEn: "3GPP Standardization",
    detailZh: "精通 NR 物理层与高层协议栈（3GPP TS 38.21x、38.321、38.331），覆盖 Rel-15 至 Rel-20（6GR）。",
    detailEn:
      "Deep expertise in NR physical and higher-layer specifications (3GPP TS 38.21x, 38.321, 38.331) across Rel-15 through Rel-20 (6GR).",
  },
  {
    nameZh: "无线算法设计",
    nameEn: "Wireless Algorithm Design",
    detailZh: "上下行 MU-MIMO 调度（如 max-SLNR / max-SINR 准则）、波束管理、CSI 反馈与 AI/ML 空口建模。",
    detailEn:
      "UL/DL MU-MIMO scheduling (e.g., max-SLNR / max-SINR schedulers), beam management, CSI feedback, and AI/ML air-interface modeling.",
  },
  {
    nameZh: "系统级与链路级仿真",
    nameEn: "Simulation & Evaluation",
    detailZh: "基于 C/C++ 与 MATLAB 的 LTE/NR 系统级仿真（SLS）与链路级仿真（LLS）平台开发与性能评估。",
    detailEn:
      "C/MATLAB-based LTE and NR system-level simulation (SLS) and link-level simulation (LLS) design and performance evaluation.",
  },
];
