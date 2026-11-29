---
title: Scanning electron microscope (SEM)
group: Measurement tools
summary: SEM resolution and contrast are set by where in the sample a signal is generated and where it escapes from.
tags: [Measurement tools, SEM]
---

## Back to basics

When I first learned SEM, I memorized that electrons see finer detail because their wavelength is short. I memorized the table too: SE shows the surface, BSE shows atomic number.

Then I checked the numbers and got stuck. A 10 kV electron has a wavelength of 0.012 nm, but SEM resolution is about 1 nm. If wavelength set the resolution, that factor of 100 would make no sense.

So I went back and followed the electrons through the lenses and into the sample. This page is what I found.

## How it works

A scanning electron microscope (SEM) moves an electron beam across the sample one point at a time and builds an image by turning the amount of signal from each point into brightness.

<div data-fig="sem"></div>

The cross-section below cuts through the instrument in the order the beam travels.

<figure class="fig">
<svg viewBox="0 0 640 430" style="width:min(640px,100%)" role="img" aria-label="Schematic cross-section of an SEM column. From the top: electron gun, anode, condenser lens, objective aperture, scan coils, objective lens. The beam converges once below the condenser lens, spreads again, and the objective lens focuses it to one point on the sample. The scan coils bend the beam sideways so the point moves across the sample. A secondary electron detector sits beside the sample, and a ring-shaped backscattered electron detector sits under the objective lens. The monitor at upper right lights the same position using the same scan signal.">
<g fill="none" stroke="currentColor" stroke-width="1.2">
<path d="M276 18V44L292 58M324 18V44L308 58"/>
<path d="M300 22V40" stroke-width="2"/>
<path d="M300 40L297 34M300 40L303 34"/>
<path d="M232 74H292M308 74H368"/>
</g>
<path d="M300 42L293 112L300 168L307 112Z" fill="var(--accent)" opacity="0.35"/>
<path d="M300 168L294 196L306 196Z" fill="var(--accent)" opacity="0.35"/>
<path d="M296 196L290 276L300 352L310 276L304 196Z" fill="var(--accent)" opacity="0.5"/>
<path d="M300 228L328 276L326 352" fill="none" stroke="var(--accent)" stroke-width="1" stroke-dasharray="3 3"/>
<g fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="1.2">
<path d="M208 98H286V128H208Z"/><path d="M314 98H392V128H314Z"/>
<path d="M190 262H284L292 300H190Z"/><path d="M316 262H410V300H308Z"/>
<path d="M262 214H282V242H262Z"/><path d="M318 214H338V242H318Z"/>
</g>
<g fill="currentColor"><path d="M236 194H294V198H236Z"/><path d="M306 194H364V198H306Z"/></g>
<g fill="var(--accent)" opacity="0.8"><path d="M254 304H290V309H254Z"/><path d="M310 304H346V309H310Z"/></g>
<path d="M210 352H392V366H210Z" fill="currentColor" opacity="0.25"/>
<path d="M226 366H376V384H226Z" fill="none" stroke="currentColor" stroke-width="1.2"/>
<path d="M448 318H492V352H448Z" fill="currentColor" fill-opacity="0.12" stroke="currentColor" stroke-width="1.2"/>
<path d="M444 318V352" stroke="currentColor" stroke-width="1" stroke-dasharray="2 2"/>
<g fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="1.5 3">
<path d="M302 350C340 318 400 318 444 330"/><path d="M302 350C350 340 400 342 444 342"/>
</g>
<path d="M300 350L304 306M300 350L322 308" fill="none" stroke="var(--accent)" stroke-width="1"/>
<g fill="none" stroke="currentColor" stroke-width="1" opacity="0.6">
<path d="M500 230H560V180M338 228H500" stroke-dasharray="4 3"/>
</g>
<path d="M496 210H584V244H496Z" fill="none" stroke="currentColor" stroke-width="1.2"/>
<path d="M480 60H620V150H480Z" fill="currentColor" fill-opacity="0.85" stroke="none"/>
<g fill="var(--bg, #fff)" opacity="0.25">
<path d="M490 70H610V78H490Z"/><path d="M490 82H610V90H490Z"/><path d="M490 94H540V102H490Z"/>
</g>
<path d="M540 94H548V102H540Z" fill="var(--accent)"/>
<path d="M560 150V180" stroke="currentColor" stroke-width="1" opacity="0.6" stroke-dasharray="4 3"/>
<g fill="none" stroke="currentColor" stroke-width="0.8" opacity="0.55">
<path d="M150 30H272"/><path d="M150 74H232"/><path d="M150 113H208"/><path d="M150 196H236"/><path d="M150 228H262"/><path d="M150 281H190"/><path d="M150 306H254"/><path d="M150 359H210"/>
</g>
<g font-size="12" fill="currentColor">
<text x="146" y="34" text-anchor="end">Electron gun</text>
<text x="146" y="78" text-anchor="end">Anode (accel.)</text>
<text x="146" y="117" text-anchor="end">Condenser lens</text>
<text x="146" y="200" text-anchor="end">Obj. aperture</text>
<text x="146" y="232" text-anchor="end">Scan coils</text>
<text x="146" y="285" text-anchor="end">Objective lens</text>
<text x="146" y="310" text-anchor="end" fill="var(--accent)">BSE detector</text>
<text x="146" y="363" text-anchor="end">Sample</text>
<text x="470" y="374" text-anchor="middle">SE detector</text>
<text x="540" y="231" text-anchor="middle">Scan signal</text>
<text x="550" y="168" text-anchor="middle" font-size="11" opacity="0.8">also moves the monitor spot</text>
<text x="550" y="50" text-anchor="middle">Monitor</text>
<text x="312" y="176" font-size="11" opacity="0.8">crossover</text>
<text x="344" y="256" font-size="11" fill="var(--accent)">deflected beam</text>
<text x="300" y="410" text-anchor="middle" font-size="11" opacity="0.8">The lenses form no image; they only focus the beam to a point</text>
</g>
</svg>
<figcaption>Cross-section of the SEM column. The red band is the beam. It converges once below the condenser lens (crossover) and spreads again, the objective aperture cuts off the outer angles, and the objective lens focuses it to one point on the sample. The dashed beam shows the beam bent by the scan coils. The red cell on the monitor is the same position as where the beam currently sits on the sample. Lens sizes and angles are exaggerated for clarity.</figcaption>
</figure>

