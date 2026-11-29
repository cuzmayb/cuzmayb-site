---
title: Close-packed planes and directions
group: Crystal structure
summary: Write directions and planes with Miller indices, then compute linear and planar density to find the densest plane and direction in each structure. The same arithmetic explains slip systems and why Si wafer orientations behave differently.
tags:
  - Crystal structure
  - Miller indices
---

Anything without a label is covered in Materials Science (at the level of the Callister textbook). Parts taught in more advanced courses carry the course name, like <span class="lv">Course</span>. Course names vary a little from school to school.

## Lines and planes

When we say "which way" in a crystal, we mean one of two things. A direction is a line drawn through the crystal, and a plane is a flat surface that cuts through it. A close-packed direction is one along which atoms sit in a row, touching with no gaps. A close-packed plane is the plane on which atoms are packed most densely.

They are measured in different units, too. Directions are measured in atoms per length, planes in atoms per area. The unit cells of FCC, BCC, and HCP are covered on the [FCC, BCC](/concepts/fcc-bcc) page; here we draw directions and planes on top of them.

## Writing Miller indices

Miller indices describe directions and planes in coordinates where the lattice parameter is set to 1.

**Directions.** Subtract the start coordinates from the end coordinates and reduce to the smallest integer ratio. Going from the origin to (1,1,0) gives [110]. Going from (1,0,0) to (0,1,0) gives (0,1,0) − (1,0,0) = (−1,1,0), so the direction is [−1 1 0]. Textbooks write negatives with a bar over the digit; this page writes −1 instead.

**Planes.** There are three steps. Read where the plane cuts the x, y, and z axes (∞ if it is parallel to an axis), take the reciprocals, and clear any fractions to get integers. If the plane passes through the origin, the intercept is 0 and can't be read. In that case, move the origin to a neighboring corner and read it from there.

| Intercepts | Reciprocals | Miller indices |
|---|---|---|
| 1, 1, 1 | 1, 1, 1 | (111) |
| 1, ∞, ∞ | 1, 0, 0 | (100) |
| 1, 1, ∞ | 1, 1, 0 | (110) |
| ½, 1, ∞ | 2, 1, 0 | (210) |

The shape of the brackets changes the meaning.

| Notation | Meaning | Example |
|---|---|---|
| [uvw] | A single direction | [110] |
| ⟨uvw⟩ | A family of symmetry-equivalent directions | ⟨110⟩: [110], [1 −1 0], [101], [0 1 −1], and so on |
| (hkl) | A single plane | (111) |
| {hkl} | A family of symmetry-equivalent planes | {111}: (111), (−1 1 1), (1 −1 1), (1 1 −1) |

{111} is made up of four planes that are not parallel to each other. (−1 −1 −1) is parallel to (111), so it counts as the same plane in the family.

Two rules come up again and again below.

- A direction [uvw] lies in a plane (hkl) when hu + kv + lw = 0. This holds in every crystal system.
- In a cubic crystal, the direction [hkl] is perpendicular to the plane (hkl). In other crystal systems this generally does not hold.

HCP uses four-axis Miller-Bravais indices (hkil), with i = −(h + k). The basal plane is (0001), and the directions along which atoms touch in the basal plane are ⟨1 1 −2 0⟩.

## Linear density and planar density

The two quantities are defined as follows.

- Linear density LD = number of atoms centered on the direction vector ÷ length of the vector
- Planar density PD = number of atoms centered on the plane ÷ area of the plane

Only atoms whose centers lie exactly on the line or plane are counted. An atom that merely grazes the section does not count. Atoms at the two ends of a segment count as half each. An atom at a corner of a plane patch counts in proportion to the corner angle, so a square corner contributes ¼ (90°/360°) and an equilateral triangle corner contributes 1/6 (60°/360°).

The lattice parameter and the atomic radius r are related by a = 2<math><msqrt><mn>2</mn></msqrt></math> r for FCC and a = 4r/<math><msqrt><mn>3</mn></msqrt></math> for BCC.

