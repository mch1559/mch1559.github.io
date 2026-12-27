import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const root = path.resolve(import.meta.dirname, "..");
const avatarPath = path.join(root, "public/images/avatar.jpg");
const avatarB64 = fs.readFileSync(avatarPath).toString("base64");

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>Jianfei (Jeffrey) Cao — Curriculum Vitae</title>
<style>
  @page {
    size: A4;
    margin: 13mm 15mm;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    font-family: -apple-system, BlinkMacSystemFont, "Helvetica Neue", "Inter", "PingFang SC", Arial, sans-serif;
    color: #171717;
    font-size: 9.2pt;
    line-height: 1.44;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-bottom: 10px;
    border-bottom: 1.5px solid #171717;
    margin-bottom: 11px;
  }
  .header-left {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .avatar {
    width: 56px;
    height: 56px;
    border-radius: 50%;
    object-fit: cover;
    border: 1px solid #d4d4d4;
  }
  h1 {
    font-size: 16.5pt;
    font-weight: 600;
    letter-spacing: -0.02em;
    line-height: 1.15;
  }
  .subtitle {
    font-size: 8.7pt;
    color: #525252;
    margin-top: 3px;
    white-space: nowrap;
  }
  .contact {
    text-align: right;
    font-size: 8.5pt;
    color: #404040;
    line-height: 1.55;
    font-family: "SFMono-Regular", Menlo, Consolas, monospace;
  }
  .stats {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 8px;
    background: #f7f7f7;
    border: 1px solid #e5e5e5;
    border-radius: 6px;
    padding: 7px 10px;
    margin-bottom: 12px;
  }
  .stat-val {
    font-family: "SFMono-Regular", Menlo, Consolas, monospace;
    font-size: 11.5pt;
    font-weight: 600;
    color: #171717;
  }
  .stat-lbl {
    font-size: 7.8pt;
    color: #666;
  }
  h2 {
    font-size: 9.5pt;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: #171717;
    border-bottom: 1px solid #d4d4d4;
    padding-bottom: 3px;
    margin-top: 11px;
    margin-bottom: 7px;
  }
  .role-block {
    margin-bottom: 9px;
  }
  .role-head {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
  }
  .company {
    font-size: 10pt;
    font-weight: 600;
  }
  .role-title {
    font-size: 9pt;
    color: #525252;
    font-weight: 500;
  }
  .period {
    font-family: "SFMono-Regular", Menlo, Consolas, monospace;
    font-size: 8.2pt;
    color: #666;
    white-space: nowrap;
  }
  .proj {
    margin-top: 4px;
    margin-left: 2px;
  }
  .proj-head {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    font-weight: 600;
    font-size: 8.8pt;
    color: #262626;
  }
  ul {
    margin-left: 14px;
    margin-top: 2px;
  }
  li {
    margin-bottom: 2px;
    color: #333;
  }
  .edu-row {
    display: flex;
    justify-content: space-between;
    margin-bottom: 3px;
  }
  .skill-row {
    display: grid;
    grid-template-columns: 125px 1fr;
    gap: 8px;
    margin-bottom: 3px;
  }
  .skill-k { font-weight: 600; color: #171717; }
  .summary-note {
    font-size: 8.6pt;
    color: #525252;
    margin-bottom: 4px;
  }
  .ref-list {
    list-style: none;
    margin-left: 0;
  }
  .ref-list li {
    display: flex;
    gap: 6px;
    margin-bottom: 3px;
    font-size: 8.5pt;
  }
  .ref-idx {
    font-family: "SFMono-Regular", Menlo, Consolas, monospace;
    color: #737373;
    flex: none;
  }
  .mono {
    font-family: "SFMono-Regular", Menlo, Consolas, monospace;
    font-size: 8pt;
    color: #525252;
  }
  .break-avoid { break-inside: avoid; }
</style>
</head>
<body>
  <header class="header">
    <div class="header-left">
      <img class="avatar" src="data:image/jpeg;base64,${avatarB64}" alt="Jianfei Cao" />
      <div>
        <h1>Jianfei (Jeffrey) Cao <span style="font-weight:400;color:#666;font-size:12.5pt;">曹建飞</span></h1>
        <div class="subtitle">Senior Communication Standardization Researcher · 3GPP RAN1 Delegate · Ph.D.</div>
      </div>
    </div>
    <div class="contact">
      <div>mch1559@gmail.com</div>
      <div>https://mch1559.github.io</div>
      <div>linkedin.com/in/cao-jeffrey</div>
    </div>
  </header>

  <div class="stats">
    <div><div class="stat-val">200+</div><div class="stat-lbl">Patents Filed (10+ SEPs)</div></div>
    <div><div class="stat-val">100+</div><div class="stat-lbl">3GPP RAN1 Contributions</div></div>
    <div><div class="stat-val">14+ yrs</div><div class="stat-lbl">Wireless R&amp;D Experience</div></div>
    <div><div class="stat-val">13 / 120+</div><div class="stat-lbl">1st-Author Papers / Citations</div></div>
  </div>

  <h2>Work Experience</h2>

  <div class="role-block">
    <div class="role-head">
      <div><span class="company">OPPO Beijing Telecom Co., Ltd</span> — <span class="role-title">Senior Communication Standardization Researcher</span></div>
      <span class="period">2021.12 — Present</span>
    </div>
    <ul>
      <li>Represent OPPO at 3GPP RAN1 for MIMO and AI/ML study items across Rel-18/19 (5G-A) and Rel-20 (6GR); coordinate internal research strategy and global standardization alignment.</li>
      <li>Authored 40+ 3GPP RAN1 contributions and filed 100+ invention patents during OPPO tenure.</li>
    </ul>
    <div class="proj">
      <div class="proj-head"><span>Rel-20 / 6GR MIMO &amp; AI/ML</span><span class="period">2025 — 2026</span></div>
      <ul>
        <li>Research AI/ML continual learning (agentic CL, proactive CL, NW-side model, matched timeline) and AI/ML lifecycle management (data collection, model operation indication).</li>
        <li>Investigate 400 MHz wideband DMRS for 6G (accordion pattern, anchor/sweeping design, sliding window, adaptive density, FD-OCC) and dual RF chain operations (SSB measurement, PT-RS design).</li>
        <li>Research predictive scheduling (predictive BSR with UCI format, soft buffer status report, explicit BSR).</li>
      </ul>
    </div>
    <div class="proj">
      <div class="proj-head"><span>Rel-19 NR MIMO Enhancement</span><span class="period">2024 — 2025</span></div>
      <ul>
        <li>Studied early CSI acquisition and enhanced TCI framework; designed two-stage MU-MIMO PDCCH for improved scheduling flexibility.</li>
        <li>Researched DMRS overhead reduction (pattern design, monitoring, training) and Superimposed DMRS / Pilot mechanisms (power ratio, rate matching, performance monitoring).</li>
      </ul>
    </div>
    <div class="proj">
      <div class="proj-head"><span>Rel-18/19 NR MIMO &amp; AI/ML</span><span class="period">2022 — 2024</span></div>
      <ul>
        <li>Studied multi-TRP enhancement (beam failure recovery, unified TCI, sTRP/mTRP dynamic switching, TRP-specific TA); designed AI/ML beam management (time/frequency prediction, L1-SINR reporting, inter-cell BM), mobility prediction (LTM event prediction), and JSCC beam reporting compression with CSI prediction consistency.</li>
      </ul>
    </div>
  </div>

  <div class="role-block">
    <div class="role-head">
      <div><span class="company">Sony China Research Lab.</span> — <span class="role-title">Principal Engineer &amp; Sony's 3GPP Local Lead</span></div>
      <span class="period">2016.04 — 2021.12</span>
    </div>
    <div class="proj">
      <div class="proj-head"><span>Sony's 3GPP Local Lead</span><span class="period">2018.04 — 2021.12</span></div>
      <ul>
        <li>Managed 3GPP standardization activities at Sony Beijing Lab (MIMO, 52.6–71 GHz, NTN, sidelink); coordinated technical discussions, analyzed standard progress, and formulated contribution strategy.</li>
      </ul>
    </div>
    <div class="proj">
      <div class="proj-head"><span>Rel.15/16/17 NR MIMO &amp; 52.6–71 GHz</span><span class="period">2016.05 — 2021.12</span></div>
      <ul>
        <li>Served as Sony Topic Lead for Rel.17 52.6–71 GHz (until Aug. 2021, beam management for 480/960 kHz SCS) and for MIMO in Rel.17 RAN1 / Rel.18 RANP (from Aug. 2021).</li>
        <li>Attended 3GPP RAN1 as Sony delegate, composed 60+ RAN1 contributions, filed 100+ MIMO inventions (30+ beam management portfolio), and managed co-research with Tsinghua University and BUPT (60+ patents).</li>
      </ul>
    </div>
  </div>

  <div class="role-block break-avoid">
    <div class="role-head">
      <div><span class="company">Samsung Research Center-Beijing</span> — <span class="role-title">Senior Engineer</span></div>
      <span class="period">2014.05 — 2016.04</span>
    </div>
    <ul>
      <li><b>LTE FD-MIMO (2015.01–2016.04):</b> Designed MU-MIMO scheduling algorithms (including legacy UEs) using precoded CSI-RS (Class B) and Kronecker-product vertical/horizontal PMI feedback; evaluated Class A vs. Class B FD-MIMO via SLS.</li>
      <li><b>Multi-Cell SIC Rx (2014.05–2014.12):</b> Within Cloud-RAN, designed SIC-aware scheduler, link adaptation, and SIC receiver; evaluated performance via SLS and reported to product line.</li>
    </ul>
  </div>

  <div class="role-block break-avoid">
    <div class="role-head">
      <div><span class="company">NEC China Research Lab.</span> — <span class="role-title">Researcher</span></div>
      <span class="period">2012.07 — 2014.04</span>
    </div>
    <ul>
      <li>Designed interference alignment precoding and load-balancing algorithms for Cloud-RAN BBU pool deployments.</li>
    </ul>
  </div>

  <div class="break-avoid">
    <h2>Education</h2>
    <div class="edu-row">
      <div><b>Beijing Jiaotong University</b> — Ph.D., Communication &amp; Information Systems</div>
      <span class="period">2006.09 — 2012.07</span>
    </div>
    <div class="edu-row">
      <div><b>University of Southampton, UK</b> — Joint Ph.D. Researcher, Wireless Communications</div>
      <span class="period">2009.09 — 2010.10</span>
    </div>
    <div class="edu-row">
      <div><b>Hunan University</b> — B.Eng., Electronic and Information Engineering</div>
      <span class="period">2002.09 — 2006.06</span>
    </div>
  </div>

  <div class="break-avoid">
    <h2>Technical Expertise</h2>
    <div class="skill-row"><span class="skill-k">3GPP Standardization</span><span>NR physical and higher-layer specifications (3GPP TS 38.21x, 38.321, 38.331) across Rel-15 to Rel-20 (6GR).</span></div>
    <div class="skill-row"><span class="skill-k">Algorithm Design</span><span>UL/DL MU-MIMO scheduling (e.g., max-SLNR / max-SINR), beam management, CSI feedback, AI/ML air interface.</span></div>
    <div class="skill-row"><span class="skill-k">Simulation</span><span>C/C++ and MATLAB-based LTE/NR system-level simulation (SLS) and link-level simulation (LLS).</span></div>
  </div>

  <div class="break-avoid">
    <h2>Selected Patent Applications</h2>
    <p class="summary-note">200+ wireless communication patent applications filed (40+ leading author, 10+ identified as SEP/PSE). Representative filings:</p>
    <ol class="ref-list">
      <li><span class="ref-idx">[1]</span><span>Jianfei Cao, <b>Wireless Communication Method and Wireless Communication</b>, <span class="mono">CN 201611062917.X</span></span></li>
      <li><span class="ref-idx">[2]</span><span>Jianfei Cao, <b>Electronic Device and Communication Method</b>, <span class="mono">CN 201611054719.9</span></span></li>
      <li><span class="ref-idx">[3]</span><span>Peiyao Zhao, Zhaocheng Wang, Jianfei Cao, <b>Wireless Communication Method and Wireless Communication Device</b>, <span class="mono">CN 201710218868.2</span></span></li>
      <li><span class="ref-idx">[4]</span><span>Xudong Zhu, Zhaocheng Wang, Jianfei Cao, <b>Apparatus and Method for Multi-User Spatial Modulation</b>, <span class="mono">CN 201610934492.0</span></span></li>
    </ol>
  </div>

  <div class="break-avoid">
    <h2>Selected Publications</h2>
    <p class="summary-note">13 leading-author papers, 120+ Google Scholar citations. Representative journal publications:</p>
    <ol class="ref-list">
      <li><span class="ref-idx">[1]</span><span>Wendong Liu, Zhaocheng Wang, <b>Jianfei Cao</b>, Sheng Chen, Lajos Hanzo, “Partially-Activated Conjugate Beamforming for LoS Massive MIMO Communications,” <i>IEEE Access</i>, Oct. 2018.</span></li>
      <li><span class="ref-idx">[2]</span><span>Xudong Zhu, Zhaocheng Wang, <b>Jianfei Cao</b>, “NOMA-Based Spatial Modulation,” <i>IEEE Access</i>, Apr. 2017.</span></li>
      <li><span class="ref-idx">[3]</span><span><b>Jianfei Cao</b>, Zhangdui Zhong, Bo Ai, “Asymptotic Outage Probability Based Cooperative Regions for Decode-and-Forward Relaying Protocols,” <i>IEICE Trans. on Communications</i>, vol. E96-B, no. 1, Jan. 2013.</span></li>
      <li><span class="ref-idx">[4]</span><span><b>Jianfei Cao</b>, Lie-liang Yang, Zhangdui Zhong, “Performance Analysis of Multihop Wireless Links over Generalized-K Fading Channels,” <i>IEEE Trans. on Vehicular Technology</i>, vol. 61, no. 5, pp. 1590–1598, 2012.</span></li>
    </ol>
  </div>
</body>
</html>`;

const tmpHtml = path.join(root, ".cv-print.tmp.html");
const outPdf = path.join(root, "public/Jeffrey_Cao_CV.pdf");
fs.writeFileSync(tmpHtml, html, "utf8");

try {
  execFileSync(
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    [
      "--headless=new",
      "--disable-gpu",
      "--no-sandbox",
      "--user-data-dir=/tmp/chrome-cv-profile",
      "--no-pdf-header-footer",
      `--print-to-pdf=${outPdf}`,
      `file://${tmpHtml}`,
    ],
    { stdio: "inherit" }
  );
  console.log("Generated PDF:", outPdf);
} finally {
  fs.rmSync(tmpHtml, { force: true });
}