1. **Electron gun: extract and accelerate electrons.** Electrons are pulled out either by heating a filament (thermionic emission) or by putting a strong electric field on a sharp tip (field emission), then accelerated through 1 to 30 kV.
2. **Condenser and objective lenses: focus the beam to a point.** Electromagnets bend the electron trajectories, demagnifying the source and printing it on the sample. On a good instrument this point (the probe) is around 1 nm.
3. **Objective aperture: set the beam angle.** It blocks electrons that diverge widely and sets the half-angle α at which the beam converges onto the sample.
4. **Scan coils: move the spot.** They bend the beam sideways and sweep it across the sample line by line. The same signal moves the spot on the monitor, so the magnification is the monitor width divided by the scanned width.
5. **Detectors: count the signal.** Secondary electrons (SE), backscattered electrons (BSE) and X-rays come out of the point the beam hits, and a detector for each one counts how much arrives.

In an optical microscope the lens forms an image of the whole sample at once. The SEM's lenses only focus the beam to a point, and the image is assembled from the values counted at each point. So how small a feature you can see is set by the size of the region the signal comes from.

## By the numbers

The electron wavelength comes from the de Broglie relation λ = h/p with a relativistic correction.

**λ ≈ 1.226 / <math><msqrt><mrow><mi>V</mi><mo>(</mo><mn>1</mn><mo>+</mo><mn>0.978</mn><mo>×</mo><msup><mn>10</mn><mrow><mo>−</mo><mn>6</mn></mrow></msup><mi>V</mi><mo>)</mo></mrow></msqrt></math> nm** (V in volts)

The depth a beam electron travels in the sample before losing all its energy (the electron range) is estimated with the Kanaya-Okayama formula. It is deeper at higher accelerating voltage and shallower in heavier, denser elements.

| Accelerating voltage | Electron wavelength | Electron range in Si | Electron range in Cu |
|---|---|---|---|
| 1 kV | 0.039 nm | about 0.03 μm | about 0.01 μm |
| 5 kV | 0.017 nm | about 0.5 μm | about 0.14 μm |
| 10 kV | 0.012 nm | about 1.5 μm | about 0.5 μm |
| 20 kV | 0.009 nm | about 4.7 μm | about 1.5 μm |