| Structure | Direction | Vector length | Atoms | LD |
|---|---|---|---|---|
| FCC | [100] | a = 2<math><msqrt><mn>2</mn></msqrt></math> r | ½ at each end × 2 = 1 | 1/(2<math><msqrt><mn>2</mn></msqrt></math> r) ≈ 0.354/r |
| FCC | [110] | <math><msqrt><mn>2</mn></msqrt></math> a = 4r | ½ at each end × 2 + 1 face center = 2 | 1/(2r) = 0.500/r |
| BCC | [100] | a = 4r/<math><msqrt><mn>3</mn></msqrt></math> | 1 | <math><msqrt><mn>3</mn></msqrt></math>/(4r) ≈ 0.433/r |
| BCC | [110] | <math><msqrt><mn>2</mn></msqrt></math> a | 1 (the body center is not on the face diagonal) | <math><msqrt><mn>3</mn></msqrt></math>/(4<math><msqrt><mn>2</mn></msqrt></math> r) ≈ 0.306/r |
| BCC | [111] | <math><msqrt><mn>3</mn></msqrt></math> a = 4r | ½ at each end × 2 + 1 body center = 2 | 1/(2r) = 0.500/r |

1/(2r) is the value for a row of atoms touching in a line, so LD can never exceed it. A direction with LD = 1/(2r) is a close-packed direction.

| Structure | Plane | Area | Atoms | PD |
|---|---|---|---|---|
| FCC | (100) | a² = 8r² | ¼ at each corner × 4 + 1 face center = 2 | 1/(4r²) = 0.250/r² |
| FCC | (111) | Equilateral triangle with side 4r: 4<math><msqrt><mn>3</mn></msqrt></math> r² | 1/6 at each corner × 3 + ½ at each edge midpoint × 3 = 2 | 1/(2<math><msqrt><mn>3</mn></msqrt></math> r²) ≈ 0.289/r² |
| BCC | (100) | a² = 16r²/3 | ¼ at each corner × 4 = 1 | 3/(16r²) ≈ 0.188/r² |
| BCC | (110) | a × <math><msqrt><mn>2</mn></msqrt></math> a = 16<math><msqrt><mn>2</mn></msqrt></math> r²/3 | ¼ at each corner × 4 + 1 body center = 2 | 3/(8<math><msqrt><mn>2</mn></msqrt></math> r²) ≈ 0.265/r² |

For FCC (111), count the equilateral triangle that joins three corners of the cube. All three sides are face diagonals of length <math><msqrt><mn>2</mn></msqrt></math> a = 4r, so the area is (<math><msqrt><mn>3</mn></msqrt></math>/4)(4r)² = 4<math><msqrt><mn>3</mn></msqrt></math> r². The three corner atoms contribute 1/6 each and the three face-center atoms at the middle of the sides contribute ½ each, for 2 in total.

1/(2<math><msqrt><mn>3</mn></msqrt></math> r²) is the value for the hexagonal arrangement, the densest way to pack equal circles on a plane. Each circle takes up the area of its circumscribed regular hexagon, 2<math><msqrt><mn>3</mn></msqrt></math> r². A plane with this PD is a close-packed plane. Different metals have different r, so to compare only the geometry of the structures, the table puts everything in units of 1/r².

## Close-packed planes and directions by structure

| Structure | Close-packed plane | Close-packed direction | Such directions per plane | Main slip systems |
|---|---|---|---|---|
| FCC | {111}, PD 1/(2<math><msqrt><mn>3</mn></msqrt></math> r²) | ⟨110⟩, LD 1/(2r) | 3 | {111}⟨110⟩, 4 × 3 = 12 |
| HCP | (0001), PD 1/(2<math><msqrt><mn>3</mn></msqrt></math> r²) | ⟨1 1 −2 0⟩, LD 1/(2r) | 3 | Basal slip, 1 × 3 = 3 |
| BCC | None. Even the densest, {110}, has 0.92 of the maximum PD | ⟨111⟩, LD 1/(2r) | 2 in each {110} | {110}⟨111⟩, 6 × 2 = 12 |

