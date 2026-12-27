export interface PatentItem {
  authors: string;
  title: string;
  number: string;
}

export interface PublicationItem {
  authors: string;
  title: string;
  venue: string;
  year: string;
}

export const selectedPatents: PatentItem[] = [
  {
    authors: "Jianfei Cao",
    title: "Wireless Communication Method and Wireless Communication",
    number: "201611062917.X",
  },
  {
    authors: "Jianfei Cao",
    title: "Electronic Device and Communication Method",
    number: "201611054719.9",
  },
  {
    authors: "Peiyao Zhao, Zhaocheng Wang, Jianfei Cao",
    title: "Wireless Communication Method and Wireless Communication Device",
    number: "201710218868.2",
  },
  {
    authors: "Xudong Zhu, Zhaocheng Wang, Jianfei Cao",
    title: "Apparatus and Method for Multi-User Spatial Modulation",
    number: "201610934492.0",
  },
];

export const selectedPublications: PublicationItem[] = [
  {
    authors: "Wendong Liu, Zhaocheng Wang, Jianfei Cao, Sheng Chen, Lajos Hanzo",
    title:
      "Partially-Activated Conjugate Beamforming for LoS Massive MIMO Communications",
    venue: "IEEE Access",
    year: "2018",
  },
  {
    authors: "Xudong Zhu, Zhaocheng Wang, Jianfei Cao",
    title: "NOMA-Based Spatial Modulation",
    venue: "IEEE Access",
    year: "2017",
  },
  {
    authors: "Jianfei Cao, Zhangdui Zhong, Bo Ai",
    title:
      "Asymptotic Outage Probability Based Cooperative Regions for Decode-and-Forward Relaying Protocols",
    venue: "IEICE Trans. on Communications, vol. E96-B, no. 1",
    year: "2013",
  },
  {
    authors: "Jianfei Cao, Lie-liang Yang, Zhangdui Zhong",
    title:
      "Performance Analysis of Multihop Wireless Links over Generalized-K Fading Channels",
    venue: "IEEE Trans. on Vehicular Technology, vol. 61, no. 5, pp. 1590–1598",
    year: "2012",
  },
];