The wavelength is a hundred times smaller than the 1 nm resolution, and the range is more than a thousand times larger. The resolution is set somewhere in between, and where depends on which signal you look at.

<figure class="fig">
<svg viewBox="0 0 600 240" style="width:min(600px,100%)" role="img" aria-label="Lengths compared on a log scale. Electron wavelength 0.012 nm, probe diameter about 1 nm, SE escape depth from 1 nm to tens of nm, optical microscope limit 200 nm, depth BSE come from in Si at 10 kV a few hundred nm, electron range in Si 1.5 μm at 10 kV and 4.7 μm at 20 kV">
<g stroke="currentColor" fill="none" stroke-width="1.2">
<path d="M60 150H540"/>
<path d="M60 145V155M140 145V155M220 145V155M300 145V155M380 145V155M460 145V155M540 145V155"/>
<path d="M66 72V150M220 72V150" opacity="0.7"/>
<path d="M404 72V150" stroke-dasharray="4 3" opacity="0.7"/>
<path d="M474 150V188M514 150V208" opacity="0.7"/>
</g>
<rect x="220" y="104" width="118" height="8" fill="var(--accent)"/>
<rect x="380" y="124" width="56" height="8" fill="currentColor" opacity="0.45"/>
<g fill="currentColor"><circle cx="66" cy="150" r="3.5"/><circle cx="220" cy="150" r="3.5"/><circle cx="474" cy="150" r="3.5"/><circle cx="514" cy="150" r="3.5"/></g>
<g font-size="11" fill="currentColor" text-anchor="middle" opacity="0.75">
<text x="60" y="170">0.01 nm</text><text x="140" y="170">0.1 nm</text><text x="220" y="170">1 nm</text><text x="300" y="170">10 nm</text><text x="380" y="170">100 nm</text><text x="460" y="170">1 μm</text><text x="540" y="170">10 μm</text>
</g>
<g font-size="12" fill="currentColor">
<text x="60" y="64">Electron wavelength (10 kV)</text>
<text x="220" y="64" text-anchor="middle">Probe diameter (FEG)</text>
<text x="404" y="64" text-anchor="middle">Optical limit</text>
<text x="279" y="97" text-anchor="middle" fill="var(--accent)">SE escape depth</text>
<text x="374" y="132" text-anchor="end">BSE depth (Si, 10 kV)</text>
<text x="468" y="202" text-anchor="end">Range in Si, 10 kV</text>
<text x="508" y="222" text-anchor="end">20 kV</text>
</g>
</svg>
<figcaption>A log scale where each step is 10 times. The wavelength is two orders of magnitude below the probe diameter, so it barely affects resolution. The sizes that actually set image resolution cluster between 1 nm (probe) and a few μm (electron range). Which signal you choose decides which of these sizes you end up seeing.</figcaption>
</figure>

## Resolution

It is set in two stages: how fine a point the beam is focused to (the probe diameter), and how far the electrons that enter spread inside the sample before sending out signal.

### Probe diameter

<span class="lv">Materials Analysis</span>

| Contribution | Approximation | As α increases |
|---|---|---|
| Diffraction | d_d ≈ 0.61 λ/α | shrinks |
| Spherical aberration | d_s ≈ ½ C_s α³ | grows fast |
| Chromatic aberration | d_c ≈ C_c α · ΔE/E₀ | grows |
| Source size | set by beam current and source brightness | shrinks at the same current |