**FCC.** The close-packed directions ⟨110⟩ lie in the close-packed planes {111}. The triangle in the figure below is (1 −1 1), one of the {111} planes. All three sides are face diagonals, and their directions [110], [011], and [−1 0 1] satisfy 1·u − 1·v + 1·w = 0, so they lie in this plane. Atoms touch along these three sides. {111} has four non-parallel planes with three ⟨110⟩ directions each, which gives 12 slip systems.

<figure class="fig">
<svg viewBox="0 0 400 275" style="width:min(400px,100%)" role="img" aria-label="FCC unit cell with the (1 −1 1) plane shaded as a triangle and a [110] arrow along the triangle's top edge. The three corner atoms and three face-center atoms on the triangle are marked in red">
<g transform="translate(20 35)">
<path d="M200 200L60 60L270 15Z" fill="var(--accent)" opacity="0.12"/>
<g fill="none" stroke="currentColor" stroke-width="1.5">
<path d="M130 155H270M130 155V15M60 200L130 155" stroke-dasharray="4 4" opacity="0.55"/>
<path d="M60 200H200V60H60ZM200 200L270 155V15L200 60M60 60L130 15H270"/>
</g>
<path d="M200 200L60 60L270 15Z" fill="none" stroke="var(--accent)" stroke-width="1.2" opacity="0.7"/>
<g fill="currentColor" opacity="0.3">
<circle cx="200" cy="85" r="9"/><circle cx="95" cy="107.5" r="9"/><circle cx="165" cy="177.5" r="9"/><circle cx="130" cy="155" r="9"/>
</g>
<g fill="currentColor">
<circle cx="60" cy="200" r="9"/><circle cx="200" cy="60" r="9"/><circle cx="270" cy="155" r="9"/><circle cx="130" cy="15" r="9"/>
</g>
<g fill="var(--accent)">
<circle cx="200" cy="200" r="9"/><circle cx="60" cy="60" r="9"/><circle cx="270" cy="15" r="9"/><circle cx="130" cy="130" r="9"/><circle cx="165" cy="37.5" r="9"/><circle cx="235" cy="107.5" r="9"/>
</g>
<path d="M70.8 57.7L251 19.2" stroke="var(--accent)" stroke-width="2.5"/>
<path d="M259.2 17.3L251.2 23.1L249.6 15.3Z" fill="var(--accent)"/>
<g font-size="11" fill="currentColor">
<text x="200" y="230" text-anchor="middle">(1,0,0)</text>
<text x="40" y="64" text-anchor="end">(0,0,1)</text>
<text x="270" y="-9" text-anchor="middle">(1,1,1)</text>
</g>
<text x="290" y="19" font-size="12" fill="currentColor">[110]</text>
<path d="M282 178L192 166" stroke="currentColor" stroke-width="0.8"/>
<text x="287" y="186" font-size="12" fill="currentColor">(1 −1 1) plane</text>
</g>
</svg>
<figcaption>FCC unit cell and the (1 −1 1) plane, one of the {111} family. Red atoms are centered on this plane; faded atoms lie off it. The arrow is the close-packed direction [110] within the plane, running along the top-face diagonal from the corner (0,0,1) to (1,1,1). In this projection the (111) triangle is seen almost edge-on, so a plane from the same {111} family that faces the viewer was chosen instead. Atoms are drawn smaller than scale.</figcaption>
</figure>

**HCP.** The atomic arrangement of the basal plane (0001) is the same hexagonal arrangement as FCC (111), with the same PD. In HCP, though, the basal plane is the only close-packed plane orientation. Its three ⟨1 1 −2 0⟩ directions give three easy slip systems.

