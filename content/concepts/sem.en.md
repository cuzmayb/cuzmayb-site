---
title: Scanning electron microscope (SEM)
group: Measurement tools
summary: A microscope that sweeps a finely focused electron beam across the sample one point at a time and builds an image by counting the electrons that come back out. Its resolution is set less by the electron wavelength than by the beam width and by how far electrons spread inside the sample.
tags: [Measurement tools, SEM]
---

Anything without a label is covered in Materials Science (at the level of the Callister textbook). Parts taught in more advanced courses carry the course name, like <span class="lv">Course</span>. Course names vary a little from school to school.

## Back to basics

When I first learned about the SEM, I memorized that "electrons have a short wavelength, so they see more than an optical microscope." I memorized a table too: SE shows the surface, BSE shows atomic number. Then I moved on.

The numbers stopped me. An electron accelerated through 10 kV has a wavelength of 0.012 nm, yet a good SEM resolves about 1 nm. That is a gap of nearly 100 times. If the wavelength set the resolution, this gap would make no sense. Lowering the accelerating voltage makes the wavelength longer, yet thin surface features sometimes look sharper at low voltage.

Memorized tables could not tell me which signal and voltage to pick, or when. So I went back and followed the electrons from the lens into the sample. This page is the result.

## How it works

A scanning electron microscope (SEM) scans an electron beam across the sample surface point by point and turns the signal strength at each point into brightness to build an image.

<div data-fig="sem"></div>

1. **Make electrons.** An electron gun emits electrons and accelerates them, usually through 1 to 30 kV.
2. **Focus them.** Lenses made of electromagnets focus the beam to a single point (the probe) on the sample. In a good instrument the probe is about 1 nm across.
3. **Sweep.** Scan coils move the beam step by step, covering the surface line by line.
4. **Count.** Electrons and X-rays come out where the beam lands, and detectors measure how many.
5. **Draw.** The signal strength at each point becomes the brightness at the same spot on the screen.

An optical microscope's lens forms an image of the whole sample at once. An SEM's lenses form no image. They only focus the beam to a point, and the picture is assembled from values measured point by point. The pixel spacing is set by the magnification and scan step, but how small a feature you can actually tell apart is set by the size of the region the signal comes from.

## By the numbers

The electron wavelength comes from the de Broglie relation λ = h/p. Put in the momentum gained from an accelerating voltage V and add the relativistic correction that matters at tens of kV:

**λ ≈ 1.226 / <math><msqrt><mrow><mi>V</mi><mo>(</mo><mn>1</mn><mo>+</mo><mn>0.978</mn><mo>×</mo><msup><mn>10</mn><mrow><mo>−</mo><mn>6</mn></mrow></msup><mi>V</mi><mo>)</mo></mrow></msqrt></math> nm** (V in volts)

How deep a beam electron travels before it loses all its energy (the electron range) is estimated with the Kanaya-Okayama formula. It is shorter for higher atomic number and density, and longer for higher accelerating voltage.

| Accelerating voltage | Electron wavelength | Electron range in Si | Electron range in Cu |
|---|---|---|---|
| 1 kV | 0.039 nm | about 0.03 μm | about 0.01 μm |
| 5 kV | 0.017 nm | about 0.5 μm | about 0.14 μm |
| 10 kV | 0.012 nm | about 1.5 μm | about 0.5 μm |
| 20 kV | 0.009 nm | about 4.7 μm | about 1.5 μm |

At every voltage the wavelength is far smaller than the 1 nm resolution. The electron range, on the other hand, is ten to thousands of times larger than 1 nm. When you read an SEM image, the size that matters is in the range columns, not the wavelength column.

## What sets the resolution

Resolution is decided in two stages: how fine a point the beam can be focused to (the probe diameter), and how far the electrons spread inside the sample before the signal comes back out.

### Probe diameter

<span class="lv">Materials Characterization</span>

To focus the beam finer, it seems you should widen the convergence half-angle α of the beam entering the lens. But electromagnetic lenses have large aberrations, and widening α blurs the point instead. The probe diameter is usually estimated as the root-sum-square of four contributions.

| Contribution | Approximation | When α grows |
|---|---|---|
| Diffraction | d_d ≈ 0.61 λ/α | shrinks |
| Spherical aberration | d_s ≈ ½ C_s α³ | grows fast |
| Chromatic aberration | d_c ≈ C_c α · ΔE/E₀ | grows |
| Source size (demagnified image) | d_g, set by beam current and source brightness | shrinks at fixed current |

