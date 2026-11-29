---
title: Ductility and DBTT
group: Mechanical properties
summary: Ductility measures how much a material deforms plastically before it breaks. BCC metals shift from ductile to brittle fracture as the temperature drops, and the temperature at that boundary is the DBTT.
tags:
  - Mechanical properties
  - Ductility
  - DBTT
---

Anything without a label is covered in Materials Science (at the level of the Callister textbook). Parts taught in more advanced courses carry the course name, like <span class="lv">Course</span>. Course names vary a little from school to school.

## Starting point

The table on the [FCC, BCC](/concepts/fcc-bcc) page says "Low-temperature behavior: FCC stays ductile, BCC has a DBTT." The atomic-level reasons are covered there. What that page doesn't cover is how ductility is measured, or which test determines the DBTT. This page collects those measurement concepts.

## The stress-strain curve

A tensile test pulls a specimen from both ends and records the load F and the extension Δl. Dividing by the original cross-sectional area A₀ and the original length l₀ gives the engineering stress σ = F/A₀ and the engineering strain ε = Δl/l₀. Plotting one against the other gives the engineering stress-strain curve.

<figure class="fig">
<svg viewBox="0 0 560 300" style="width:min(560px,100%)" role="img" aria-label="Engineering stress-strain curve. The ductile metal curve runs through the elastic region, the yield strength set by the 0.2% offset, uniform plastic deformation, UTS, necking, and fracture; the area under the curve is the toughness. The brittle material curve rises in a straight line and fractures right away">
<path d="M60 250L88 118Q100 98 140 86Q230 62 300 60Q380 62 440 112L440 250Z" fill="currentColor" opacity="0.08"/>
<g stroke="currentColor" stroke-width="1.2" fill="none">
<path d="M60 20V250H530"/>
</g>
<path d="M60 250L88 118Q100 98 140 86Q230 62 300 60Q380 62 440 112" fill="none" stroke="currentColor" stroke-width="2"/>
<path d="M72 250L105 94" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="4 3" opacity="0.7"/>
<path d="M440 112L411 250" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="4 3" opacity="0.7"/>
<path d="M60 250L95 50" fill="none" stroke="var(--accent)" stroke-width="2"/>
<g stroke="var(--accent)" stroke-width="2"><path d="M90 45L100 55M100 45L90 55"/></g>
<g stroke="currentColor" stroke-width="2"><path d="M435 107L445 117M445 107L435 117"/></g>
<g fill="currentColor"><circle cx="103" cy="104" r="3.5"/><circle cx="300" cy="60" r="3.5"/></g>
<g stroke="currentColor" stroke-width="1" fill="none"><path d="M60 276H411M64 272L60 276L64 280M407 272L411 276L407 280"/></g>
<g font-size="11" fill="currentColor">
<text x="20" y="140" transform="rotate(-90 20 140)" text-anchor="middle">Engineering stress σ</text>
<text x="530" y="266" text-anchor="end">Engineering strain ε</text>
<text x="72" y="266" text-anchor="middle" font-size="10">0.2%</text>
<text x="235" y="293" text-anchor="middle">%EL (permanent strain left after fracture)</text>
<text x="100" y="200">Elastic (E = σ/ε)</text>
<text x="112" y="140">σ_y (0.2% offset)</text>
<text x="150" y="110">Uniform plastic deformation</text>
<text x="300" y="46" text-anchor="middle">UTS</text>
<text x="385" y="56">Necking</text>
<text x="456" y="116">Fracture</text>
<text x="330" y="102">Ductile metal</text>
<text x="290" y="212" text-anchor="middle">Area under the curve = toughness</text>
<text x="112" y="46" fill="var(--accent)">Brittle material</text>
</g>
</svg>
<figcaption>Navy is a ductile metal, red is a brittle material. The 0.2% offset is exaggerated for readability. When the load is removed after fracture, the elastic strain springs back (right dashed line), so %EL is measured from the length that remains. The axes are left without numbers on purpose.</figcaption>
</figure>

Read the curve from left to right.