**BCC.** BCC does have close-packed directions. Along the body diagonal ⟨111⟩, the corner, body-center, and corner atoms touch, so LD is 1/(2r). It has no close-packed plane. The densest plane, {110}, has PD 3/(8<math><msqrt><mn>2</mn></msqrt></math> r²), which is (3/4)<math><msqrt><mn>3</mn><mo>/</mo><mn>2</mn></msqrt></math> ≈ 0.92 of the hexagonal value. On the (110) plane, the body-center atom and a corner atom are <math><msqrt><mn>3</mn></msqrt></math> a/2 = 2r apart and touch, but neighboring corner atoms along [001] are a ≈ 2.31r apart, leaving a gap of 0.31r. So each atom touches only 4 neighbors within the plane, fewer than the 6 in a hexagonal arrangement.

## Three planes at the same scale

Draw the three planes side by side with the same atomic radius and the difference in PD becomes visible.

<figure class="fig">
<svg viewBox="0 0 600 220" style="width:min(600px,100%)" role="img" aria-label="Atomic arrangements of three planes drawn with the same atomic radius. Left, the hexagonal arrangement of FCC (111); middle, the square arrangement of FCC (100); right, the centered rectangular arrangement of BCC (110). Each has its two-dimensional unit area outlined in red">
<g fill="currentColor" opacity="0.3">
<circle cx="37" cy="35" r="14"/><circle cx="65" cy="35" r="14"/><circle cx="93" cy="35" r="14"/><circle cx="121" cy="35" r="14"/><circle cx="149" cy="35" r="14"/><circle cx="51" cy="59.2" r="14"/><circle cx="79" cy="59.2" r="14"/><circle cx="107" cy="59.2" r="14"/><circle cx="135" cy="59.2" r="14"/><circle cx="163" cy="59.2" r="14"/><circle cx="37" cy="83.5" r="14"/><circle cx="65" cy="83.5" r="14"/><circle cx="93" cy="83.5" r="14"/><circle cx="121" cy="83.5" r="14"/><circle cx="149" cy="83.5" r="14"/><circle cx="51" cy="107.7" r="14"/><circle cx="79" cy="107.7" r="14"/><circle cx="107" cy="107.7" r="14"/><circle cx="135" cy="107.7" r="14"/><circle cx="163" cy="107.7" r="14"/>
<circle cx="240.6" cy="35" r="14"/><circle cx="280.2" cy="35" r="14"/><circle cx="319.8" cy="35" r="14"/><circle cx="359.4" cy="35" r="14"/><circle cx="240.6" cy="74.6" r="14"/><circle cx="280.2" cy="74.6" r="14"/><circle cx="319.8" cy="74.6" r="14"/><circle cx="359.4" cy="74.6" r="14"/><circle cx="240.6" cy="114.2" r="14"/><circle cx="280.2" cy="114.2" r="14"/><circle cx="319.8" cy="114.2" r="14"/><circle cx="359.4" cy="114.2" r="14"/><circle cx="260.4" cy="54.8" r="14"/><circle cx="300" cy="54.8" r="14"/><circle cx="339.6" cy="54.8" r="14"/><circle cx="260.4" cy="94.4" r="14"/><circle cx="300" cy="94.4" r="14"/><circle cx="339.6" cy="94.4" r="14"/>
<circle cx="431.4" cy="35" r="14"/><circle cx="477.1" cy="35" r="14"/><circle cx="522.9" cy="35" r="14"/><circle cx="568.6" cy="35" r="14"/><circle cx="431.4" cy="67.3" r="14"/><circle cx="477.1" cy="67.3" r="14"/><circle cx="522.9" cy="67.3" r="14"/><circle cx="568.6" cy="67.3" r="14"/><circle cx="431.4" cy="99.7" r="14"/><circle cx="477.1" cy="99.7" r="14"/><circle cx="522.9" cy="99.7" r="14"/><circle cx="568.6" cy="99.7" r="14"/><circle cx="431.4" cy="132" r="14"/><circle cx="477.1" cy="132" r="14"/><circle cx="522.9" cy="132" r="14"/><circle cx="568.6" cy="132" r="14"/><circle cx="454.3" cy="51.2" r="14"/><circle cx="500" cy="51.2" r="14"/><circle cx="545.7" cy="51.2" r="14"/><circle cx="454.3" cy="83.5" r="14"/><circle cx="500" cy="83.5" r="14"/><circle cx="545.7" cy="83.5" r="14"/><circle cx="454.3" cy="115.8" r="14"/><circle cx="500" cy="115.8" r="14"/><circle cx="545.7" cy="115.8" r="14"/>
</g>
<path d="M79 59.2L107 59.2L121 83.5L93 83.5ZM280.2 35L319.8 35L319.8 74.6L280.2 74.6ZM477.1 67.3L522.9 67.3L522.9 99.7L477.1 99.7Z" fill="none" stroke="var(--accent)" stroke-width="1.5"/>
<g fill="currentColor" text-anchor="middle">
<text x="100" y="172" font-size="13" font-weight="600">FCC (111)</text>
<text x="100" y="190" font-size="12">PD ≈ 0.289/r²</text>
<text x="100" y="207" font-size="11">1.00 of maximum</text>
<text x="300" y="172" font-size="13" font-weight="600">FCC (100)</text>
<text x="300" y="190" font-size="12">PD = 0.250/r²</text>
<text x="300" y="207" font-size="11">0.87 of maximum</text>
<text x="500" y="172" font-size="13" font-weight="600">BCC (110)</text>
<text x="500" y="190" font-size="12">PD ≈ 0.265/r²</text>
<text x="500" y="207" font-size="11">0.92 of maximum</text>
</g>
</svg>
<figcaption>All three planes are drawn with the same atomic radius r. The red outline is the two-dimensional unit area. FCC (111) has 1 atom in a rhombus of 2<math><msqrt><mn>3</mn></msqrt></math> r², FCC (100) has 2 in a square of 8r², and BCC (110) has 2 in a rectangle of 16<math><msqrt><mn>2</mn></msqrt></math> r²/3. Only in FCC (111) does each atom touch six neighbors. In BCC (110) you can see gaps between horizontally neighboring atoms.</figcaption>
</figure>