Electromagnetic lenses cannot cancel their aberrations (Scherzer's theorem). Reducing α grows diffraction, and increasing it grows spherical aberration as α³, so the optimum α lies where the two are about equal. With C_s = 1 mm at 10 kV, the optimum α is about 9 mrad and the diameter about 1 nm. This is why the resolution stays at 1 nm when the wavelength is 0.01 nm.

<figure class="fig">
<svg viewBox="0 0 520 270" style="width:min(520px,100%)" role="img" aria-label="Horizontal axis convergence half-angle alpha, vertical axis probe diameter, both log. The diffraction term falls as alpha grows, and the spherical aberration term grows as alpha cubed. The combined curve is lowest in the middle, and that point is the optimum alpha">
<g fill="none" stroke="currentColor" stroke-width="1.2">
<path d="M70 26V230H476"/>
<path d="M80 52L440 192" stroke-dasharray="5 4" opacity="0.7"/>
<path d="M230 230L420 20" stroke-dasharray="5 4" opacity="0.7"/>
<path d="M305 116V230" stroke-dasharray="2 3" opacity="0.6"/>
</g>
<path d="M90 47C200 88 270 112 305 116C340 120 375 85 404 30" fill="none" stroke="var(--accent)" stroke-width="2.2"/>
<circle cx="305" cy="116" r="4.5" fill="var(--accent)"/>
<g font-size="12" fill="currentColor">
<text x="150" y="66">Diffraction ∝ 1/α</text>
<text x="428" y="46" text-anchor="end">Spherical ∝ α³</text>
<text x="312" y="214" fill="var(--accent)">↑ Smallest diameter</text>
<text x="305" y="248" text-anchor="middle">Optimum α (a few to 10 mrad)</text>
<text x="476" y="248" text-anchor="end" font-size="11" opacity="0.8">α (log) →</text>
<text x="76" y="20" font-size="11" opacity="0.8">Probe diameter (log)</text>
<text x="80" y="160" font-size="11" opacity="0.8">Small α: diffraction blur, low current</text>
</g>
</svg>
<figcaption>Probe diameter versus convergence half-angle α. The dashed lines are the separate contributions of diffraction and spherical aberration, and the red curve is the combined diameter. Because lens aberrations cannot be removed, there is a limit to how far you can raise α to reduce diffraction, and the balance point is around a few mrad. The chromatic aberration and source size terms are left out.</figcaption>
</figure>

Lowering the voltage makes the chromatic aberration term (ΔE/E₀) larger, so the probe gets wider. Raising the current also makes the spot larger. This is why the field emission gun (FEG), with a small energy spread and about a thousand times higher brightness, is used for high resolution.

### How far electrons spread in the sample

Beam electrons collide inside the sample, change direction and lose energy. This region is the interaction volume. Signals are generated inside it, but the depth a signal can escape from is set by its energy.

<figure class="fig">
<svg viewBox="0 0 620 290" style="width:min(620px,100%)" role="img" aria-label="An electron beam enters the sample surface from above, and a pear-shaped interaction volume spreads below the surface. Secondary electrons come from a thin layer right under the surface, backscattered electrons from a wider region below that, and characteristic X-rays from the whole of the widest and deepest region">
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
<text x="446" y="60" fill="var(--accent)">Secondary (SE)</text><text x="446" y="76" font-size="11" opacity="0.8">escape only from top few nm</text>
<text x="446" y="115">Backscattered (BSE)</text><text x="446" y="131" font-size="11" opacity="0.8">down to tens of % of range</text>
<text x="446" y="197">Characteristic X-rays</text><text x="446" y="213" font-size="11" opacity="0.8">μm scale, differs by line</text>
<text x="70" y="270" font-size="11" opacity="0.8">Lower atomic number and higher voltage make the volume larger and deeper</text>
</g>
</svg>
<figcaption>The interaction volume where beam electrons entering from above spread inside the sample. Size ratios are not to scale. At 20 kV in Si the outer boundary is a few μm while the red SE layer is a few nm, so at true scale the SE layer would be invisible.</figcaption>
</figure>

- **Secondary electrons (SE)**: electrons of 50 eV or less that the beam knocks off sample atoms. They are absorbed quickly, so only those generated within a few nm of the surface (tens of nm in insulators) get out. That is why SE see the surface.
- **Backscattered electrons (BSE)**: beam electrons themselves, deflected through large angles by nuclei and sent back out. Their energy is high, so they also come out from deeper.
- **Characteristic X-rays**: light emitted when an outer electron fills a vacancy in an inner shell. They come from depths down to the μm scale.

Among SE, those generated right where the beam enters (SE1) give nm resolution. The SE that BSE produce over a wide area on their way out of the surface (SE2) only lay down a blurred background and cannot erase the sharp edges of SE1. Lowering the voltage shrinks the volume so that SE2 also comes only from near the beam, and the surface can look sharper even if the probe gets slightly larger.

<figure class="fig">
<svg viewBox="0 0 600 270" style="width:min(600px,100%)" role="img" aria-label="Left, 20 kV: the interaction volume is large, and SE1 at the beam entry point is narrow, but BSE exit the surface over a wide area and produce SE2 widely. Right, 2 kV: the interaction volume is small, so SE1 and SE2 come from nearly the same spot">
<g fill="none" stroke="currentColor" stroke-width="1.5">
<path d="M150 8V52M450 8V52" stroke-width="2.2"/>
<path d="M144 44L150 54L156 44M444 44L450 54L456 44"/>
<path d="M20 60H280M320 60H580"/>
</g>
<path d="M146 60C144 92 70 112 76 172C82 238 218 238 224 172C230 112 156 92 154 60Z" fill="currentColor" opacity="0.1" stroke="currentColor" stroke-width="1"/>
<path d="M447 60C446 69 428 73 430 84C432 97 468 97 470 84C472 73 454 69 453 60Z" fill="currentColor" opacity="0.1" stroke="currentColor" stroke-width="1"/>
<g fill="none" stroke="currentColor" stroke-width="1" opacity="0.7">
<path d="M150 100C120 120 96 100 92 62" marker-end=""/><path d="M150 110C180 130 206 100 208 62"/>
<path d="M88 68L92 60L97 67M203 67L208 60L212 68"/>
</g>
<rect x="88" y="54" width="124" height="6" fill="var(--accent)" opacity="0.3"/>
<rect x="144" y="52" width="12" height="8" fill="var(--accent)"/>
<rect x="430" y="54" width="40" height="6" fill="var(--accent)" opacity="0.3"/>
<rect x="444" y="52" width="12" height="8" fill="var(--accent)"/>
<g font-size="12" fill="currentColor">
<text x="150" y="258" text-anchor="middle" font-weight="600">20 kV</text>
<text x="450" y="258" text-anchor="middle" font-weight="600">2 kV</text>
<text x="162" y="22" fill="var(--accent)">SE1: where the beam enters</text>
<text x="20" y="84" font-size="11">SE2: wide area</text><text x="20" y="98" font-size="11">where BSE exit</text>
<text x="236" y="200" font-size="11" opacity="0.8">a few μm deep in Si</text>
<text x="482" y="92" font-size="11" opacity="0.8">about 0.1 μm</text>
<text x="450" y="130" text-anchor="middle" font-size="11">SE1 and SE2 from</text><text x="450" y="144" text-anchor="middle" font-size="11">nearly the same spot</text>
</g>
</svg>
<figcaption>The dark red cell is SE1, and the pale band is the width SE2 comes from. At 20 kV, BSE return to the surface over a μm width and produce SE2, which lays a blurred background. At 2 kV the volume itself is small, so SE2 also comes only from near the beam. This is why the image can get sharper even if the probe gets a little larger. Size ratios are not to scale.</figcaption>
</figure>

## Sources of contrast

Image brightness is the amount of signal that reached the detector from that point.

**SE: surface tilt and edges.** On a tilted face the beam travels a longer path through the thin layer SE can escape from, so there are more SE (roughly 1/cosθ). Edges are brighter because SE have two faces to escape through, and hole bottoms are dark because the walls block the SE.

<figure class="fig">
<svg viewBox="0 0 640 220" style="width:min(640px,100%)" role="img" aria-label="SE signal in four cases. A flat face is the reference, a tilted face gives more, an edge gives the most, and a hole bottom gives the least because the walls block it. The shade of the squares below shows image brightness">
<g fill="currentColor" opacity="0.15">
<path d="M10 100H150V160H10Z"/>
<path d="M170 130L310 70V160H170Z"/>
<path d="M330 90H400V140H470V160H330Z"/>
<path d="M490 90H540V150H580V90H630V160H490Z"/>
</g>
<g fill="none" stroke="currentColor" stroke-width="1.2">
<path d="M10 100H150"/><path d="M170 130L310 70"/><path d="M330 90H400V140H470"/><path d="M490 90H540V150H580V90H630"/>
</g>
<g stroke="var(--accent)" stroke-width="2"><path d="M80 30V98M240 30V98M396 30V88M560 30V146"/></g>
<g fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="1.5 2.5">
<path d="M80 100L62 72M80 100L98 72"/>
<path d="M240 100L214 76M240 100L230 68M240 100L252 68M240 100L270 76"/>
<path d="M396 90L376 62M396 90L390 58M396 90L412 64M398 96L424 84M398 104L428 102M398 114L426 124"/>
<path d="M560 148L544 124M560 148L576 124M560 148L562 96"/>
</g>
<g fill="var(--accent)"><rect x="66" y="172" width="28" height="12" opacity="0.3"/><rect x="226" y="172" width="28" height="12" opacity="0.55"/><rect x="386" y="172" width="28" height="12" opacity="0.95"/><rect x="546" y="172" width="28" height="12" opacity="0.08"/></g><g fill="none" stroke="currentColor" stroke-width="0.6" opacity="0.5"><rect x="66" y="172" width="28" height="12"/><rect x="226" y="172" width="28" height="12"/><rect x="386" y="172" width="28" height="12"/><rect x="546" y="172" width="28" height="12"/></g>
<g font-size="12" fill="currentColor" text-anchor="middle">
<text x="80" y="204">Flat face</text><text x="240" y="204">Tilted face</text><text x="400" y="204">Edge</text><text x="560" y="204">Hole bottom</text>
<text x="80" y="218" font-size="11" opacity="0.8">reference</text><text x="240" y="218" font-size="11" opacity="0.8">rises as 1/cos θ</text><text x="400" y="218" font-size="11" opacity="0.8">two faces to escape</text><text x="560" y="218" font-size="11" opacity="0.8">blocked by walls</text>
</g>
</svg>
<figcaption>The red lines are the beam, and the dotted lines are escaping SE. The darker the red square below, the brighter that point is in the image. SE can escape only from a layer a few nm below the surface, so brightness is set by how long the beam travels through that layer and how close a surface the SE can leave through is.</figcaption>
</figure>

**BSE: atomic number.** The larger Z is, the larger the fraction (η) of beam electrons that nuclei deflect through large angles and send back. That is why Cu is brighter than Si in a through-via cross-section. The curve flattens as Z grows, though, and BSE brightness tells you only the mean atomic number. Which element it is gets confirmed by EDS, which measures X-rays.

<figure class="fig">
<svg viewBox="0 0 520 270" style="width:min(520px,100%)" role="img" aria-label="Horizontal axis atomic number Z, vertical axis backscatter coefficient eta. C 0.06, Al 0.15, Si 0.16, Cu 0.30, Sn 0.4, Au 0.50. The curve flattens as Z increases. Al and Si are nearly the same, and Cu is about twice Si">
<g fill="none" stroke="currentColor" stroke-width="1.2">
<path d="M60 40V230H470"/>
<path d="M56 170H60M56 110H60M56 50H60M160 230V234M260 230V234M360 230V234M460 230V234"/>
<path d="M130 182H205" stroke-dasharray="3 3" opacity="0.6"/>
<path d="M205 182V140" stroke-dasharray="3 3" opacity="0.6"/>
</g>
<path d="M90 212C110 196 118 188 128 183C160 162 180 150 205 140C250 122 280 115 310 110C370 98 420 86 455 80" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.6"/>
<g fill="currentColor"><circle cx="90" cy="212" r="4"/><circle cx="125" cy="185" r="4"/><circle cx="310" cy="110" r="4"/><circle cx="455" cy="80" r="4"/></g>
<g fill="var(--accent)"><circle cx="130" cy="182" r="4"/><circle cx="205" cy="140" r="4"/></g>
<g font-size="12" fill="currentColor">
<text x="96" y="226">C 0.06</text>
<text x="84" y="170">Al 0.15</text>
<text x="138" y="196" fill="var(--accent)">Si 0.16</text>
<text x="196" y="130" text-anchor="end" fill="var(--accent)">Cu 0.30</text>
<text x="310" y="98" text-anchor="middle">Sn 0.4</text>
<text x="455" y="68" text-anchor="middle">Au 0.50</text>
<text x="212" y="166" font-size="11" fill="var(--accent)">Cu is about 2× Si</text>
<text x="300" y="200" font-size="11" opacity="0.8">Higher Z flattens the slope,</text><text x="300" y="214" font-size="11" opacity="0.8">so contrast per unit Z shrinks</text>
<text x="52" y="174" text-anchor="end" font-size="11" opacity="0.75">0.2</text><text x="52" y="114" text-anchor="end" font-size="11" opacity="0.75">0.4</text><text x="52" y="54" text-anchor="end" font-size="11" opacity="0.75">0.6</text>
<text x="160" y="248" text-anchor="middle" font-size="11" opacity="0.75">20</text><text x="260" y="248" text-anchor="middle" font-size="11" opacity="0.75">40</text><text x="360" y="248" text-anchor="middle" font-size="11" opacity="0.75">60</text><text x="460" y="248" text-anchor="middle" font-size="11" opacity="0.75">80</text>
<text x="470" y="264" text-anchor="end" font-size="11" opacity="0.8">Atomic number Z →</text>
<text x="66" y="34" font-size="11" opacity="0.8">Backscatter coefficient η</text>
</g>
</svg>
<figcaption>The fraction η of incoming electrons that bounce back out. Values are approximate, for normal incidence. On the light-element side, a small change in Z changes η a lot, but toward heavier elements the curve flattens.</figcaption>
</figure>

<span class="lv">Materials Analysis</span> **The EDS condition.** To emit an element's X-rays efficiently, the beam energy should be about twice the absorption edge energy. Cu Kα (absorption edge 8.98 keV) needs about 20 kV, and at that voltage X-rays come from μm depths, so the spatial resolution of EDS is on the μm scale too.

## Measurement conditions and limits

**Vacuum.** In air, electrons collide with gas and scatter. There are low-vacuum SEMs that let a little gas into the sample chamber to neutralize charge, but the image is less sharp.

**Charging.** Let σ be the number of electrons leaving per incoming electron. When σ < 1 negative charge builds up, and when σ > 1 positive charge builds up. In an insulator the accumulated charge bends the beam and smears the image. Lower the voltage to near E2, where σ returns to 1 (resist 1 to 2 kV, SiO₂ about 4 kV), or coat a thin layer of gold or carbon to drain the charge.

<figure class="fig">
<svg viewBox="0 0 540 270" style="width:min(540px,100%)" role="img" aria-label="Horizontal axis beam energy on a log scale, vertical axis total yield sigma. At very low energy it is below 1, it rises above 1 at E1, peaks at a few hundred eV, then drops below 1 again at E2. Between E1 and E2 the surface charges positively and stops by itself; above E2 it charges negatively and keeps building up">
<path d="M154 155C190 120 215 95 247 95C280 95 305 125 331 155Z" fill="var(--accent)" opacity="0.12"/>
<g fill="none" stroke="currentColor" stroke-width="1.2">
<path d="M70 70V230H496"/>
<path d="M70 155H496" stroke-dasharray="5 4" opacity="0.6"/>
<path d="M154 155V230M331 155V230" stroke-dasharray="2 3" opacity="0.6"/>
<path d="M190 230V234M310 230V234M430 230V234"/>
</g>
<path d="M70 192C110 175 135 160 154 155C190 120 215 95 247 95C280 95 305 125 331 155C370 190 420 205 487 207" fill="none" stroke="currentColor" stroke-width="2"/>
<g fill="var(--accent)"><circle cx="154" cy="155" r="4"/><circle cx="331" cy="155" r="4"/></g>
<g font-size="12" fill="currentColor">
<text x="74" y="150" font-size="11" opacity="0.8">σ = 1</text>
<text x="154" y="248" text-anchor="middle">E1</text>
<text x="331" y="248" text-anchor="middle">E2</text>
<text x="242" y="84" text-anchor="middle" fill="var(--accent)">σ &gt; 1: charges positive, self-limiting</text>
<text x="370" y="128">σ &lt; 1: charges negative,</text><text x="370" y="142">large potential builds</text>
<text x="190" y="264" text-anchor="middle" font-size="11" opacity="0.75">100 eV</text><text x="310" y="264" text-anchor="middle" font-size="11" opacity="0.75">1 keV</text><text x="430" y="264" text-anchor="middle" font-size="11" opacity="0.75">10 keV</text>
<text x="496" y="248" text-anchor="end" font-size="11" opacity="0.8">Beam energy (log) →</text>
<text x="76" y="64" font-size="11" opacity="0.8">Electrons out per electron in, σ</text>
</g>
</svg>
<figcaption>Schematic of an insulator's total yield σ versus beam energy. When σ is above 1, more electrons leave and the surface charges positive, but the positive charge pulls back escaping SE and returns σ toward 1, so the charging stops by itself. Above E2, electrons stay behind and negative charge builds up. The negative potential decelerates incoming electrons and pulls their landing energy down toward E2, so this side also stops eventually, but by then the surface potential has grown to hundreds of V or even kV, bending the beam and smearing the image. Positive charging stops at a few V. E1, E2 and the maximum differ by material.</figcaption>
</figure>

**Surface only.** The beam does not pass through the sample, so to see the inside you cut it. The instrument that sends electrons through a thin sample to see inside is the TEM.

**Large depth of focus.** α is small, a few mrad, so the spot blurs less when it is out of focus. This is why a rough fracture surface looks in focus all over.

## The order of choosing

| What you want to see | Signal | Accelerating voltage | Reason |
|---|---|---|---|
| Surface shape, thin layers | SE | low (1 to 5 kV) | the small volume reduces SE2 and charging |
| Metal and Si boundaries in a cross-section | BSE | 10 to 20 kV | the difference in η creates Z contrast |
| Which element it is | EDS | at least twice the absorption edge | spatial resolution on the μm scale |
| Resist, oxide films | SE | near E2 | balances the electrons coming in and going out |

## Common misconceptions

**"The electron wavelength sets the resolution."** Lens aberrations keep α small, so the probe is about 1 nm wide, and spreading in the sample adds on top. The wavelength only explains why the SEM gets past the optical microscope's 200 nm limit.

**"The higher the accelerating voltage, the sharper the image."** The probe gets finer, but the electrons spread wider in the sample. Thin surface structures can look sharper at low voltage.

**"The bright area in BSE is heavy element X."** BSE tells you only the mean atomic number, and brightness also changes with surface tilt and crystal orientation (channeling contrast). Confirm the element with EDS.

**"EDS measures the composition of a film tens of nm thick."** At 20 kV, X-rays come from several μm deep, and signal from the substrate mixes in.

## In semiconductors

<span class="lv">Semiconductor Processing</span> **CD-SEM.** It measures the pattern linewidth (CD) from above. Resist shrinks and charges under electrons, so it is measured at a low 300 to 800 V, and the linewidth is determined from the SE signal at the edges (edge effect).

<span class="lv">Electronic Packaging</span> **Cross-section SEM.** You cut the sample to check whether a through-via is filled without gaps and whether there are voids at bump interfaces. In BSE, Cu is bright and voids are black. Mechanical polishing can smear soft Cu over the voids, so cross-sections milled with an ion beam (CP, FIB) are used.

## Check yourself

These are questions people often mix up. Think of the answer first, then open it.

<details>
<summary>1. A 10 kV electron has a wavelength of 0.012 nm. Why does SEM resolution stay around 1 nm?</summary>
<p>Electromagnetic lenses have large spherical and chromatic aberrations, so the convergence angle α must be kept small, a few mrad. Then the diffraction term 0.61λ/α alone is on the nm scale, and aberrations and source size add to it. In the image, the signal spreading inside the sample adds on top of that.</p>
</details>

<details>
<summary>2. SE and BSE come from the same interaction volume. Why do only SE see the surface?</summary>
<p>SE have low energy, 50 eV or less, so they are absorbed quickly in a solid. Only those generated within a few nm of the surface get out. BSE leave carrying a good part of the beam energy, so they escape from deeper too.</p>
</details>

<details>
<summary>3. Why is Cu brighter than Si in a BSE image of a through-via cross-section?</summary>
<p>The backscatter coefficient η increases with atomic number. Cu (Z = 29) is about 0.30 and Si (Z = 14) about 0.16, so Cu sends back roughly twice as many beam electrons.</p>
</details>

<details>
<summary>4. Why does lowering the accelerating voltage reduce charging when viewing an insulating sample?</summary>
<p>The voltage at which σ, the number of electrons leaving per incoming electron, equals 1 (E2) is 1 to 2 kV for resist and a few kV or more for oxides. Setting the voltage near it balances incoming and outgoing electrons, so almost no charge builds up. At high voltage σ < 1, so negative charge builds up and the surface potential grows to hundreds of V or more, bending the beam.</p>
</details>

<details>
<summary>5. What goes wrong when you measure the composition of a 100 nm thin film with EDS at 20 kV?</summary>
<p>At 20 kV, X-rays come from depths of several μm in Si. X-rays from the substrate under the film are picked up too, and the composition comes out wrong. Lower the accelerating voltage while keeping E₀/E_c at about 2, or measure a thinned sample with TEM-EDS.</p>
</details>

<details>
<summary>6. What is the biggest difference between SEM and TEM?</summary>
<p>An SEM focuses the beam to a point and counts the signal coming out of the surface at each point. A TEM sends electrons of hundreds of kV through a thin sample, and lenses form an image from the transmitted electrons. A thin sample reducing the spread is only a precondition; atomic arrangements become visible because the lenses turn phase differences in the transmitted electron wave into an image. TEM also has a STEM mode that focuses the beam to a point and scans it.</p>
</details>