- **Elastic region.** σ and ε are proportional, and the specimen returns to its original length when unloaded. The slope is Young's modulus E = σ/ε.
- **Yield strength σ_y.** The stress at which the curve leaves the straight line and plastic deformation begins. Most metals have no sharp knee, so σ_y is taken where a line parallel to the elastic line, shifted by a strain of 0.002 (0.2%), meets the curve. This is the 0.2% offset method.
- **Uniform plastic deformation.** The whole specimen thins evenly as it stretches. Dislocations pile up and cause strain hardening, so the stress keeps rising.
- **Ultimate tensile strength (UTS).** The highest point of the curve. From here on, hardening can no longer keep up with the shrinking cross-section.
- **Necking.** Deformation concentrates in one spot, and only that part narrows. The real cross-section shrinks, but σ is still divided by the original area A₀, so the engineering stress falls. The true stress in the neck keeps rising.
- **Fracture.** The specimen breaks at the neck.

### Measures of ductility and toughness

Ductility is measured by how much plastic deformation occurred before fracture. Two values are used.

| Value | Definition | Notes |
|---|---|---|
| %EL (elongation) | (l_f − l₀) / l₀ × 100 | l_f is measured by fitting the two broken pieces back together. The gauge length l₀ must be reported for values to be comparable |
| %RA (reduction in area) | (A₀ − A_f) / A₀ × 100 | A_f is the cross-sectional area at the fracture surface. Shows how deep the neck went |

%EL depends on l₀ because of necking. The part of the extension that comes from the necked region is roughly constant regardless of l₀. So the shorter l₀ is, the larger that share becomes, and the higher %EL comes out.

Toughness is the energy absorbed per unit volume up to fracture, which is the area under the curve. The area is large only when a material has both strength and ductility. A brittle material (red line) may reach a high σ, but it breaks without plastic deformation, so its area is small.

| Property | Where to look on the curve | What it asks |
|---|---|---|
| Strength | Height of σ_y and UTS | How much stress can it carry? |
| Ductility | Horizontal length up to fracture | How far does it stretch before breaking? |
| Toughness | Area under the curve | How much energy does it absorb before breaking? |

## Ductile and brittle fracture

The fracture surface tells you which way a part broke.

| | Ductile fracture | Brittle fracture |
|---|---|---|
| Deformation before fracture | Large plastic deformation, including necking | Almost no plastic deformation |
| Crack growth | Slow and stable. Grows only if more load is applied | Fast and unstable. Once started, it grows on its own |
| Mechanism | Microvoids form inside, grow, and join up (microvoid coalescence) | Cleavage along specific crystal planes (transgranular), or intergranular fracture along grain boundaries |
| Macroscopic shape | Cup-and-cone. Flat in the middle, with a 45° shear lip around the edge | A flat surface perpendicular to the load |
| Under magnification (SEM) | Densely packed concave dimples | Shiny flat facets and river patterns that branch like tributaries |

A cup-and-cone forms in sequence. Microvoids first form at the center of the neck and join up into a crack perpendicular to the load. The crack grows outward, and the remaining outer ring breaks at about 45°, the direction of maximum shear stress.

Brittle fracture is dangerous because it gives no warning. In ductile fracture you can see the part stretch and narrow, but in brittle fracture a crack starting at a notch or flaw can cross the whole section in an instant, even at an engineering stress below σ_y.

## The Charpy impact test and DBTT

A tensile test pulls slowly. Real structures tend to break when there is a notch, the load comes fast, and the temperature is low. The Charpy impact test applies all three conditions at once.

- A V-shaped notch (V-notch) is cut in the middle of a square bar specimen.
- A pendulum hammer is released from a set height and strikes the side opposite the notch.
- After the hammer breaks through the specimen, it swings up to a lower height than where it started. The difference in potential energy is the energy the specimen absorbed, in J.

Repeat the same test at many temperatures and plot the absorbed energy against temperature, and each material gives a different shape.