## Slip and Si wafers

**Slip.** Metals usually slip on the densest plane, in the densest direction. The denser the plane, the larger the interplanar spacing d; the denser the direction, the shorter the step b each slip event moves. Both make it easier for dislocations to move. FCC has 12 {111}⟨110⟩ systems that meet these conditions, so it deforms readily. BCC has no close-packed plane, so it slips along ⟨111⟩ on {110}, {112}, and {123}. Why this difference also splits their low-temperature behavior is covered in the Peierls stress and dislocation core sections of [FCC, BCC](/concepts/fcc-bcc).

<span class="lv">Semiconductor Processing</span> **Si wafers.** Si has the diamond cubic structure: an FCC lattice with two atoms, at (0,0,0) and (¼,¼,¼), on each lattice point. The lattice parameter is 5.431 Å. Planar density is counted per single atomic layer, as follows.

- (100): Like the (100) plane of the FCC lattice, there are 2 atoms in a². The (¼,¼,¼) atoms sit on a different plane a/4 away.
- (110): In an a × <math><msqrt><mn>2</mn></msqrt></math> a rectangle, 2 lattice atoms and 2 (¼,¼,¼) atoms lie on the same plane, for 4 in total.
- (111): Only the lattice atoms lie in one layer, 1 per area of <math><msqrt><mn>3</mn></msqrt></math> a²/4. The (¼,¼,¼) atoms sit just below the next lattice plane, and the two layers form a pair (a bilayer). The table counts one layer of the pair.

| Plane | Atoms / area | Planar density (cm⁻²) | Broken bonds per surface atom | Broken bond density (cm⁻²) |
|---|---|---|---|---|
| (100) | 2/a² | 6.78 × 10¹⁴ | 2 | 1.36 × 10¹⁵ |
| (110) | 4/(<math><msqrt><mn>2</mn></msqrt></math> a²) | 9.59 × 10¹⁴ | 1 | 9.59 × 10¹⁴ |
| (111) | 4/(<math><msqrt><mn>3</mn></msqrt></math> a²) | 7.83 × 10¹⁴ | 1 | 7.83 × 10¹⁴ |

