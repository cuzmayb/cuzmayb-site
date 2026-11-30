import type { Tr } from "@/lib/i18n/t";

// English CV (shown for en), based on the resume as submitted (Micron Taiwan, 2026-11-18, English). Facts and numbers follow
// the Korean resume (lib/resume-ko.ts) and the project pages under content/projects. Left out on purpose:
// phone, date of birth, home address, personal email, and the self-introduction written for one application.
// href links each item to the page on this site that tells the full story.
// where: place shown at the right of the title line (English CV only).
export type Row = { when: string | Tr; title?: Tr; where?: string; sub?: Tr; points?: Tr[]; href?: string };

const E = (s: string): Tr => ({ ko: s, en: s, zh: s });

export const name = "Hyojun Jung";
export const interest = "Target role: Process Engineer (Cu interconnect, advanced packaging)";

export const education: Row[] = [
  {
    when: "Expected Feb. 2027",
    title: E("Hanyang University ERICA"),
    where: "Ansan, South Korea",
    sub: E("Bachelor, Materials Science and Chemical Engineering"),
    points: [
      E("GPA: 4.05 / 4.5"),
      E("Relevant coursework: Semiconductor Process (A+), Atomic-Level Thin Film Process (A), Spectroscopic Instrumental Analysis Lab (A+)"),
    ],
  },
];

// Labels use the words that recur across the process-engineering JDs collected in the job vault (4j JD keyword index):
// process optimization, defect and root cause analysis, metrology, data analysis. Each item marked hands-on, coursework or training.
export const skills: { label: string; text: string }[] = [
  { label: "Fab processes", text: "Cu electroplating (DC, pulse-reverse), electroless Ni seed, cross-section polishing (hands-on); CVD, ALD, etch (coursework)" },
  { label: "Metrology and failure analysis", text: "Potentiostat, cross-section optical microscopy, FT-IR (hands-on); SEM/TEM, FA methods (training)" },
  { label: "Data analysis and simulation", text: "Python (NumPy, pandas, scikit-learn), MATLAB, Excel; ANSYS HFSS, DFT" },
  { label: "Training", text: "FAB Process and Failure Analysis, 40 h (SKKU); Semiconductor Packaging and Process, 137 h (KOREATECH)" },
  { label: "Languages and military", text: "Korean (native), English (OPIc IH); Republic of Korea Army, Sergeant (2022 – 2023)" },
];

export const projects: Row[] = [
  {
    when: "Sep. 2025 – Jun. 2026",
    href: "/projects/tgv-copper-filling",
    title: E("Capstone Project: Process Window and Plating Time Reduction in TGV Cu Electroplating"),
    where: "Ansan, South Korea",
    sub: E("Hanyang University ERICA | Team Leader"),
    points: [
      E('Led a team of 3 through 28 plating runs across 8 ultrasonic power levels and 7 DC current densities; ran 11 myself.'),
      E('Set the process window by failure mode from via cross-sections: delamination from 40% ultrasound, voids at −2.3 mA/cm².'),
      E('Chose 30% ultrasound and −2.2 mA/cm²: void- and seam-free fill, plating time cut from 12 h to 11 h (8.3%).'),
    ],
  },
  {
    when: "Mar. 2026 – Jun. 2026",
    href: "/projects/atomic-layer-process",
    title: E("ALD and ALE Process Study: Step Coverage and Etch Variation (Literature Review)"),
    where: "Ansan, South Korea",
    sub: E("Hanyang University ERICA | Course Projects (ALD individual, ALE team of 3)"),
    points: [
      E('ALE (team of 3): compared 7 causes of etch-per-cycle variation and 8 remedies; owned tool drift and within-wafer non-uniformity.'),
      E('Recommended chamber conditioning and OES endpoint detection first, then APC and R2R.'),
    ],
  },
  {
    when: "Apr. 2026 – Present",
    href: "/projects/gpu-hbm-channel-si",
    title: E("GPU-HBM Cooling Channel Between Chips: Signal Integrity Analysis"),
    where: "Ansan, South Korea",
    sub: E("Hanyang University ERICA, Thermal Reliability Lab | Team Leader"),
    points: [
      E('Led a team of 3 on a water-cooling channel between GPU and HBM; built the HFSS model to measure the signal loss the water adds (ΔS21).'),
      E('Caught 3 geometry errors against a 22-body spec table before solving; solved the no-water baseline (S21 −11.37 dB at 20 GHz). Water case in progress.'),
    ],
  },
  {
    when: "Sep. 2026 – Nov. 2026",
    href: "/projects/hbm-void-thermal",
    title: E("HBM Bonding-Layer Voids: Non-Destructive Thermal Inspection Simulation"),
    sub: E("Individual Project | Python"),
    points: [
      E('Built a 1D RC thermal model of a 12-high stack (within 1% of the analytical solution) and a fit that locates the void layer from Zth(t).'),
      E('Detected voids of 2.5% area and up in all 12 layers (over 90%, synthetic data); a 1% spread in bonding conductivity raised the limit to about 13%.'),
    ],
  },
];

export const activities: Row[] = [
  {
    when: "May 2025 – Jul. 2025",
    href: "/projects/smart-still-cool",
    title: E("Incentive Prize, International 2025 S.M.A.R.T. Competition"),
    sub: E("Academic Society for Appropriate Technology | Team GNX | Team Leader"),
    points: [
      E('Led a team of 3 designing an evaporative cooler that runs without grid power or piped water (gravity-fed rainwater): $75 per unit, 30-year cost $135 vs $1,256 for an electric refrigerator.'),
    ],
  },
  {
    when: "Nov. 2026",
    href: "/projects/materials-ai-hackathon",
    title: E("Finalist (Final Round Completed), Materials AI Hackathon, Qualifier Rank 10 / 34"),
    sub: E("Team GLfusion (modeling and validation) | Organized by NRF Korea and KRICT"),
    points: [
      E('Built a validation split by element combination to predict the ionic conductivity of unseen solid electrolytes; Private Log10 MAE 1.2412 (ExtraTrees and kNN).'),
    ],
  },
];