C_s and C_c are the lens aberration coefficients, on the order of mm. A static, rotationally symmetric electromagnetic lens always has positive C_s and C_c (Scherzer's theorem). You cannot cancel aberrations by pairing convex and concave lenses as with glass. Cancelling them takes a multipole corrector that breaks the rotational symmetry. So α is kept small, a few mrad. The diffraction term is 0.61λ/α, so even with λ = 0.01 nm, α = 0.005 rad gives a little over 1 nm. This is why resolution stays at the nm level despite the short wavelength.

The chromatic term contains ΔE/E₀. The energy spread ΔE of electrons leaving the source is roughly fixed, so lowering the beam energy E₀ makes this term larger. That is the main reason instrument resolution gets worse at low voltage. It is also why high-resolution SEMs use field emission guns (FEG): their energy spread is small (thermionic W filament about 1.5 to 3 eV, cold field emission about 0.3 eV) and their brightness is roughly a thousand times higher.

### How far electrons spread in the sample

Once beam electrons enter the sample, they collide with nuclei and electrons, change direction, lose energy, and spread out. The region they wander through is called the interaction volume. Even if the beam lands on a 1 nm spot, the signal can come from anywhere in this volume.

<figure class="fig">
<svg viewBox="0 0 620 290" style="width:min(620px,100%)" role="img" aria-label="An electron beam enters the sample surface from above, and a pear-shaped interaction volume spreads below the surface. Secondary electrons come from a thin layer just under the surface, backscattered electrons from a wider region below that, and characteristic X-rays from a region only slightly shallower than the whole volume">
<g fill="none" stroke="currentColor" stroke-width="1.5">
<path d="M310 10V58" stroke-width="2.5"/>
<path d="M303 48L310 60L317 48"/>
<path d="M60 60H560"/>
</g>
<path d="M302 60C300 92 214 112 222 176C230 244 390 244 398 176C406 112 320 92 318 60Z" fill="currentColor" opacity="0.10" stroke="currentColor" stroke-width="1.2"/>
<path d="M304 60C302 80 254 92 258 126C262 160 358 160 362 126C366 92 318 80 316 60Z" fill="currentColor" opacity="0.16" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 3"/>
<rect x="296" y="60" width="28" height="6" fill="var(--accent)"/>
<g fill="none" stroke="currentColor" stroke-width="1" opacity="0.7">
<path d="M324 63H440"/><path d="M362 118H440"/><path d="M396 200H440"/>
</g>
<g font-size="12" fill="currentColor">
<text x="322" y="30">Electron beam (about 1 nm wide)</text>
<text x="70" y="52">Sample surface</text>
<text x="446" y="60" fill="var(--accent)">Secondary electrons (SE)</text><text x="446" y="76" font-size="11" opacity="0.8">escape only from a few nm deep</text>
<text x="446" y="115">Backscattered electrons (BSE)</text><text x="446" y="131" font-size="11" opacity="0.8">from tens of % of the range</text>
<text x="446" y="197">Characteristic X-rays</text><text x="446" y="213" font-size="11" opacity="0.8">a bit shallower than the range (μm)</text>
<text x="70" y="270" font-size="11" opacity="0.8">Lower atomic number and higher voltage make the volume larger and deeper</text>
</g>
</svg>
<figcaption>The interaction volume that beam electrons spread through after entering from above. Not to scale. At 20 kV in Si the outer boundary is several μm, while the red SE layer is a few nm, so at true scale the SE layer would be invisible.</figcaption>
</figure>

All signals come from the same volume, yet each comes from a different depth and width. The reason is energy. To get out of the sample, a signal must not be absorbed on its way out.

- **Secondary electrons** (SE) are electrons knocked off sample atoms by the beam. Their energy is low, below 50 eV. Low-energy electrons are absorbed quickly in a solid, so only those created within a few nm of the surface in metals, or tens of nm in insulators, escape. That is why SE show the surface.
- **Backscattered electrons** (BSE) are beam electrons themselves, deflected through large angles near nuclei and sent back out of the surface. They leave with a good part of their incoming energy, so they can escape from deeper.
- **Characteristic X-rays** are emitted when an outer electron fills the hole left after a beam electron knocks out an inner-shell electron. They are produced anywhere the electrons still carry more than the absorption edge energy E_c, so they come from μm depths, a bit shallower than the electron range. Low-energy X-rays such as Cu L or O K lines are absorbed on the way out, so they carry more information from shallower regions.

SE images reach nm resolution because of the SE produced right where the beam first enters (called SE1). The SE that BSE create over a wide area as they exit (SE2) blur the background. Lowering the voltage shrinks the interaction volume, which also narrows the area SE2 come from. The instrument probe gets wider, but thin surface layers and structures made of light elements can look sharper at low voltage. This is why.

## Where contrast comes from

The brightness in an SEM image is the amount of signal that reached the detector from that point. So "what looks bright" is the same question as "what sends out more signal."

**SE: surface tilt and edges.** The more the surface tilts relative to the beam, the longer beam electrons travel close to the surface, so more SE are produced inside the thin layer they can escape from. SE yield scales roughly as 1/cosθ of the tilt angle θ. Edges and protrusions are brighter because SE can escape through two or more faces (the edge effect). The inside of a recessed hole is dark because the SE it produces are blocked by the walls and never reach the detector. The detector sits off to one side, so faces pointing toward it are brighter, and the image looks three-dimensional, like a photo lit from one side.

**BSE: atomic number.** The larger the atomic number Z, the more easily the nucleus deflects beam electrons through large angles, so the fraction of incoming electrons that come back out (the backscatter coefficient η) rises. From 5 to 50 kV, η hardly depends on accelerating voltage.

| Element | Z | η (approx.) |
|---|---|---|
| C | 6 | 0.06 |
| Al | 13 | 0.15 |
| Si | 14 | 0.16 |
| Cu | 29 | 0.30 |
| Sn | 50 | 0.4 |
| Au | 79 | 0.50 |

Cu sends back about twice as many electrons as Si, so in a BSE image of a through-via cross-section, Cu is brighter than Si. But η levels off as Z grows, so neighboring elements are hard to tell apart. BSE brightness tells you "the mean atomic number is high," not the element's name. To identify the element, measure characteristic X-rays with EDS (energy dispersive spectroscopy).

<span class="lv">Materials Characterization</span> **Conditions for EDS to produce X-rays.** To emit a characteristic X-ray, a beam electron must carry more energy than the binding energy of that shell (the absorption edge energy E_c), and to do so efficiently, E₀/E_c should be about 2. To see Cu Kα (8.04 keV), whose edge is at 8.98 keV, you need about 20 kV. At low voltage you use the Cu L line (about 0.93 keV) instead. At 20 kV the interaction volume is on the μm scale, so EDS spatial resolution is also on the μm scale.

## Practical limits

**It needs a vacuum.** In air, electrons hit gas molecules and scatter within a short distance. A field emission gun's emission wavers when gas sticks to the tip surface, so the gun side runs at a much higher vacuum.

**Non-conducting samples charge up.** Call the number of electrons leaving per incoming electron (SE plus BSE) the total yield σ. If σ < 1, electrons stay in the sample and negative charge builds up. If σ > 1, more electrons leave than arrive and positive charge builds up. A conductor drains charge to ground right away, but in an insulator the built-up charge deflects the beam and changes SE emission, so the image smears or glows.

σ changes with accelerating voltage. At very low voltage it is below 1, rises above 1 at tens to hundreds of eV, and drops below 1 again at higher voltage because the beam goes deep and SE cannot escape. The second voltage where σ crosses 1 is called E2. It varies by material, usually between a few hundred V and a few kV. Lowering the voltage for an insulator is a way of balancing incoming and outgoing electrons near E2. Another option is to coat the sample with a thin layer of gold, platinum, or carbon to drain charge to ground. Carbon has a low atomic number, so it hides BSE and EDS signals less.

**It sees only the surface.** The beam does not pass through the sample, so to see inside you cut a cross-section. The instrument that sends electrons through a thin sample to see its interior is the transmission electron microscope (TEM). A TEM usually runs at 80 to 300 kV and thins the sample to about 100 nm, so electrons have almost no room to spread inside.

**Depth of field is large.** Out of focus by some distance, the spot blurs to a diameter of about that distance × 2α. Because α is only a few mrad, for the same allowed blur the in-focus depth is far greater than in an optical microscope. That is why bumpy solder bumps and fracture surfaces look in focus all over.

## The order of choosing

Start from what you want to see and work back to the signal and accelerating voltage.

| What you want to see | Signal | Accelerating voltage | Reason |
|---|---|---|---|
| Surface shape, relief of thin layers | SE | low (1 to 5 kV) | smaller interaction volume means fewer SE2 and less charging of insulators |
| Boundaries between metal and Si, or between metals, in a cross-section | BSE | medium to high (10 to 20 kV) | the difference in η produces Z contrast |
| Which element it is | EDS (X-rays) | E₀/E_c ≥ 2 | keep in mind spatial resolution is on the μm scale |
| Insulators such as resist or oxide | SE | near E2 (varies by material: resist 1 to 2 kV, oxides several kV) | balance incoming and outgoing electrons |

## Common misconceptions

**"Electrons have a short wavelength, so the wavelength sets the resolution."** At 10 kV the wavelength is 0.012 nm, but the resolution is about 1 nm. Lens aberrations force a small convergence angle α, which widens the probe, and in the image the signal spread from the interaction volume adds on top. The wavelength only explains why the SEM can get past the optical microscope's 200 nm limit.

**"The higher the accelerating voltage, the sharper the image."** For the instrument probe alone, higher voltage helps (the chromatic term shrinks). But inside the sample, electrons spread deeper and wider, so SE2 and BSE come from a wider area. Thin surface features and light elements can be sharper at low voltage.

**"A bright spot in BSE is heavy element X."** BSE only tells you the mean atomic number is high. If the surface has relief, BSE yield also changes with tilt. To name the element, confirm with EDS.

**"EDS measures the composition of a layer tens of nm thick."** At 20 kV, X-rays come from several μm deep. Measure a thin layer and the substrate signal below gets mixed in. Lower the voltage, or thin the sample as for TEM before measuring.

## In semiconductors

<span class="lv">Semiconductor Processing</span> **CD-SEM.** It measures the line width (CD, critical dimension) of exposed patterns from above. Resist shrinks and is damaged under the electron beam, so it is usually measured at a low 300 to 800 V. That energy is below the resist's E2, so σ > 1 and the surface charges slightly positive. The positive charge pulls back some of the escaping SE, so the charging limits itself and the image holds. The line width is read from the change in SE signal at the edge (the edge effect), so the same pattern can measure differently depending on the voltage and the edge-detection algorithm.

<span class="lv">Electronic Packaging</span> **Cross-section SEM.** You cut the sample to see whether copper fully filled a through via, or whether there are voids at bumps or bonding interfaces. In BSE, Cu is brighter than Si or glass, and voids give almost no signal and look black. In SE, a void's rim is an edge, so it shows as a bright band. Voids and thin IMC (intermetallic compound) layers smaller than the optical resolution limit (about 200 nm) only show up this way. Mechanical polishing can smear soft Cu over small voids, so cross-sections are sometimes cut with an ion beam instead (FIB, focused ion beam).

## Check yourself

These are questions people often get wrong. Think of your answer first, then open it.

<details>
<summary>1. A 10 kV electron has a wavelength of 0.012 nm. Why does SEM resolution stay around 1 nm?</summary>
<p>Electromagnetic lenses have large spherical and chromatic aberrations, so the convergence angle α must be kept to a few mrad. Then the diffraction term 0.61λ/α alone is on the nm scale, and aberrations and source size add to it. In the image, the signal spread inside the sample adds on top.</p>
</details>

<details>
<summary>2. SE and BSE come from the same interaction volume. Why do only SE show the surface?</summary>
<p>SE have low energy, below 50 eV, and are absorbed quickly in a solid. Only those created within a few nm of the surface get out. BSE leave with a good part of the beam energy, so they escape from deeper.</p>
</details>

<details>
<summary>3. Why is Cu brighter than Si in a BSE image of a through-via cross-section?</summary>
<p>The backscatter coefficient η rises with atomic number. Cu (Z = 29) is about 0.30 and Si (Z = 14) about 0.16, so Cu sends back about twice as many beam electrons.</p>
</details>

<details>
<summary>4. Why does lowering the accelerating voltage reduce charging on an insulating sample?</summary>
<p>The voltage where the electrons leaving per incoming electron, σ, equals 1 (E2) is usually between a few hundred V and a few kV. Near it, incoming and outgoing electrons balance and no charge builds up. At high voltage σ < 1, so negative charge accumulates.</p>
</details>

<details>
<summary>5. What goes wrong if you measure the composition of a 100 nm film with 20 kV EDS?</summary>
<p>At 20 kV, X-rays come from several μm deep in Si. X-rays from the substrate under the film get counted too, and the composition comes out wrong. Lower the voltage while keeping E₀/E_c around 2, or measure a thinned sample with TEM-EDS.</p>
</details>

<details>
<summary>6. What is the biggest difference between SEM and TEM?</summary>
<p>An SEM focuses the beam to a point and counts the signal coming from the surface, point by point. A TEM sends electrons of a few hundred kV through a thin sample and forms an image. The sample is thin, so electrons have almost no room to spread, and it can resolve the arrangement of atoms.</p>
</details>