Looking at a single atomic layer, (110) is the densest. Yet the plane that matters most in processing is {111}.

- **Cleavage.** Si cleaves most easily along {111}. Splitting the wide gap between bilayers breaks only one bond per atom, and the number of broken bonds per area is the lowest of the three planes. The surface energy is correspondingly low.
- **KOH etch stop.** In wet etching with an alkaline solution such as KOH, {111} etches far more slowly than (100). A {111} surface atom has three of its four bonds tied to the layer below, while a (100) atom has two. This difference in bond count is the usual explanation, though the detailed mechanism varies between models. Open a mask on a (100) wafer and etch, and {111} planes remain as the sidewalls. The angle between the (100) and (111) normals comes from cos θ = 1/<math><msqrt><mn>3</mn></msqrt></math> and is 54.74°, giving V-grooves and cavities at that angle.

Why MOSFETs use (100) wafers, and how the thermal oxidation rate depends on orientation, are covered in the semiconductor section of [FCC, BCC](/concepts/fcc-bcc).

## Check yourself

These are questions people often get wrong. Think of your answer first, then open it.

<details>
<summary>1. BCC has a close-packed direction but no close-packed plane. How is that possible?</summary>
<p>Directions and planes are judged separately. Along ⟨111⟩ the atoms touch, so LD reaches the maximum of 1/(2r). For planes, even in the densest, {110}, each atom touches only 4 neighbors within the plane, and PD is about 0.92 of the hexagonal arrangement. The structure has touching rows, but those rows can't be laid down in a hexagonal pattern.</p>
</details>

<details>
<summary>2. In a cubic crystal, are (100) and (001) the same plane?</summary>
<p>They are different planes, but they are symmetry-equivalent, so both belong to {100} and have the same PD. That is because a = b = c and the three axes are symmetric. In a tetragonal structure where c differs (for example martensite, which is BCT), (100) and (001) are not equivalent.</p>
</details>

<details>
<summary>3. We said "⟨110⟩ lies in {111}." Does that mean [110] lies in (111)?</summary>
<p>No. 1·1 + 1·1 + 1·0 = 2, so hu + kv + lw = 0 is not satisfied. The ⟨110⟩ directions in (111) are [1 −1 0], [1 0 −1], and [0 1 −1]. When we describe a relationship between families, it means that some members of the direction family lie in each plane.</p>
</details>

<details>
<summary>4. In a cubic crystal, how are the direction [111] and the plane (111) related?</summary>
<p>They are perpendicular. In cubic crystals, the direction with the same indices is the plane normal. In crystal systems with unequal axis lengths or angles, such as HCP or tetragonal, this generally does not hold.</p>
</details>

<details>
<summary>5. In Si, {111} is the etch stop and the cleavage plane. Is it the most densely packed plane?</summary>
<p>No. Per single atomic layer, (110) has the highest planar density at 9.59 × 10¹⁴ cm⁻², and (111) has 7.83 × 10¹⁴ cm⁻². {111} is special because its surface atoms are held to the layer below by three bonds, and splitting between bilayers breaks the lowest density of bonds. Carrying the close-packed plane logic of metals straight over to a covalent crystal gives the wrong answer.</p>
</details>

<details>
<summary>6. Does the plane with the highest planar density also oxidize fastest?</summary>
<p>It's not that simple. The interface reaction rate is explained starting from the atomic density at the interface, but in the thick-oxide regime the oxidation rate order is (111) &gt; (110) &gt; (100), which does not match the planar density order (110) &gt; (111) &gt; (100). Factors such as oxide stress have to be added to get the order right. Details are in the thermal oxidation section of <a href="/concepts/fcc-bcc">FCC, BCC</a>.</p>
</details>