<figure class="fig">
<svg viewBox="0 0 560 270" style="width:min(560px,100%)" role="img" aria-label="Charpy absorbed energy versus temperature. FCC is high and flat at all temperatures. BCC follows an S-shaped curve from the upper shelf at high temperature through the transition region to the lower shelf at low temperature, with the DBTT at the midpoint. High-strength materials and many HCP metals are low throughout">
<g stroke="currentColor" stroke-width="1.2" fill="none"><path d="M60 20V240H530"/></g>
<path d="M70 60H520" fill="none" stroke="currentColor" stroke-width="2"/>
<path d="M70 195H220C280 195 280 100 340 100H520" fill="none" stroke="var(--accent)" stroke-width="2"/>
<path d="M70 222H520" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.5"/>
<path d="M280 147.5V240" fill="none" stroke="var(--accent)" stroke-width="1" stroke-dasharray="4 3"/>
<circle cx="280" cy="147.5" r="3.5" fill="var(--accent)"/>
<g font-size="11" fill="currentColor">
<text x="20" y="130" transform="rotate(-90 20 130)" text-anchor="middle">Absorbed energy (J)</text>
<text x="530" y="256" text-anchor="end">Temperature T</text>
<text x="280" y="256" text-anchor="middle" fill="var(--accent)">DBTT</text>
<text x="520" y="46" text-anchor="end">FCC (Cu, Al, Ni, etc.)</text>
<text x="520" y="86" text-anchor="end" fill="var(--accent)">BCC (low-carbon steel, etc.)</text>
<text x="360" y="122">Upper shelf (ductile)</text>
<text x="80" y="181">Lower shelf (brittle)</text>
<text x="262" y="124" text-anchor="end">Transition</text>
<text x="262" y="140" text-anchor="end">region</text>
<text x="520" y="209" text-anchor="end" opacity="0.7">High-strength materials, many HCP metals</text>
</g>
</svg>
<figcaption>A schematic showing shape only. The thick navy line is FCC, red is BCC, and the faded line is high-strength materials and many HCP metals. Here the DBTT is taken at the energy halfway between the upper and lower shelves.</figcaption>
</figure>

- **FCC.** Absorbed energy stays high as the temperature drops. The fracture surface stays ductile all the way down.
- **BCC.** On the high-temperature side there is a high, flat upper shelf, and the fracture surface is ductile, covered in dimples. On the low-temperature lower shelf, the energy is low and the fracture surface is cleavage. In the transition region between them, the energy drops steeply and the fracture surface shows a mix of ductile and brittle areas.
- **High-strength materials, many HCP metals.** Absorbed energy often stays low across the whole temperature range. With high strength, σ_y is already high, leaving little room for plastic deformation at the crack tip to absorb energy.

### DBTT is not a single number

DBTT (ductile-to-brittle transition temperature) is the name given to one temperature picked from within the transition region. Because the transition region itself spans a range of temperatures, which point gets picked depends on convention. Three criteria are common.

