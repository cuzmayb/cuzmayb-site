import type { Tr } from "@/lib/i18n/t";

// English CV (shown for en), based on the resume as submitted (Micron Taiwan, 2026-11-18, English). Facts and numbers follow
// the Korean resume (lib/resume-ko.ts) and the project pages under content/projects. Left out on purpose:
// phone, date of birth, home address, personal email, and the self-introduction written for one application.
// href links each item to the page on this site that tells the full story.
// where: place shown at the right of the title line (English CV only).
export type Row = { when: string | Tr; title?: Tr; where?: string; sub?: Tr; points?: Tr[]; href?: string };

const E = (s: string): Tr => ({ ko: s, en: s, zh: s });

export const name = "Hyojun Jung";
export const interest = "Target role: Process Engineer (thin film, etch, interconnect, advanced packaging)";

export const education: Row[] = [
  {
    when: "Expected Feb. 2027",
    title: E("Hanyang University ERICA"),
    where: "Ansan, South Korea",
    sub: E("Bachelor, Materials Science and Chemical Engineering"),
    points: [
      E("GPA: 4.05 / 4.5"),
      E("Relevant coursework: Semiconductor Process (A+), Atomic-Level Thin Film Process (A), High-Temperature Reaction Kinetics (A+), Materials Science I & II (A+), Fluid Mechanics (A+), Reaction Engineering (A), Capstone Design I & II (A+)"),
    ],
  },
];

// Labels use the words that recur across the process-engineering JDs collected in the job vault (4j JD keyword index):
// process optimization, defect and root cause analysis, metrology, data analysis. Each item marked hands-on, coursework or training.
export const skills: { label: string; text: string }[] = [
  { label: "Fab processes", text: "Cu electroplating (DC, pulse-reverse), electroless Ni seed, epoxy mounting and polishing (hands-on); CVD, ALD, dry etch, ALE (coursework)" },
  { label: "Metrology and failure analysis", text: "VersaSTAT 4 potentiostat (three-electrode cell), cross-section optical microscopy, FT-IR (hands-on); FA methods, SEM/TEM (training)" },
  { label: "Process optimization and defect analysis", text: "Split-run experiment design, process window set by failure mode, root cause analysis of voids and delamination (capstone)" },
  { label: "Data analysis and simulation", text: "Python (NumPy, pandas, scikit-learn), Excel (regression, residual analysis), MATLAB, Polymath; ANSYS HFSS, DFT calculation" },
  { label: "Training", text: "FAB Process and Failure Analysis, 40 h (Sungkyunkwan University, Dec. 2025); Semiconductor Packaging and Process, 13 courses, 137 h (KOREATECH STEP, 2026); Semiconductor Materials Nanodegree (S²PEIN, 2024 – 2025); Applied Materials Field Training, 4 h (KSIA, Apr. 2026)" },
  { label: "Languages", text: "Korean (native), English (OPIc Intermediate High, Feb. 2026)" },
  { label: "Military", text: "Republic of Korea Army, Sergeant, discharged (Jan. 2022 – Jul. 2023)" },
];