| Criterion | How it is set |
|---|---|
| Mid-energy | The temperature at which the energy is halfway between the upper and lower shelf energies |
| Fixed energy | The temperature at which the absorbed energy reaches a set value. 27 J is common, and some standards use 40 J or 60 J ([tec-science](https://www.tec-science.com/?p=3296), [TWI](https://www.twi-global.com/technical-knowledge/job-knowledge/mechanical-testing-notched-bar-or-impact-testing-071)) |
| Fracture appearance | The temperature at which 50% of the fracture surface is ductile (shear). Called FATT (fracture appearance transition temperature) |

Even for the same steel, different criteria give different DBTT values. When comparing DBTTs, first check which criterion each value was set by.

### What raises and lowers the DBTT

<span class="lv">Mechanical Behavior of Materials</span>

Even within the same BCC steel, the DBTT shifts with microstructure and conditions.

| Factor | Effect on DBTT |
|---|---|
| Larger grain size | Raises it |
| Grain refinement | Lowers it. One of the rare ways to raise strength and toughness at the same time |
| Higher C and P content | Raises it |
| Faster strain rate | Raises it. This is why impact loads are more dangerous than static loads |
| Sharper notch | Raises it. Stress concentrates at the notch tip and the stress state becomes triaxial |
| Neutron irradiation | Raises it. A key item in managing reactor pressure vessel steel |

### Wartime ship fractures

During World War II the United States mass-produced welded cargo ships such as the Liberty ships, along with T2 tankers. Some of them cracked or broke in two in cold weather and cold water. The causes cited include the high sulfur and phosphorus content of the steel at the time, weak and brittle welds and heat-affected zones, and stress concentrators such as notches and square hatch corners ([Mariners' Museum](https://www.marinersmuseum.org/2021/01/brittle-fracture-when-ships-split-in-two/)).

A well-known case is the T2 tanker SS Schenectady. On the night of January 16, 1943, a few days after sea trials, it broke in two amidships while moored at the outfitting dock in Portland in the United States. The crack started at a defective weld in a deck area where the design concentrated stress. The final report named steel that was notch-sensitive at service temperature as the cause ([TWI](https://www.twi-global.com/media-and-events/insights/schenectady-t2-tanker)). The ship wasn't out at sea taking heavy waves. After these failures, notch toughness requirements entered steel specifications, and fracture mechanics research began in earnest.

## Why only BCC has a transition

<span class="lv">Mechanical Behavior of Materials</span>

The atomic-level reasons are covered in [FCC, BCC](/concepts/fcc-bcc). In short, the core of a BCC screw dislocation is non-planar, spread toward three planes, so it moves only by forming kink pairs through thermal activation. That makes σ_y rise steeply as the temperature drops. In FCC the core is spread flat on the close-packed plane, so σ_y barely depends on temperature.

The cleavage stress σ_f, on the other hand, is about breaking atomic bonds and changes little with temperature. Plot the two curves together and you can see where the transition comes from.

<figure class="fig">
<svg viewBox="0 0 520 260" style="width:min(520px,100%)" role="img" aria-label="Yield strength and cleavage stress versus temperature. The yield strength curve rises steeply toward low temperature while the cleavage stress is nearly flat. The temperature where the two lines meet is the DBTT, with the brittle region to the left and the ductile region to the right">
<g stroke="currentColor" stroke-width="1.2" fill="none"><path d="M60 20V230H500"/></g>
<path d="M70 30C170 160 240 190 500 200" fill="none" stroke="currentColor" stroke-width="2"/>
<path d="M70 142L500 136" fill="none" stroke="var(--accent)" stroke-width="2"/>
<path d="M185 140V230" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="4 3" opacity="0.7"/>
<circle cx="185" cy="140" r="3.5" fill="currentColor"/>
<g font-size="11" fill="currentColor">
<text x="20" y="125" transform="rotate(-90 20 125)" text-anchor="middle">Stress σ</text>
<text x="500" y="248" text-anchor="end">Temperature T</text>
<text x="185" y="248" text-anchor="middle">DBTT</text>
<text x="100" y="42">σ_y(T): yield strength</text>
<text x="500" y="122" text-anchor="end" fill="var(--accent)">σ_f: cleavage stress</text>
<text x="122" y="195" text-anchor="middle">Brittle</text>
<text x="122" y="210" text-anchor="middle" font-size="10">σ_y &gt; σ_f</text>
<text x="380" y="160" text-anchor="middle">Ductile</text>
<text x="380" y="175" text-anchor="middle" font-size="10">σ_y &lt; σ_f</text>
</g>
</svg>
<figcaption>Schematic for a BCC metal. Navy is σ_y(T), red is the nearly flat σ_f. Below the temperature where the two lines cross, cleavage happens before plastic deformation. A diagram that explains the transition this way is called a Yoffe diagram, or Cottrell's transition model.</figcaption>
</figure>

In the high-temperature region on the right, σ_y is lower than σ_f. Even when stress concentrates at a crack tip, the material yields first, relieves the stress through plastic deformation, and ends in ductile fracture. When the temperature drops and σ_y exceeds σ_f, a cleavage crack grows before the material can yield. The factor table above can be read from this diagram too. Grain refinement raises σ_f more than σ_y and moves the crossing point to the left; a fast strain rate lifts the σ_y curve and moves the crossing point to the right. In FCC the σ_y curve is low and flat, so it never meets σ_f.

## In packaging

<span class="lv">Electronic Packaging</span>

Metals in a package mostly break in two situations. One is thermal cycling. The chip, substrate, solder, and Cu wiring all have different CTEs, so every temperature swing puts cyclic strain on the solder joints and Cu interconnects. The other is drop/impact loading. When a handheld device is dropped, the joints see a short, fast load, and as shown above, a fast strain rate pushes toward brittle behavior.

SAC (Sn-Ag-Cu) lead-free solders are mostly Sn. β-Sn, the form stable at room temperature, has a body-centered tetragonal structure, not FCC. There are reports that SAC305 solder joints change from ductile fracture with visible dimples to brittle fracture at cryogenic temperatures, explained in terms of the asymmetric tetragonal structure of β-Sn ([HIT research summary](https://scholar.hit.edu.cn/en/publications/mechanical-properties-and-fracture-mechanisms-of-sn-30ag-05cu-sol/)). The reported transition temperature varies between studies with specimen size, test method, and the criterion used to define the transition. So packages for cryogenic or low-temperature impact environments have the low-temperature impact behavior of their solder checked separately.

Sn also has a different low-temperature phenomenon called tin pest. Below 13.2 ℃, metallic β-Sn (white tin, tetragonal) can transform into semiconducting α-Sn (grey tin, cubic), growing about 27% in volume and crumbling to powder ([CALCE](https://calce.umd.edu/tin-pests)). The transformation is slow to start and reportedly fastest around −30 to −40 ℃. In Sn-Pb solder, Pb and impurities suppressed it, and there was concern that lead-free solders offer weaker protection. The same CALCE material notes that the transformation is observed in bulk specimens, but real solder joints hold up well thanks to the constraint around them, and no field cases of tin pest have been reported. Tin pest is a phase transformation, while the DBTT is a change in fracture mode within the same phase, so the two should be kept apart.

## Check yourself

These are questions people often get wrong. Think of your answer first, then open it.

<details>
<summary>1. Which part of the curve do strength, ductility, and toughness each refer to?</summary>
<p>Strength is the height of σ_y and UTS, ductility is how far the specimen stretched before fracture (the horizontal length), and toughness is the area under the curve. Toughness is large only when both height and length are there.</p>
</details>

<details>
<summary>2. Does a material with high yield strength always have high toughness?</summary>
<p>No. Even with a high σ_y, if it breaks right away without plastic deformation, the area under the curve is small. High-strength steels that show low absorbed energy across the whole temperature range in the Charpy test are an example.</p>
</details>

<details>
<summary>3. Why do FCC metals have almost no DBTT?</summary>
<p>In FCC the dislocation core is spread flat on the close-packed plane, so σ_y barely depends on temperature. Even as the temperature drops, σ_y does not exceed the cleavage stress σ_f, so the material keeps yielding at the crack tip and relieving the stress.</p>
</details>

<details>
<summary>4. Is the DBTT a single fixed value for each material?</summary>
<p>No. The transition is a region with a range of temperatures, and the DBTT is one point within it chosen by a criterion. The value depends on whether mid-energy, a fixed energy such as 27 J, or 50% fracture appearance (FATT) was used. Even for the same material it shifts with grain size, strain rate, and notch shape.</p>
</details>

<details>
<summary>5. %EL measured on the same material came out different for different specimens. Why?</summary>
<p>The gauge length l₀ may have differed. The elongation from the necked region is roughly constant regardless of l₀, so the shorter l₀ is, the larger that share becomes and the higher %EL comes out. When comparing %EL, report the gauge length with it. %RA looks only at the cross-section at fracture, so it is less affected.</p>
</details>

<details>
<summary>6. Once necking starts, the engineering stress goes down. Has the material become weaker?</summary>
<p>No. Engineering stress is divided by the original area A₀, so it does not account for the real cross-section shrinking as the neck forms. The true stress in the neck keeps rising until fracture.</p>
</details>