export const projects: Row[] = [
  {
    when: "Sep. 2025 – Jun. 2026",
    href: "/projects/tgv-copper-filling",
    title: E("Capstone Project: Process Window and Plating Time Reduction in TGV Cu Electroplating"),
    where: "Ansan, South Korea",
    sub: E("Hanyang University ERICA | Team Leader"),
    points: [
      E("Led a team of 3 through 28 plating runs: designed the experiments, ran 11 myself and wrote the final report."),
      E("Split the runs into 8 ultrasonic power levels (0 to 60%) and 7 DC current densities (−1.0 to −2.3 mA/cm²) and set the process window by failure mode: the plated layer delaminated from 40%, voids appeared at −2.3 mA/cm²."),
      E("Set the condition at 30% ultrasound (36 W) and DC −2.2 mA/cm², filling vias with no voids or seams and cutting plating time from 12 h to 11 h (8.3%, final report)."),
      E("Judged each run by 70× optical microscopy of via cross-sections in 400 µm glass (100 µm entrance, 55 µm middle), naming the failure mode behind each condition."),
    ],
  },
  {
    when: "Mar. 2026 – Jun. 2026",
    href: "/projects/atomic-layer-process",
    title: E("ALD and ALE Process Study: Step Coverage and Etch Variation (Literature Review)"),
    where: "Ansan, South Korea",
    sub: E("Hanyang University ERICA | Course Projects (ALD individual, ALE team of 3)"),
    points: [
      E("ALE (team of 3): Owned the equipment and environment axis (drift over time, within-wafer non-uniformity) of a team comparison of 7 causes of etch-per-cycle variation and 8 remedies on 6 criteria."),
      E("Recommended no-new-hardware measures first (chamber conditioning, OES endpoint detection), then APC and R2R, since no single remedy came out best."),
    ],
  },
  {
    when: "Apr. 2026 – Present",
    href: "/projects/gpu-hbm-channel-si",
    title: E("GPU-HBM Cooling Channel Between Chips: Signal Integrity Analysis"),
    where: "Ansan, South Korea",
    sub: E("Hanyang University ERICA, Thermal Reliability Lab | Team Leader"),
    points: [
      E("Led a team of 3 studying a water-cooling channel between GPU and HBM, with thermal (Fluent) and signal integrity (HFSS) split between members; built the HFSS model to measure ΔS21 with and without water."),
      E("Fixed the model spec in a 22-body property and coordinate table and caught 3 geometry errors against it before solving (trace pitch 8 µm vs 6 µm spec, a 1 µm stack offset, a broken periodic boundary)."),
      E("Diagnosed the Lumped Port failure, switched to Wave Ports and solved the no-water baseline: S21 at 20 GHz of −11.37 dB (M3) and −14.65 dB (M1). The comparison with water is in progress."),
      E("Teammate's thermal result (Fluent, half model): 5 to 10 mL/min per channel lowered HBM PHY peak temperature by 3.5 to 7.2 K."),
    ],
  },
  {
    when: "Sep. 2026 – Nov. 2026",
    href: "/projects/hbm-void-thermal",
    title: E("HBM Bonding-Layer Voids: Non-Destructive Thermal Inspection Simulation"),
    sub: E("Individual Project | Python"),
    points: [
      E("Built a 1D RC thermal model of a 12-high stack in Python, verified it against the analytical solution within 1%, and wrote a template fit that finds the void layer from the transient thermal response Zth(t)."),
      E("Detected voids of 2.5% area and larger over 90% of the time in all 12 layers at 0.1% measurement noise (synthetic data)."),
      E("Found that a 1% spread in per-layer bonding conductivity moves the detection limit back to about 13%, so the spread among good units limits detection more than the instrument does."),
    ],
  },
];

export const activities: Row[] = [
  {
    when: "May 2025 – Jul. 2025",
    href: "/projects/smart-still-cool",
    title: E("Incentive Prize, International 2025 S.M.A.R.T. Competition"),
    sub: E("Academic Society for Appropriate Technology | Team GNX | Team Leader"),
    points: [E('Led a team of 3 to design "Still Cool", an evaporative cooler that uses no power for cooling (solar power runs only the water-supply controller): build cost $75, 30-year total cost $135, against $1,256 assumed for an electric refrigerator.')],
  },
  {
    when: "Nov. 2026",
    href: "/projects/materials-ai-hackathon",
    title: E("Qualifier Rank 10 / 34 (Private), Advanced to the Final, Materials AI Hackathon"),
    sub: E("Team GLfusion (modeling and validation) | Organized by NRF Korea and KRICT"),
    points: [E("Designed a validation split by element combination (random split 0.37 vs 1.01 on the real test) to predict the ionic conductivity of unseen solid electrolytes; reached Private Log10 MAE 1.2412 with an ExtraTrees and kNN model.")],
  },
  {
    when: "Sep. 2024 – Dec. 2024",
    title: E("Mentor, Hanmile International Student Mentoring"),
    where: "Ansan, South Korea",
    sub: E("Hanyang University ERICA, Office of International Affairs"),
    points: [E("Mentored 2 international students from Taiwan and China for about 12 weeks; planned and ran 5 exchange programs.")],
  },
];
