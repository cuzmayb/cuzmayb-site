---
title: FCC, BCC
group: Crystal structure
summary: The differences in properties between FCC and BCC come from the close-packed plane and the APF (atomic packing factor).
tags:
  - Crystal structure
  - FCC
  - BCC
---

Anything without a label is covered in Materials Science (at the level of the Callister textbook). Parts taught in more advanced courses carry the course name, like <span class="lv">Course</span>. Course names vary a little from school to school.

## Looking for the real meaning

When I first studied FCC and BCC, I memorized the number of atoms, the coordination number, and the APF. FCC 0.74, BCC 0.68. Then I moved on, thinking "it's denser, so its properties must differ."

The number of slip systems is where I got stuck. FCC has 12, while BCC has up to 48, depending on how you count. If BCC has more paths to slip along, why does it stretch less, and why does it even break at low temperature?

Memorizing atom counts, close-packed planes, and APF did not tell me how the properties of FCC and BCC are decided. So I went back to the principles. This page sets down what I understood the second time around.

## What the two structures look like

FCC (face-centered cubic) has atoms at the 8 corners of a cubic unit cell and at the centers of its 6 faces. BCC (body-centered cubic) has atoms at the 8 corners and at 1 point in the very center of the cube.

<figure class="fig">
<svg viewBox="0 0 680 270" style="width:min(680px,100%)" role="img" aria-label="Left, FCC unit cell: eight corner atoms and six face-center atoms, with the front-face diagonal marked. Right, BCC unit cell: eight corner atoms and one body-center atom, with the body diagonal marked">
<g fill="none" stroke="currentColor" stroke-width="1.5">
<path d="M130 155H270M130 155V15M60 200L130 155" stroke-dasharray="4 4" opacity="0.55"/>
<path d="M60 200H200V60H60ZM200 200L270 155V15L200 60M60 60L130 15H270"/>
<path d="M60 200L200 60M60 60L200 200" stroke="var(--accent)" stroke-dasharray="2 4" opacity="0.8"/>
<path d="M60 60L270 15M130 15L200 60" stroke="var(--accent)" stroke-dasharray="2 4" opacity="0.35"/>
</g>
<g fill="var(--accent)" opacity="0.4">
<circle cx="200" cy="85" r="10"/><circle cx="95" cy="107.5" r="10"/><circle cx="165" cy="177.5" r="10"/>
</g>
<g fill="var(--accent)">
<circle cx="130" cy="130" r="10"/><circle cx="235" cy="107.5" r="10"/><circle cx="165" cy="37.5" r="10"/>
</g>
<circle cx="130" cy="155" r="10" fill="currentColor" opacity="0.4"/>
<g fill="currentColor">
<circle cx="60" cy="200" r="10"/><circle cx="200" cy="200" r="10"/><circle cx="200" cy="60" r="10"/><circle cx="60" cy="60" r="10"/><circle cx="270" cy="155" r="10"/><circle cx="270" cy="15" r="10"/><circle cx="130" cy="15" r="10"/>
</g>
<text x="130" y="228" font-size="13" text-anchor="middle" fill="currentColor">a</text>
<text x="165" y="258" font-size="15" text-anchor="middle" font-weight="600" fill="currentColor">FCC</text>
<g transform="translate(340 0)">
<g fill="none" stroke="currentColor" stroke-width="1.5">
<path d="M130 155H270M130 155V15M60 200L130 155" stroke-dasharray="4 4" opacity="0.55"/>
<path d="M60 200H200V60H60ZM200 200L270 155V15L200 60M60 60L130 15H270"/>
<path d="M60 200L270 15" stroke="var(--accent)" stroke-dasharray="2 4" opacity="0.8"/>
</g>
<circle cx="165" cy="107.5" r="10" fill="var(--accent)"/>
<circle cx="130" cy="155" r="10" fill="currentColor" opacity="0.4"/>
<g fill="currentColor">
<circle cx="60" cy="200" r="10"/><circle cx="200" cy="200" r="10"/><circle cx="200" cy="60" r="10"/><circle cx="60" cy="60" r="10"/><circle cx="270" cy="155" r="10"/><circle cx="270" cy="15" r="10"/><circle cx="130" cy="15" r="10"/>
</g>
<text x="130" y="228" font-size="13" text-anchor="middle" fill="currentColor">a</text>
<text x="165" y="258" font-size="15" text-anchor="middle" font-weight="600" fill="currentColor">BCC</text>
</g>
</svg>
<figcaption>Navy marks the corner atoms, red the face-center (FCC) and body-center (BCC) atoms. Gray dashed edges and faded atoms are hidden at the back. The red dotted lines are the directions in which atoms touch: the face diagonal (⟨110⟩) in FCC and the body diagonal (⟨111⟩) in BCC. Atoms are drawn smaller than scale so the cell is easier to see.</figcaption>
</figure>

## By the numbers

| Item | FCC | BCC |
|---|---|---|
| Atoms per unit cell | 8 × 1/8 + 6 × 1/2 = 4 | 8 × 1/8 + 1 = 2 |
| coordination number | 12 | 8 |
| Direction in which atoms touch | Face diagonal: <math><msqrt><mn>2</mn></msqrt></math> a = 4r | Body diagonal: <math><msqrt><mn>3</mn></msqrt></math> a = 4r |
| lattice parameter and atomic radius | a = 2<math><msqrt><mn>2</mn></msqrt></math> r | a = 4r/<math><msqrt><mn>3</mn></msqrt></math> |
| APF | π/(3<math><msqrt><mn>2</mn></msqrt></math>) ≈ 0.74 | π<math><msqrt><mn>3</mn></msqrt></math>/8 ≈ 0.68 |
| [close-packed plane](/concepts/close-packed) | {111} | None ({110} is the densest, but not close-packed) |
| [close-packed direction](/concepts/close-packed) | ⟨110⟩ | ⟨111⟩ |
| Main slip systems | {111}⟨110⟩, 12 | {110}⟨111⟩, 12; 48 counting {112} and {123} |
| [Low-temperature behavior](/concepts/ductility-dbtt) | Stays ductile | DBTT (ductile-to-brittle transition) |
| Typical metals | <span class="semi">Cu</span>, <span class="semi">Al</span>, <span class="semi">Ni</span>, <span class="semi">Ag</span>, <span class="semi">Au</span>, γ-Fe | α-Fe, <span class="semi">Cr</span>, Mo, <span class="semi">W</span>, <span class="semi">Ta</span>, V, Nb |

Metals in red are used in semiconductor interconnects, processing, and packaging. Where each one is used is listed in the table "Metals used in semiconductor interconnects and packaging" just below.

To see where the numbers in the table come from, open the sections below. Each calculation builds on the one above it.

<details>
<summary>Counting atoms per unit cell</summary>

Unit cells stack like bricks with no gaps. So an atom on a unit cell boundary (a corner or a face) is shared with the neighboring cells that share that boundary. All you need to count is how many unit cells share one atom.

- **Corner:** When cubes are stacked, 8 of them meet at one corner (2 front-back × 2 left-right × 2 up-down). So one unit cell's share of a corner atom is 1/8.
- **Face:** Exactly two unit cells meet at each face. So the share is 1/2.
- **Inside:** An atom fully inside the unit cell belongs to that cell alone. The share is 1.

<figure class="fig">
<svg viewBox="0 0 620 270" style="width:min(620px,100%)" role="img" aria-label="Planes cutting atoms. A corner atom is cut by three planes into 8 pieces, and only the one piece inside the unit cell is red. An atom on a face is cut by one plane, and only its half is red. The atom in the center is red as a whole">
<circle cx="115" cy="112" r="46" fill="currentColor" opacity="0.12"/>
<path d="M155.3 120.1L155.3 118.4L155.2 116.7L155.0 115.0L154.8 113.3L154.5 111.6L154.2 109.9L153.8 108.2L153.3 106.5L152.8 104.8L152.2 103.1L151.6 101.5L150.9 99.8L150.2 98.2L149.4 96.6L148.5 95.0L147.6 93.4L146.7 91.9L145.6 90.4L144.6 88.9L143.5 87.5L142.4 86.1L141.2 84.7L140.0 83.4L138.7 82.2L137.4 80.9L136.1 79.8L134.7 78.6L133.3 77.6L131.9 76.5L130.4 75.6L129.0 74.7L127.5 73.8L125.9 73.0L124.4 72.3L122.9 71.6L121.3 71.0L119.7 70.5L118.2 70.0L116.6 69.6L115.0 69.2L115.0 69.2L114.1 69.8L113.3 70.5L112.4 71.2L111.5 72.0L110.7 72.9L109.8 73.8L109.0 74.8L108.1 75.9L107.3 77.0L106.5 78.1L105.7 79.3L104.9 80.6L104.2 81.9L103.4 83.2L102.7 84.6L102.0 86.1L101.3 87.5L100.6 89.1L100.0 90.6L99.3 92.2L98.7 93.8L98.1 95.5L97.6 97.1L97.1 98.8L96.6 100.5L96.1 102.2L95.7 104.0L95.2 105.7L94.9 107.5L94.5 109.3L94.2 111.1L93.9 112.8L93.7 114.6L93.4 116.4L93.3 118.2L93.1 119.9L93.0 121.7L92.9 123.4L92.8 125.1L92.8 126.8L92.8 126.8L94.4 127.1L96.1 127.4L97.7 127.6L99.4 127.9L101.1 128.1L102.9 128.3L104.6 128.4L106.4 128.6L108.2 128.7L109.9 128.8L111.7 128.8L113.5 128.9L115.4 128.9L117.2 128.9L119.0 128.8L120.8 128.7L122.5 128.6L124.3 128.5L126.1 128.4L127.8 128.2L129.5 128.0L131.3 127.8L132.9 127.5L134.6 127.3L136.2 127.0L137.8 126.7L139.3 126.3L140.8 126.0L142.3 125.6L143.8 125.2L145.1 124.7L146.5 124.3L147.8 123.8L149.0 123.4L150.2 122.9L151.3 122.3L152.4 121.8L153.4 121.3L154.4 120.7L155.3 120.1Z" fill="var(--accent)"/>
<circle cx="115" cy="112" r="46" fill="none" stroke="currentColor" stroke-width="1.2"/>
<g fill="none" stroke="currentColor" stroke-width="1.2"><path d="M115.0 69.2L114.2 69.7L113.5 70.3L112.7 71.0L111.9 71.7L111.2 72.4L110.4 73.2L109.6 74.1L108.9 74.9L108.1 75.9L107.4 76.8L106.7 77.9L106.0 78.9L105.3 80.0L104.6 81.2L103.9 82.3L103.3 83.5L102.6 84.8L102.0 86.1L101.4 87.4L100.8 88.7L100.2 90.1L99.6 91.5L99.1 92.9L98.5 94.4L98.0 95.8L97.5 97.3L97.1 98.8L96.6 100.3L96.2 101.9L95.8 103.4L95.4 105.0L95.1 106.5L94.7 108.1L94.4 109.7L94.2 111.3L93.9 112.8L93.7 114.4L93.5 116.0L93.3 117.6L93.2 119.1L93.0 120.7L93.0 122.2L92.9 123.8L92.8 125.3L92.8 126.8L92.8 128.3L92.9 129.7L93.0 131.2L93.0 132.6L93.2 134.0L93.3 135.4L93.5 136.7L93.7 138.0L93.9 139.3L94.2 140.5L94.4 141.7L94.7 142.9L95.1 144.0L95.4 145.1L95.8 146.2L96.2 147.2L96.6 148.2L97.1 149.1L97.5 150.0L98.0 150.8L98.5 151.6L99.1 152.4L99.6 153.1L100.2 153.7L100.8 154.3L101.4 154.8L102.0 155.3L102.6 155.7L103.3 156.1L103.9 156.5L104.6 156.7L105.3 156.9" stroke-dasharray="5 4" opacity="0.9"/>
<path d="M105.3 156.9L106.0 157.1L106.7 157.2L107.4 157.3L108.1 157.3L108.9 157.2L109.6 157.1L110.4 156.9L111.2 156.7L111.9 156.4L112.7 156.1L113.5 155.7L114.2 155.3L115.0 154.8L115.8 154.3L116.5 153.7L117.3 153.0L118.1 152.3L118.8 151.6L119.6 150.8L120.4 149.9L121.1 149.1L121.9 148.1L122.6 147.2L123.3 146.1L124.0 145.1L124.7 144.0L125.4 142.8L126.1 141.7L126.7 140.5L127.4 139.2L128.0 137.9L128.6 136.6L129.2 135.3L129.8 133.9L130.4 132.5L130.9 131.1L131.5 129.6L132.0 128.2L132.5 126.7L132.9 125.2L133.4 123.7L133.8 122.1L134.2 120.6L134.6 119.0L134.9 117.5L135.3 115.9L135.6 114.3L135.8 112.7L136.1 111.2L136.3 109.6L136.5 108.0L136.7 106.4L136.8 104.9L137.0 103.3L137.0 101.8L137.1 100.2L137.2 98.7L137.2 97.2L137.2 95.7L137.1 94.3L137.0 92.8L137.0 91.4L136.8 90.0L136.7 88.6L136.5 87.3L136.3 86.0L136.1 84.7L135.8 83.5L135.6 82.3L135.3 81.1L134.9 80.0L134.6 78.9L134.2 77.8L133.8 76.8L133.4 75.8L132.9 74.9L132.5 74.0L132.0 73.2L131.5 72.4L130.9 71.6L130.4 70.9L129.8 70.3L129.2 69.7L128.6 69.2L128.0 68.7L127.4 68.3L126.7 67.9L126.1 67.5L125.4 67.3L124.7 67.1" stroke-dasharray="2 4" opacity="0.4"/>
<path d="M124.7 67.1L124.0 66.9L123.3 66.8L122.6 66.7L121.9 66.7L121.1 66.8L120.4 66.9L119.6 67.1L118.8 67.3L118.1 67.6L117.3 67.9L116.5 68.3L115.8 68.7L115.0 69.2" stroke-dasharray="5 4" opacity="0.9"/>
<path d="M155.3 120.1L154.5 120.6L153.7 121.1L152.8 121.6L151.8 122.1L150.8 122.6L149.8 123.0L148.7 123.5L147.6 123.9L146.5 124.3L145.3 124.7L144.1 125.1L142.8 125.4L141.5 125.8L140.2 126.1L138.8 126.4L137.4 126.7L136.0 127.0L134.6 127.3L133.1 127.5L131.6 127.7L130.1 127.9L128.6 128.1L127.1 128.3L125.5 128.4L123.9 128.6L122.3 128.7L120.8 128.7L119.2 128.8L117.6 128.8L116.0 128.9L114.3 128.9L112.7 128.9L111.1 128.8L109.5 128.8L108.0 128.7L106.4 128.6L104.8 128.5L103.2 128.3L101.7 128.2L100.2 128.0L98.7 127.8L97.2 127.6L95.7 127.3L94.3 127.1L92.8 126.8L91.4 126.5L90.1 126.2L88.7 125.9L87.4 125.5L86.2 125.1L84.9 124.8L83.7 124.4L82.6 124.0L81.5 123.5L80.4 123.1L79.3 122.7L78.4 122.2L77.4 121.7L76.5 121.2L75.6 120.7L74.8 120.2L74.1 119.7L73.4 119.2L72.7 118.6L72.1 118.1L71.6 117.5L71.1 117.0L70.6 116.4L70.2 115.8L69.9 115.3L69.6 114.7L69.4 114.1L69.2 113.5L69.1 112.9L69.0 112.4" stroke-dasharray="5 4" opacity="0.9"/>
<path d="M69.0 112.4L69.0 111.8L69.1 111.2L69.2 110.6L69.3 110.0L69.5 109.4L69.8 108.8L70.1 108.3L70.5 107.7L71.0 107.1L71.5 106.6L72.0 106.0L72.6 105.5L73.2 104.9L73.9 104.4L74.7 103.9L75.5 103.4L76.3 102.9L77.2 102.4L78.2 101.9L79.2 101.4L80.2 101.0L81.3 100.5L82.4 100.1L83.5 99.7L84.7 99.3L85.9 98.9L87.2 98.6L88.5 98.2L89.8 97.9L91.2 97.6L92.6 97.3L94.0 97.0L95.4 96.7L96.9 96.5L98.4 96.3L99.9 96.1L101.4 95.9L102.9 95.7L104.5 95.6L106.1 95.4L107.7 95.3L109.2 95.3L110.8 95.2L112.4 95.2L114.0 95.1L115.7 95.1L117.3 95.1L118.9 95.2L120.5 95.2L122.0 95.3L123.6 95.4L125.2 95.5L126.8 95.7L128.3 95.8L129.8 96.0L131.3 96.2L132.8 96.4L134.3 96.7L135.7 96.9L137.2 97.2L138.6 97.5L139.9 97.8L141.3 98.1L142.6 98.5L143.8 98.9L145.1 99.2L146.3 99.6L147.4 100.0L148.5 100.5L149.6 100.9L150.7 101.3L151.6 101.8L152.6 102.3L153.5 102.8L154.4 103.3L155.2 103.8L155.9 104.3L156.6 104.8L157.3 105.4L157.9 105.9L158.4 106.5L158.9 107.0L159.4 107.6L159.8 108.2L160.1 108.7L160.4 109.3L160.6 109.9L160.8 110.5L160.9 111.1L161.0 111.6" stroke-dasharray="2 4" opacity="0.4"/>
<path d="M161.0 111.6L161.0 112.2L160.9 112.8L160.8 113.4L160.7 114.0L160.5 114.6L160.2 115.2L159.9 115.7L159.5 116.3L159.0 116.9L158.5 117.4L158.0 118.0L157.4 118.5L156.8 119.1L156.1 119.6L155.3 120.1" stroke-dasharray="5 4" opacity="0.9"/>
<path d="M155.3 120.1L155.3 118.6L155.2 117.1L155.1 115.6L154.9 114.1L154.7 112.6L154.4 111.1L154.1 109.5L153.7 108.0L153.3 106.5L152.9 105.0L152.4 103.5L151.8 102.0L151.2 100.5L150.6 99.1L149.9 97.6L149.2 96.2L148.4 94.8L147.6 93.4L146.8 92.1L145.9 90.7L145.0 89.4L144.0 88.1L143.0 86.9L142.0 85.6L140.9 84.4L139.8 83.3L138.7 82.2L137.5 81.1L136.4 80.0L135.2 79.0L133.9 78.0L132.7 77.1L131.4 76.2L130.1 75.4L128.8 74.6L127.5 73.8L126.1 73.1L124.8 72.4L123.4 71.8L122.0 71.3L120.6 70.8L119.2 70.3L117.8 69.9L116.4 69.5L115.0 69.2L113.6 68.9L112.2 68.7L110.8 68.6L109.4 68.5L108.0 68.4L106.6 68.5L105.2 68.5L103.9 68.6L102.5 68.8L101.2 69.0L99.9 69.3L98.6 69.6L97.3 70.0L96.1 70.4L94.8 70.9L93.6 71.4L92.5 72.0L91.3 72.6L90.2 73.3" stroke-dasharray="5 4" opacity="0.9"/>
<path d="M90.2 73.3L89.1 74.0L88.0 74.8L87.0 75.6L86.0 76.4L85.0 77.3L84.1 78.3L83.2 79.2L82.4 80.3L81.6 81.3L80.8 82.4L80.1 83.6L79.4 84.7L78.8 85.9L78.2 87.2L77.6 88.4L77.1 89.7L76.7 91.0L76.3 92.4L75.9 93.8L75.6 95.1L75.3 96.6L75.1 98.0L74.9 99.4L74.8 100.9L74.7 102.4L74.7 103.9L74.7 105.4L74.8 106.9L74.9 108.4L75.1 109.9L75.3 111.4L75.6 112.9L75.9 114.5L76.3 116.0L76.7 117.5L77.1 119.0L77.6 120.5L78.2 122.0L78.8 123.5L79.4 124.9L80.1 126.4L80.8 127.8L81.6 129.2L82.4 130.6L83.2 131.9L84.1 133.3L85.0 134.6L86.0 135.9L87.0 137.1L88.0 138.4L89.1 139.6L90.2 140.7L91.3 141.8L92.5 142.9L93.6 144.0L94.8 145.0L96.1 146.0L97.3 146.9L98.6 147.8L99.9 148.6L101.2 149.4L102.5 150.2L103.9 150.9L105.2 151.6L106.6 152.2L108.0 152.7L109.4 153.2L110.8 153.7L112.2 154.1L113.6 154.5L115.0 154.8L116.4 155.1L117.8 155.3L119.2 155.4L120.6 155.5L122.0 155.6L123.4 155.5L124.8 155.5L126.1 155.4L127.5 155.2L128.8 155.0L130.1 154.7L131.4 154.4L132.7 154.0L133.9 153.6L135.2 153.1L136.4 152.6L137.5 152.0L138.7 151.4L139.8 150.7" stroke-dasharray="2 4" opacity="0.4"/>
<path d="M139.8 150.7L140.9 150.0L142.0 149.2L143.0 148.4L144.0 147.6L145.0 146.7L145.9 145.7L146.8 144.8L147.6 143.7L148.4 142.7L149.2 141.6L149.9 140.4L150.6 139.3L151.2 138.1L151.8 136.8L152.4 135.6L152.9 134.3L153.3 133.0L153.7 131.6L154.1 130.2L154.4 128.9L154.7 127.4L154.9 126.0L155.1 124.6L155.2 123.1L155.3 121.6L155.3 120.1" stroke-dasharray="5 4" opacity="0.9"/></g>
<g stroke="currentColor" stroke-width="2"><path d="M115.0 112.0L185.5 126.2"/><path d="M115.0 112.0L115.0 37.1"/><path d="M115.0 112.0L76.2 137.9"/></g>
<path d="M352.1 152.6L352.1 28.5L287.9 71.4L287.9 195.5Z" fill="currentColor" opacity="0.08" stroke="currentColor" stroke-width="1"/>
<circle cx="320" cy="112" r="46" fill="currentColor" opacity="0.12"/>
<path d="M311.2 157.2L311.6 157.2L312.0 157.3L312.4 157.4L312.8 157.4L313.2 157.5L313.6 157.6L314.0 157.6L314.4 157.7L314.8 157.7L315.2 157.7L315.6 157.8L316.0 157.8L316.4 157.9L316.8 157.9L317.2 157.9L317.6 157.9L318.0 158.0L318.4 158.0L318.8 158.0L319.2 158.0L319.6 158.0L320.0 158.0L320.4 158.0L320.8 158.0L321.2 158.0L321.6 158.0L322.0 158.0L322.4 157.9L322.8 157.9L323.2 157.9L323.6 157.9L324.0 157.8L324.4 157.8L324.8 157.7L325.2 157.7L325.6 157.7L326.0 157.6L326.4 157.6L326.8 157.5L327.2 157.4L327.6 157.4L328.0 157.3L328.4 157.2L328.8 157.2L329.2 157.1L329.6 157.0L330.0 156.9L330.3 156.8L330.7 156.7L331.1 156.6L331.5 156.5L331.9 156.4L332.3 156.3L332.7 156.2L333.1 156.1L333.4 156.0L333.8 155.9L334.2 155.7L334.6 155.6L335.0 155.5L335.4 155.4L335.7 155.2L336.1 155.1L336.5 154.9L336.9 154.8L337.2 154.7L337.6 154.5L338.0 154.3L338.3 154.2L338.7 154.0L339.1 153.9L339.4 153.7L339.8 153.5L340.2 153.3L340.5 153.2L340.9 153.0L341.2 152.8L341.6 152.6L341.9 152.4L342.3 152.2L342.7 152.0L343.0 151.8L343.3 151.6L343.7 151.4L344.0 151.2L344.4 151.0L344.7 150.8L345.1 150.6L345.4 150.4L345.7 150.1L346.1 149.9L346.4 149.7L346.7 149.4L347.0 149.2L347.4 149.0L347.7 148.7L348.0 148.5L348.3 148.2L348.6 148.0L348.9 147.7L349.3 147.5L349.6 147.2L349.9 147.0L350.2 146.7L350.5 146.5L350.8 146.2L351.1 145.9L351.4 145.6L351.7 145.4L352.0 145.1L352.2 144.8L352.5 144.5L352.8 144.2L353.1 144.0L353.4 143.7L353.6 143.4L353.9 143.1L354.2 142.8L354.5 142.5L354.7 142.2L355.0 141.9L355.2 141.6L355.5 141.3L355.7 140.9L356.0 140.6L356.2 140.3L356.5 140.0L356.7 139.7L357.0 139.4L357.2 139.0L357.4 138.7L357.7 138.4L357.9 138.1L358.1 137.7L358.4 137.4L358.6 137.1L358.8 136.7L359.0 136.4L359.2 136.0L359.4 135.7L359.6 135.3L359.8 135.0L360.0 134.7L360.2 134.3L360.4 133.9L360.6 133.6L360.8 133.2L361.0 132.9L361.2 132.5L361.3 132.2L361.5 131.8L361.7 131.4L361.9 131.1L362.0 130.7L362.2 130.3L362.3 130.0L362.5 129.6L362.7 129.2L362.8 128.9L362.9 128.5L363.1 128.1L363.2 127.7L363.4 127.4L363.5 127.0L363.6 126.6L363.7 126.2L363.9 125.8L364.0 125.4L364.1 125.1L364.2 124.7L364.3 124.3L364.4 123.9L364.5 123.5L364.6 123.1L364.7 122.7L364.8 122.3L364.9 122.0L365.0 121.6L365.1 121.2L365.2 120.8L365.2 120.4L365.3 120.0L365.4 119.6L365.4 119.2L365.5 118.8L365.6 118.4L365.6 118.0L365.7 117.6L365.7 117.2L365.7 116.8L365.8 116.4L365.8 116.0L365.9 115.6L365.9 115.2L365.9 114.8L365.9 114.4L366.0 114.0L366.0 113.6L366.0 113.2L366.0 112.8L366.0 112.4L366.0 112.0L366.0 111.6L366.0 111.2L366.0 110.8L366.0 110.4L366.0 110.0L365.9 109.6L365.9 109.2L365.9 108.8L365.9 108.4L365.8 108.0L365.8 107.6L365.7 107.2L365.7 106.8L365.7 106.4L365.6 106.0L365.6 105.6L365.5 105.2L365.4 104.8L365.4 104.4L365.3 104.0L365.2 103.6L365.2 103.2L365.1 102.8L365.0 102.4L364.9 102.0L364.8 101.7L364.7 101.3L364.6 100.9L364.5 100.5L364.4 100.1L364.3 99.7L364.2 99.3L364.1 98.9L364.0 98.6L363.9 98.2L363.7 97.8L363.6 97.4L363.5 97.0L363.4 96.6L363.2 96.3L363.1 95.9L362.9 95.5L362.8 95.1L362.7 94.8L362.5 94.4L362.3 94.0L362.2 93.7L362.0 93.3L361.9 92.9L361.7 92.6L361.5 92.2L361.3 91.8L361.2 91.5L361.0 91.1L360.8 90.8L360.6 90.4L360.4 90.1L360.2 89.7L360.0 89.3L359.8 89.0L359.6 88.7L359.4 88.3L359.2 88.0L359.0 87.6L358.8 87.3L358.6 86.9L358.4 86.6L358.1 86.3L357.9 85.9L357.7 85.6L357.4 85.3L357.2 85.0L357.0 84.6L356.7 84.3L356.5 84.0L356.2 83.7L356.0 83.4L355.7 83.1L355.5 82.7L355.2 82.4L355.0 82.1L354.7 81.8L354.5 81.5L354.2 81.2L353.9 80.9L353.6 80.6L353.4 80.3L353.1 80.0L352.8 79.8L352.5 79.5L352.2 79.2L352.0 78.9L351.7 78.6L351.4 78.4L351.1 78.1L350.8 77.8L350.5 77.5L350.2 77.3L349.9 77.0L349.6 76.8L349.3 76.5L348.9 76.3L348.6 76.0L348.3 75.8L348.0 75.5L347.7 75.3L347.4 75.0L347.0 74.8L346.7 74.6L346.4 74.3L346.1 74.1L345.7 73.9L345.4 73.6L345.1 73.4L344.7 73.2L344.4 73.0L344.0 72.8L343.7 72.6L343.3 72.4L343.0 72.2L342.7 72.0L342.3 71.8L341.9 71.6L341.6 71.4L341.2 71.2L340.9 71.0L340.5 70.8L340.2 70.7L339.8 70.5L339.4 70.3L339.1 70.1L338.7 70.0L338.3 69.8L338.0 69.7L337.6 69.5L337.2 69.3L336.9 69.2L336.5 69.1L336.1 68.9L335.7 68.8L335.4 68.6L335.0 68.5L334.6 68.4L334.2 68.3L333.8 68.1L333.4 68.0L333.1 67.9L332.7 67.8L332.3 67.7L331.9 67.6L331.5 67.5L331.1 67.4L330.7 67.3L330.3 67.2L330.0 67.1L329.6 67.0L329.2 66.9L329.0 66.9L328.8 66.9L328.7 66.8L328.5 66.8L328.3 66.8L328.1 66.8L327.9 66.8L327.8 66.7L327.6 66.7L327.4 66.7L327.2 66.7L327.0 66.7L326.9 66.7L326.7 66.7L326.5 66.8L326.3 66.8L326.1 66.8L325.9 66.8L325.7 66.8L325.6 66.9L325.4 66.9L325.2 66.9L325.0 67.0L324.8 67.0L324.6 67.1L324.4 67.1L324.2 67.2L324.0 67.2L323.8 67.3L323.7 67.4L323.5 67.4L323.3 67.5L323.1 67.6L322.9 67.6L322.7 67.7L322.5 67.8L322.3 67.9L322.1 68.0L321.9 68.1L321.7 68.2L321.5 68.3L321.4 68.4L321.2 68.5L321.0 68.6L320.8 68.7L320.6 68.8L320.4 69.0L320.2 69.1L320.0 69.2L319.8 69.3L319.6 69.5L319.4 69.6L319.2 69.7L319.0 69.9L318.8 70.0L318.6 70.2L318.5 70.3L318.3 70.5L318.1 70.7L317.9 70.8L317.7 71.0L317.5 71.2L317.3 71.3L317.1 71.5L316.9 71.7L316.7 71.9L316.5 72.0L316.3 72.2L316.2 72.4L316.0 72.6L315.8 72.8L315.6 73.0L315.4 73.2L315.2 73.4L315.0 73.6L314.8 73.8L314.6 74.1L314.4 74.3L314.3 74.5L314.1 74.7L313.9 74.9L313.7 75.2L313.5 75.4L313.3 75.6L313.1 75.9L313.0 76.1L312.8 76.4L312.6 76.6L312.4 76.8L312.2 77.1L312.1 77.3L311.9 77.6L311.7 77.9L311.5 78.1L311.3 78.4L311.2 78.7L311.0 78.9L310.8 79.2L310.6 79.5L310.5 79.7L310.3 80.0L310.1 80.3L309.9 80.6L309.8 80.9L309.6 81.2L309.4 81.4L309.3 81.7L309.1 82.0L308.9 82.3L308.7 82.6L308.6 82.9L308.4 83.2L308.3 83.5L308.1 83.9L307.9 84.2L307.8 84.5L307.6 84.8L307.4 85.1L307.3 85.4L307.1 85.7L307.0 86.1L306.8 86.4L306.7 86.7L306.5 87.0L306.4 87.4L306.2 87.7L306.0 88.0L305.9 88.4L305.8 88.7L305.6 89.1L305.5 89.4L305.3 89.7L305.2 90.1L305.0 90.4L304.9 90.8L304.7 91.1L304.6 91.5L304.5 91.8L304.3 92.2L304.2 92.6L304.1 92.9L303.9 93.3L303.8 93.6L303.7 94.0L303.5 94.4L303.4 94.7L303.3 95.1L303.1 95.5L303.0 95.8L302.9 96.2L302.8 96.6L302.7 96.9L302.5 97.3L302.4 97.7L302.3 98.1L302.2 98.4L302.1 98.8L302.0 99.2L301.8 99.6L301.7 99.9L301.6 100.3L301.5 100.7L301.4 101.1L301.3 101.5L301.2 101.9L301.1 102.2L301.0 102.6L300.9 103.0L300.8 103.4L300.7 103.8L300.6 104.2L300.5 104.6L300.4 105.0L300.3 105.4L300.2 105.7L300.2 106.1L300.1 106.5L300.0 106.9L299.9 107.3L299.8 107.7L299.7 108.1L299.7 108.5L299.6 108.9L299.5 109.3L299.4 109.7L299.4 110.1L299.3 110.5L299.2 110.9L299.2 111.3L299.1 111.7L299.0 112.0L299.0 112.4L298.9 112.8L298.9 113.2L298.8 113.6L298.7 114.0L298.7 114.4L298.6 114.8L298.6 115.2L298.5 115.6L298.5 116.0L298.4 116.4L298.4 116.8L298.4 117.2L298.3 117.6L298.3 118.0L298.2 118.3L298.2 118.7L298.2 119.1L298.1 119.5L298.1 119.9L298.1 120.3L298.0 120.7L298.0 121.1L298.0 121.5L298.0 121.8L298.0 122.2L297.9 122.6L297.9 123.0L297.9 123.4L297.9 123.8L297.9 124.1L297.9 124.5L297.9 124.9L297.8 125.3L297.8 125.7L297.8 126.0L297.8 126.4L297.8 126.8L297.8 127.2L297.8 127.5L297.8 127.9L297.8 128.3L297.9 128.6L297.9 129.0L297.9 129.4L297.9 129.7L297.9 130.1L297.9 130.5L297.9 130.8L298.0 131.2L298.0 131.5L298.0 131.9L298.0 132.2L298.0 132.6L298.1 132.9L298.1 133.3L298.1 133.6L298.2 134.0L298.2 134.3L298.2 134.7L298.3 135.0L298.3 135.4L298.4 135.7L298.4 136.0L298.4 136.4L298.5 136.7L298.5 137.0L298.6 137.4L298.6 137.7L298.7 138.0L298.7 138.3L298.8 138.7L298.9 139.0L298.9 139.3L299.0 139.6L299.0 139.9L299.1 140.2L299.2 140.5L299.2 140.8L299.3 141.1L299.4 141.4L299.4 141.7L299.5 142.0L299.6 142.3L299.7 142.6L299.7 142.9L299.8 143.2L299.9 143.5L300.0 143.8L300.1 144.0L300.2 144.3L300.2 144.6L300.3 144.9L300.4 145.1L300.5 145.4L300.6 145.7L300.7 145.9L300.8 146.2L300.9 146.5L301.0 146.7L301.1 147.0L301.2 147.2L301.3 147.5L301.4 147.7L301.5 147.9L301.6 148.2L301.7 148.4L301.8 148.7L302.0 148.9L302.1 149.1L302.2 149.3L302.3 149.6L302.4 149.8L302.5 150.0L302.7 150.2L302.8 150.4L302.9 150.6L303.0 150.8L303.1 151.0L303.3 151.2L303.4 151.4L303.5 151.6L303.7 151.8L303.8 152.0L303.9 152.2L304.1 152.4L304.2 152.5L304.3 152.7L304.5 152.9L304.6 153.1L304.7 153.2L304.9 153.4L305.0 153.5L305.2 153.7L305.3 153.8L305.5 154.0L305.6 154.1L305.8 154.3L305.9 154.4L306.0 154.6L306.2 154.7L306.4 154.8L306.5 155.0L306.7 155.1L306.8 155.2L307.0 155.3L307.1 155.4L307.3 155.5L307.4 155.6L307.6 155.7L307.8 155.8L307.9 155.9L308.1 156.0L308.3 156.1L308.4 156.2L308.6 156.3L308.7 156.4L308.9 156.5L309.1 156.5L309.3 156.6L309.4 156.7L309.6 156.7L309.8 156.8L309.9 156.8L310.1 156.9L310.3 156.9L310.5 157.0L310.6 157.0L310.8 157.1Z" fill="var(--accent)"/>
<circle cx="320" cy="112" r="46" fill="none" stroke="currentColor" stroke-width="1.2"/>
<g fill="none" stroke="currentColor" stroke-width="1.2"><path d="M320.0 69.2L319.2 69.7L318.5 70.3L317.7 71.0L316.9 71.7L316.2 72.4L315.4 73.2L314.6 74.1L313.9 74.9L313.1 75.9L312.4 76.8L311.7 77.9L311.0 78.9L310.3 80.0L309.6 81.2L308.9 82.3L308.3 83.5L307.6 84.8L307.0 86.1L306.4 87.4L305.8 88.7L305.2 90.1L304.6 91.5L304.1 92.9L303.5 94.4L303.0 95.8L302.5 97.3L302.1 98.8L301.6 100.3L301.2 101.9L300.8 103.4L300.4 105.0L300.1 106.5L299.7 108.1L299.4 109.7L299.2 111.3L298.9 112.8L298.7 114.4L298.5 116.0L298.3 117.6L298.2 119.1L298.0 120.7L298.0 122.2L297.9 123.8L297.8 125.3L297.8 126.8L297.8 128.3L297.9 129.7L298.0 131.2L298.0 132.6L298.2 134.0L298.3 135.4L298.5 136.7L298.7 138.0L298.9 139.3L299.2 140.5L299.4 141.7L299.7 142.9L300.1 144.0L300.4 145.1L300.8 146.2L301.2 147.2L301.6 148.2L302.1 149.1L302.5 150.0L303.0 150.8L303.5 151.6L304.1 152.4L304.6 153.1L305.2 153.7L305.8 154.3L306.4 154.8L307.0 155.3L307.6 155.7L308.3 156.1L308.9 156.5L309.6 156.7L310.3 156.9" stroke-dasharray="5 4" opacity="0.9"/>
<path d="M310.3 156.9L311.0 157.1L311.7 157.2L312.4 157.3L313.1 157.3L313.9 157.2L314.6 157.1L315.4 156.9L316.2 156.7L316.9 156.4L317.7 156.1L318.5 155.7L319.2 155.3L320.0 154.8L320.8 154.3L321.5 153.7L322.3 153.0L323.1 152.3L323.8 151.6L324.6 150.8L325.4 149.9L326.1 149.1L326.9 148.1L327.6 147.2L328.3 146.1L329.0 145.1L329.7 144.0L330.4 142.8L331.1 141.7L331.7 140.5L332.4 139.2L333.0 137.9L333.6 136.6L334.2 135.3L334.8 133.9L335.4 132.5L335.9 131.1L336.5 129.6L337.0 128.2L337.5 126.7L337.9 125.2L338.4 123.7L338.8 122.1L339.2 120.6L339.6 119.0L339.9 117.5L340.3 115.9L340.6 114.3L340.8 112.7L341.1 111.2L341.3 109.6L341.5 108.0L341.7 106.4L341.8 104.9L342.0 103.3L342.0 101.8L342.1 100.2L342.2 98.7L342.2 97.2L342.2 95.7L342.1 94.3L342.0 92.8L342.0 91.4L341.8 90.0L341.7 88.6L341.5 87.3L341.3 86.0L341.1 84.7L340.8 83.5L340.6 82.3L340.3 81.1L339.9 80.0L339.6 78.9L339.2 77.8L338.8 76.8L338.4 75.8L337.9 74.9L337.5 74.0L337.0 73.2L336.5 72.4L335.9 71.6L335.4 70.9L334.8 70.3L334.2 69.7L333.6 69.2L333.0 68.7L332.4 68.3L331.7 67.9L331.1 67.5L330.4 67.3L329.7 67.1" stroke-dasharray="2 4" opacity="0.4"/>
<path d="M329.7 67.1L329.0 66.9L328.3 66.8L327.6 66.7L326.9 66.7L326.1 66.8L325.4 66.9L324.6 67.1L323.8 67.3L323.1 67.6L322.3 67.9L321.5 68.3L320.8 68.7L320.0 69.2" stroke-dasharray="5 4" opacity="0.9"/></g>
<circle cx="510" cy="112" r="46" fill="var(--accent)"/>
<g font-size="11" fill="currentColor" text-anchor="middle">
<text x="115" y="214">Corner atom</text><text x="115" y="231">3 planes (dashed) cut it into 8</text><text x="115" y="248" fill="var(--accent)">piece inside the cell = 1/8</text>
<text x="320" y="214">Atom on a face</text><text x="320" y="231">1 plane (dashed) cuts it in half</text><text x="320" y="248" fill="var(--accent)">piece inside the cell = 1/2</text>
<text x="510" y="214">Atom in the center</text><text x="510" y="231">no plane cuts it</text><text x="510" y="248" fill="var(--accent)">whole = 1</text>
</g>
</svg>
<figcaption>Each atom is drawn as a ball, showing how the unit cell boundaries cut it. Dashed lines mark where a boundary passes (long dashes in front, short dashes behind), and the red piece is the share that falls inside the unit cell being counted. The three thick lines on the left are unit cell edges running out from the corner, and the gray plane in the middle is a unit cell face that splits the atom in half.</figcaption>
</figure>

| Structure | Corners | Face centers | Body center | Total |
|---|---|---|---|---|
| FCC | 8 × 1/8 = 1 | 6 × 1/2 = 3 | None | 4 |
| BCC | 8 × 1/8 = 1 | None | 1 × 1 = 1 | 2 |

</details>

<details>
<summary>Counting the coordination number</summary>

The coordination number is the number of neighbors touching one atom (at the nearest distance). Pick an atom and count the neighbors at that distance.

<figure class="fig">
<svg viewBox="0 0 580 270" style="width:min(580px,100%)" role="img" aria-label="Left, FCC: 6 neighbors in the same layer, 3 in the layer above, 3 in the layer below. Right, BCC: lines joining the body-center atom to the 8 corners">
<g fill="currentColor" opacity="0.75"><circle cx="154" cy="120" r="18"/><circle cx="132" cy="158.1" r="18"/><circle cx="88" cy="158.1" r="18"/><circle cx="66" cy="120" r="18"/><circle cx="88" cy="81.9" r="18"/><circle cx="132" cy="81.9" r="18"/></g>
<circle cx="110" cy="120" r="18" fill="var(--accent)"/>
<g fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="1.5 3"><circle cx="110" cy="94.6" r="18"/><circle cx="88" cy="132.7" r="18"/><circle cx="132" cy="132.7" r="18"/></g>
<g fill="none" stroke="var(--accent)" stroke-width="2" stroke-dasharray="4 3"><circle cx="132" cy="107.3" r="18"/><circle cx="88" cy="107.3" r="18"/><circle cx="110" cy="145.4" r="18"/></g>
<g font-size="11" fill="currentColor">
<text x="190" y="80">● same layer 6</text>
<text x="190" y="98" fill="var(--accent)">○ layer above 3 (red dashed)</text>
<text x="190" y="116">○ layer below 3 (dashed)</text>
</g>
<text x="150" y="240" font-size="12" text-anchor="middle" fill="currentColor">FCC: 6 + 3 + 3 = 12</text>
<g fill="none" stroke="currentColor" stroke-width="1.5">
<path d="M430 180H550M430 180V60M370 220L430 180" stroke-dasharray="4 4" opacity="0.55"/>
<path d="M370 220H490V100H370ZM490 220L550 180V60L490 100M370 100L430 60H550"/>
</g>
<g stroke="var(--accent)" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.8"><path d="M460 140L370 220M460 140L490 220M460 140L490 100M460 140L370 100M460 140L430 180M460 140L550 180M460 140L550 60M460 140L430 60"/></g>
<circle cx="430" cy="180" r="9" fill="currentColor" opacity="0.4"/>
<g fill="currentColor"><circle cx="370" cy="220" r="9"/><circle cx="490" cy="220" r="9"/><circle cx="490" cy="100" r="9"/><circle cx="370" cy="100" r="9"/><circle cx="550" cy="180" r="9"/><circle cx="550" cy="60" r="9"/><circle cx="430" cy="60" r="9"/></g>
<circle cx="460" cy="140" r="10" fill="var(--accent)"/>
<text x="460" y="255" font-size="12" text-anchor="middle" fill="currentColor">BCC: 8 corners = 8</text>
</svg>
<figcaption>The red atom is the reference atom. For FCC, one layer of the close-packed plane {111} is seen from above: 6 neighbors in the same layer, plus 3 each sitting in the hollows of the layers directly above and below. In BCC, the body-center atom touches the 8 corners along the body diagonals. Atoms are drawn smaller than scale for clarity.</figcaption>
</figure>

A larger coordination number means each atom touches more neighbors, and there is that much less empty space. 12 is the maximum possible for balls of equal size.

</details>

<details>
<summary>Lattice parameter and atomic radius</summary>

Treat the atoms as hard balls and find the line along which they touch inside the unit cell; that gives the relation between a and r. In FCC the atoms touch along the face diagonal, in BCC along the body diagonal. Four radii (r + 2r + r) fit on that line.

<figure class="fig">
<svg viewBox="0 0 500 270" style="width:min(500px,100%)" role="img" aria-label="Left: on one face of FCC, three atoms touch along the face diagonal, length 4r. Right: on a diagonal section of BCC, three atoms touch along the body diagonal, length 4r">
<rect x="55" y="50" width="120" height="120" fill="none" stroke="currentColor" stroke-width="1.5"/>
<g fill="currentColor" opacity="0.22" stroke="currentColor" stroke-width="1"><circle cx="55" cy="50" r="42.4"/><circle cx="175" cy="50" r="42.4"/><circle cx="55" cy="170" r="42.4"/><circle cx="175" cy="170" r="42.4"/></g>
<circle cx="115" cy="110" r="42.4" fill="var(--accent)" opacity="0.45"/>
<path d="M55 170L175 50" stroke="var(--accent)" stroke-width="2"/>
<text x="115" y="196" font-size="12" text-anchor="middle" fill="currentColor">a</text>
<rect x="290" y="60" width="141.4" height="100" fill="none" stroke="currentColor" stroke-width="1.5"/>
<g fill="currentColor" opacity="0.22" stroke="currentColor" stroke-width="1"><circle cx="290" cy="60" r="43.3"/><circle cx="431.4" cy="60" r="43.3"/><circle cx="290" cy="160" r="43.3"/><circle cx="431.4" cy="160" r="43.3"/></g>
<circle cx="360.7" cy="110" r="43.3" fill="var(--accent)" opacity="0.45"/>
<path d="M290 160L431.4 60" stroke="var(--accent)" stroke-width="2"/>
<text x="272" y="114" font-size="12" text-anchor="middle" fill="currentColor">a</text>
<text x="360.7" y="186" font-size="12" text-anchor="middle" fill="currentColor">√2 a</text>
<g font-size="12" fill="currentColor" text-anchor="middle">
<text x="115" y="238">FCC face diagonal: √2 a = 4r</text><text x="115" y="256">→ a = 2√2 r</text>
<text x="360.7" y="238">BCC body diagonal: √3 a = 4r</text><text x="360.7" y="256">→ a = 4r/√3</text>
</g>
</svg>
<figcaption>The red line is where the atoms touch. The left is one face of the FCC unit cell; the right is a slanted section through the BCC unit cell that contains the body diagonal (<math><msqrt><mn>2</mn></msqrt></math> a wide, a tall). Both are drawn to scale.</figcaption>
</figure>

| Structure | Line of contact | Its length | Result |
|---|---|---|---|
| FCC | Face diagonal | <math><msqrt><mn>2</mn></msqrt></math> a = 4r | a = 2<math><msqrt><mn>2</mn></msqrt></math> r |
| BCC | Body diagonal | <math><msqrt><mn>3</mn></msqrt></math> a = 4r | a = 4r/<math><msqrt><mn>3</mn></msqrt></math> |

</details>

<details>
<summary>Calculating the APF</summary>

The APF is the fraction of a box (the unit cell) taken up by balls (atoms) when you fill it.

**APF = (atoms per unit cell × volume of one atom) ÷ unit cell volume**

One atom has a volume of (4/3)πr³ ≈ 4.19 r³. Plug in the atom count and the expression for a in terms of r from the two steps above, and r³ cancels, leaving only a number.

| Structure | Total atom volume | Unit cell volume a³ | APF |
|---|---|---|---|
| FCC | 4 × 4.19 r³ ≈ 16.8 r³ | (2<math><msqrt><mn>2</mn></msqrt></math> r)³ ≈ 22.6 r³ | π/(3<math><msqrt><mn>2</mn></msqrt></math>) ≈ 0.74 |
| BCC | 2 × 4.19 r³ ≈ 8.4 r³ | (4r/<math><msqrt><mn>3</mn></msqrt></math>)³ ≈ 12.3 r³ | π<math><msqrt><mn>3</mn></msqrt></math>/8 ≈ 0.68 |
| Si (diamond cubic) | 8 × 4.19 r³ ≈ 33.5 r³ | (8r/<math><msqrt><mn>3</mn></msqrt></math>)³ ≈ 98.5 r³ | π<math><msqrt><mn>3</mn></msqrt></math>/16 ≈ 0.34 |

<figure class="fig">
<svg viewBox="0 0 560 190" style="width:min(560px,100%)" role="img" aria-label="Bars with the unit cell volume set to 100, showing the share taken by atoms. FCC 74, BCC 68, Si 34">
<g fill="none" stroke="currentColor" stroke-width="1.2"><rect x="80" y="20" width="400" height="26"/><rect x="80" y="75" width="400" height="26"/><rect x="80" y="130" width="400" height="26"/></g>
<rect x="80" y="20" width="296" height="26" fill="var(--accent)" opacity="0.75"/>
<rect x="80" y="75" width="272" height="26" fill="var(--accent)" opacity="0.75"/>
<rect x="80" y="130" width="136" height="26" fill="var(--accent)" opacity="0.75"/>
<g font-size="12" fill="currentColor">
<text x="70" y="38" text-anchor="end">FCC</text><text x="70" y="93" text-anchor="end">BCC</text><text x="70" y="148" text-anchor="end">Si</text>
<text x="490" y="38">0.74</text><text x="490" y="93">0.68</text><text x="490" y="148">0.34</text>
</g>
<g font-size="10" fill="currentColor" opacity="0.8">
<text x="80" y="60">atoms 16.8 r³ / box 22.6 r³</text><text x="80" y="115">atoms 8.4 r³ / box 12.3 r³</text><text x="80" y="170">atoms 33.5 r³ / box 98.5 r³</text>
</g>
</svg>
<figcaption>The whole bar is the unit cell volume and the red part is the volume taken by atoms. Si has an FCC lattice, but each atom touches only 4 others (a = 8r/<math><msqrt><mn>3</mn></msqrt></math>), so more than half the space is empty.</figcaption>
</figure>

0.74 is the highest value you can reach by stacking balls of equal size. HCP has the same 0.74.

</details>

### Metals in process

<span class="lv">Semiconductor Processing·Electronic Packaging</span>

| Structure | Metal | Where it is used |
|---|---|---|
| FCC | Cu | Interconnects (BEOL interconnect), TSV, RDL, Cu pillar bump |
| FCC | Al | Bond pads, older interconnects |
| FCC | Au | Wire bonding, surface finish (ENIG) |
| FCC | Ni | UBM (under bump metallization), plating seed and barrier |
| FCC | Ag | Sintering paste for die attach, a component of solder alloys |
| BCC | W | Contact and via plugs |
| BCC | Ta | Cu diffusion barrier (Ta/TaN). Depending on the process, tetragonal β-Ta can form instead of BCC α-Ta |
| BCC | Cr | UBM adhesion layer |

Most interconnect metals are FCC because they conduct well and are ductile enough to survive being drawn thin and pressed together. The BCC metals (W, Ta) have high melting points and slow diffusion, so they serve as plugs and barriers.

## The order of reasoning

When reading properties from a crystal structure, split the question into two branches.

| Branch | Order | Properties it explains |
|---|---|---|
| Mechanical behavior | Is there a close-packed plane → do dislocations move easily | ductility, strength, DBTT |
| Volume and transport | APF and coordination number → size of the interstitial sites | density, solid solubility, diffusion |

## Mechanical behavior

A metal stretches because planes of atoms slip past each other one step at a time. In reality the whole plane does not slip at once. A line defect called a dislocation sweeps across the plane and moves the atoms one row at a time. So "how well does it stretch" is the same question as "how easily do dislocations move."

### Peierls stress

<span class="lv">Mechanical Behavior of Materials</span>

Every time a dislocation moves one step, the atoms climb over an energy hill. The stress needed to get over this hill is the Peierls stress (τ_P), and the Peierls-Nabarro model approximates it as follows.

**τ_P ≈ K · exp(−2π w / b)**

- G: shear modulus, ν: Poisson's ratio
- b: magnitude of the Burgers vector, the distance moved in one slip step
- w: dislocation width. It is proportional to the spacing d between slip planes.
- K and w depend on the type of dislocation (following Hull & Bacon). For an edge dislocation K = 2G/(1 − ν) and w ≈ d/(1 − ν); for a screw dislocation K = 2G and w ≈ d.

The larger w (that is, d) and the smaller b, the faster the exponential term shrinks. In other words, the wider the gap between planes and the shorter each step, the easier the slip. A close-packed plane is packed tight with atoms, so its interplanar spacing d is the largest, and a close-packed direction has atoms closest together, so b is the shortest. That is why slip happens on close-packed planes and directions.

The formula is an approximation derived by assuming the dislocation core lies flat on one plane, and the prefactor and the form of the exponent vary a little between textbooks. Use it to read the trend, an exponential sensitivity to d/b, rather than absolute values.

<figure class="fig">
<svg viewBox="0 0 650 240" style="width:min(650px,100%)" role="img" aria-label="Left: atomic layers above and below the slip plane, plane spacing d, Burgers vector b, and the periodic energy hills. Right: the FCC dislocation core spread over one plane, and the BCC screw dislocation core spread toward three planes">
<g fill="currentColor" opacity="0.85">
<circle cx="30" cy="70" r="14"/><circle cx="70" cy="70" r="14"/><circle cx="110" cy="70" r="14"/><circle cx="150" cy="70" r="14"/><circle cx="190" cy="70" r="14"/><circle cx="230" cy="70" r="14"/>
</g>
<g fill="currentColor" opacity="0.45">
<circle cx="50" cy="103" r="14"/><circle cx="90" cy="103" r="14"/><circle cx="130" cy="103" r="14"/><circle cx="170" cy="103" r="14"/><circle cx="210" cy="103" r="14"/>
</g>
<path d="M14 86.5H250" stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="5 4"/>
<g stroke="currentColor" stroke-width="1.2" fill="none">
<path d="M70 44V40H110V44"/>
<path d="M258 70V103M254 70H262M254 103H262"/>
</g>
<text x="90" y="34" font-size="12" text-anchor="middle" fill="currentColor">b</text>
<text x="268" y="91" font-size="12" fill="currentColor">d</text>
<text x="14" y="140" font-size="11" fill="currentColor">energy</text>
<path d="M20 185Q30 160 40 185T60 185T80 185T100 185T120 185T140 185T160 185T180 185T200 185T220 185T240 185" fill="none" stroke="var(--accent)" stroke-width="1.5"/>
<text x="130" y="220" font-size="11" text-anchor="middle" fill="currentColor">hill crossed at each step b = Peierls barrier</text>
<path d="M300 80H420" stroke="currentColor" stroke-width="1.5"/>
<rect x="335" y="76" width="50" height="8" fill="var(--accent)" opacity="0.3"/>
<g stroke="var(--accent)" stroke-width="2"><path d="M335 80V64M327 80H343"/><path d="M385 80V64M377 80H393"/></g>
<text x="425" y="84" font-size="11" fill="currentColor">{111}</text>
<text x="360" y="108" font-size="11" text-anchor="middle" fill="currentColor">stacking fault</text>
<text x="360" y="150" font-size="11" text-anchor="middle" fill="currentColor">FCC: 2 Shockley partials,</text>
<text x="360" y="165" font-size="11" text-anchor="middle" fill="currentColor">a planar core on one plane</text>
<g stroke="currentColor" stroke-width="1" opacity="0.6"><path d="M515 75H615"/><path d="M540 118L590 32"/><path d="M590 118L540 32"/></g>
<g fill="var(--accent)" opacity="0.45">
<ellipse cx="565" cy="75" rx="24" ry="6"/><ellipse cx="565" cy="75" rx="24" ry="6" transform="rotate(60 565 75)"/><ellipse cx="565" cy="75" rx="24" ry="6" transform="rotate(120 565 75)"/>
</g>
<text x="565" y="150" font-size="11" text-anchor="middle" fill="currentColor">BCC screw dislocation:</text>
<text x="565" y="165" font-size="11" text-anchor="middle" fill="currentColor">non-planar core, spread</text>
<text x="565" y="180" font-size="11" text-anchor="middle" fill="currentColor">toward three {110} planes</text>
<text x="565" y="195" font-size="11" text-anchor="middle" fill="currentColor">(viewed along ⟨111⟩)</text>
</svg>
<figcaption>Left: atomic layers above and below the slip plane (red dashed line). Each slip step of b crosses one Peierls barrier. Right: the shape of the dislocation core. FCC is seen from the side and BCC looking down the ⟨111⟩ axis, with the BCC core drawn as the textbook three-way model. These are schematics, not to scale.</figcaption>
</figure>

### Dislocation core

<span class="lv">Mechanical Behavior of Materials</span>

Work out d/b for the main slip systems and the result is surprising.

| | slip system | d | b | d/b |
|---|---|---|---|---|
| FCC | {111}⟨110⟩ | a/<math><msqrt><mn>3</mn></msqrt></math> | a/<math><msqrt><mn>2</mn></msqrt></math> | <math><msqrt><mn>2</mn><mo>/</mo><mn>3</mn></msqrt></math> ≈ 0.816 |
| BCC | {110}⟨111⟩ | a/<math><msqrt><mn>2</mn></msqrt></math> | <math><msqrt><mn>3</mn></msqrt></math>a/2 | <math><msqrt><mn>2</mn><mo>/</mo><mn>3</mn></msqrt></math> ≈ 0.816 |

The two values are exactly the same. By the formula above, the Peierls stress should be similar too. Yet the low-temperature flow stress of real BCC metals is far higher than that of FCC and much more sensitive to temperature. The difference comes from the shape of the dislocation core. The assumption behind the Peierls-Nabarro formula holds for FCC and fails for BCC.

- **FCC.** On the close-packed plane {111}, a dislocation splits into two Shockley partial dislocations with a ribbon of stacking fault between them. The Burgers vector of a partial is shorter, a/<math><msqrt><mn>6</mn></msqrt></math>, so d/b grows to <math><msqrt><mn>2</mn></msqrt></math> ≈ 1.41. The core lies spread flat on one plane (a planar core), so it glides easily along that plane, and the lattice resistance is small enough that temperature barely affects it.
- **BCC.** There is no close-packed plane for the core to spread flat on. The core of a ½⟨111⟩ screw dislocation spreads in three dimensions, toward the three {110} planes that share the ⟨111⟩ axis (a non-planar core). This is the textbook model (a degenerate core). DFT calculations since the 2000s give a compact core that does not split three ways (a non-degenerate core) in Mo, Ta, W and others. Either way the core does not lie flat on one plane, so the conclusion below stands. The whole line cannot move over at once. Instead a short segment jumps ahead one step to form a kink-pair, and the kinks then run sideways to advance the line. This process relies on thermal activation, so it gets sharply harder as the temperature drops.

At a low enough temperature, the stress needed to move dislocations exceeds the stress at which a crack grows (the cleavage stress). The metal then breaks before it stretches. That is the DBTT. In FCC the flow stress does not rise much even at low temperature, so dislocations keep coming out of the crack tip and relieve the stress. That is why FCC shows almost no such transition, and why the DBTT has to be managed separately when designing with structural steel (BCC).

To sum up, the close-packed plane does two jobs. It provides slip systems with a large d/b, and it gives the dislocation a single plane to spread flat on. Count only the number of slip systems and you reach the wrong conclusion that "BCC bends more easily."

## Where the APF matters

The APF difference (0.74 versus 0.68) is too small to explain the difference in ductility. It matters instead for elements that sit in the empty space between atoms, the interstitial sites.

This is the second place where it gets confusing. BCC has more empty space, yet carbon dissolves far more in FCC γ-Fe. The maximum solid solubility of carbon is about 2.1 wt% in γ-Fe and about 0.02 wt% in BCC α-Fe.

The reason is how the empty space is divided up. In FCC, the six atoms around an octahedral site are all at the same distance, so the space is gathered into one large site (r/R ≈ 0.414). BCC has more empty space in total, but it is broken up into many small sites. Its octahedral site has two atoms pressed close along one axis, so r/R is only about 0.155, and even the largest site, the tetrahedral site, has r/R ≈ 0.291.

<figure class="fig">
<svg viewBox="0 0 520 240" style="width:min(520px,100%)" role="img" aria-label="FCC and BCC octahedral sites compared at the same scale, with the size of a carbon atom overlaid as a dashed circle">
<g fill="currentColor" opacity="0.45">
<circle cx="87.6" cy="110" r="30"/><circle cx="172.4" cy="110" r="30"/><circle cx="130" cy="67.6" r="30"/><circle cx="130" cy="152.4" r="30"/>
</g>
<circle cx="130" cy="110" r="12.4" fill="var(--accent)"/>
<circle cx="130" cy="110" r="18" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-dasharray="4 3"/>
<text x="130" y="208" font-size="12" text-anchor="middle" fill="currentColor">FCC octahedral site</text>
<text x="130" y="225" font-size="12" text-anchor="middle" fill="currentColor">r/R = 0.414</text>
<g fill="currentColor" opacity="0.45">
<circle cx="341" cy="110" r="30"/><circle cx="439" cy="110" r="30"/><circle cx="390" cy="75.4" r="30"/><circle cx="390" cy="144.6" r="30"/>
</g>
<circle cx="390" cy="110" r="4.7" fill="var(--accent)"/>
<circle cx="390" cy="110" r="18" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-dasharray="4 3"/>
<text x="390" y="208" font-size="12" text-anchor="middle" fill="currentColor">BCC octahedral site</text>
<text x="390" y="225" font-size="12" text-anchor="middle" fill="currentColor">r/R = 0.155 (tetrahedral 0.291)</text>
</svg>
<figcaption>Sections drawn with the same Fe atomic radius R. The red circle is the largest atom that fits in the site, and the dashed circle is carbon (r/R about 0.6). Carbon does not fit in either one as is, so it settles in by pushing the surrounding Fe atoms apart. On the FCC side it has to push much less. The BCC section is the (1 −1 0) plane, with the atoms above and below a/2 apart and those on the left and right a/<math><msqrt><mn>2</mn></msqrt></math> apart.</figcaption>
</figure>

Diffusion of carbon, on the other hand, is faster in α-Fe. The less densely packed structure leaves open paths between interstitial sites. So FCC wins on solid solubility and BCC wins on diffusion.

## Phase changes in iron

Pure iron changes structure with temperature. Below 912 ℃ it is BCC α-Fe (ferrite), from 912 to 1394 ℃ it is FCC γ-Fe (austenite), and from 1394 ℃ up to the melting point of 1538 ℃ it is BCC again as δ-Fe (δ-ferrite). Adding carbon shifts these boundary temperatures, and the map of those shifts is the Fe-Fe₃C phase diagram.

<figure class="fig">
<svg viewBox="0 0 580 420" style="width:min(580px,100%)" role="img" aria-label="Simplified Fe-Fe3C phase diagram. Horizontal axis: carbon from 0 to 4.5 wt%. Vertical axis: 600 to 1600 degrees">
<g stroke="currentColor" stroke-width="1.2" fill="none">
<path d="M60 20V380H540"/>
<path d="M166.7 380v5M273.3 380v5M380 380v5M486.7 380v5M55 334.3h5M55 267.7h5M55 183.1h5M55 94.2h5M55 42.3h5"/>
</g>
<g font-size="11" fill="currentColor">
<text x="60" y="398" text-anchor="middle">0</text><text x="166.7" y="398" text-anchor="middle">1</text><text x="273.3" y="398" text-anchor="middle">2</text><text x="380" y="398" text-anchor="middle">3</text><text x="486.7" y="398" text-anchor="middle">4</text>
<text x="300" y="415" text-anchor="middle">C (wt%)</text>
<text x="52" y="338" text-anchor="end">727</text><text x="52" y="271" text-anchor="end">912</text><text x="52" y="187" text-anchor="end">1147</text><text x="52" y="98" text-anchor="end">1394</text><text x="52" y="46" text-anchor="end">1538</text>
<text x="12" y="200" transform="rotate(-90 12 200)" text-anchor="middle">Temperature (℃)</text>
</g>
<g stroke="currentColor" stroke-width="1.5" fill="none">
<path d="M60 42.3L116.5 57.8L518.7 183.1L540 176"/>
<path d="M60 42.3L69.6 57.8L60 94.2M78.1 57.8L60 94.2M69.6 57.8H116.5"/>
<path d="M78.1 57.8L288.3 183.1H540"/>
<path d="M141.1 334.3L288.3 183.1"/>
<path d="M60 267.7L141.1 334.3"/>
<path d="M60 267.7L62.3 334.3L60 380"/>
<path d="M62.3 334.3H540"/>
</g>
<path d="M141.1 200V380" stroke="var(--accent)" stroke-width="1.5" stroke-dasharray="4 4"/>
<g fill="var(--accent)"><circle cx="141.1" cy="334.3" r="3.5"/><circle cx="288.3" cy="183.1" r="3.5"/><circle cx="518.7" cy="183.1" r="3.5"/></g>
<g font-size="12" fill="currentColor">
<text x="330" y="90">L (liquid)</text>
<text x="262" y="142" text-anchor="middle">γ + L</text>
<text x="200" y="225" text-anchor="middle">γ (austenite)</text>
<text x="200" y="241" text-anchor="middle" font-size="11">FCC</text>
<text x="420" y="265" text-anchor="middle">γ + Fe₃C</text>
<text x="88" y="320" text-anchor="middle" font-size="10">α+γ</text>
<text x="340" y="362" text-anchor="middle">α + Fe₃C</text>
<text x="160" y="30">δ-ferrite (BCC)</text>
<text x="150" y="372">α (ferrite, BCC)</text>
</g>
<g stroke="currentColor" stroke-width="0.8" fill="none"><path d="M158 26L64 64"/><path d="M148 368L63 352"/></g>
<g font-size="10" fill="var(--accent)">
<text x="160" y="326">0.76%, 727 ℃ (eutectoid)</text>
<text x="292" y="200">2.14%</text>
<text x="514" y="200" text-anchor="end">4.3%</text>
</g>
<text x="538" y="230" font-size="10" text-anchor="end" fill="currentColor">continues to Fe₃C (6.7%) →</text>
</svg>
<figcaption>A simplified Fe-Fe₃C phase diagram covering only 0 to 4.5 wt% C. The red dots are the eutectoid point (0.76%, 727 ℃), the maximum solubility in γ (2.14%, 1147 ℃), and the eutectic point (4.3%, 1147 ℃). The red dashed line is the 0.76% carbon steel cooled in the figure below.</figcaption>
</figure>

<span class="lv">Phase Transformations</span> Quenching makes use of this transformation and of the difference in solid solubility. Dissolve carbon in the austenite, and the result then depends on how you cool it.

<figure class="fig">
<svg viewBox="0 0 560 230" style="width:min(560px,100%)" role="img" aria-label="Schematic: austenite becomes pearlite on slow cooling and martensite on quenching">
<g fill="none" stroke="currentColor" stroke-width="1.5">
<rect x="10" y="75" width="160" height="80" rx="6"/>
<rect x="370" y="10" width="180" height="90" rx="6"/>
<rect x="370" y="130" width="180" height="90" rx="6"/>
<path d="M170 105L362 55M170 125L362 175"/>
<path d="M352 50L362 55L354 63M352 168L362 175L351 181"/>
</g>
<g fill="none" stroke="currentColor" stroke-width="1.2"><rect x="128" y="95" width="30" height="30"/><rect x="505" y="150" width="26" height="40"/></g>
<circle cx="143" cy="110" r="4" fill="var(--accent)"/>
<circle cx="518" cy="170" r="4" fill="var(--accent)"/>
<g stroke="currentColor" stroke-width="3"><path d="M505 45V90M513 45V90M521 45V90M529 45V90"/></g>
<g stroke="var(--accent)" stroke-width="1.5"><path d="M509 45V90M517 45V90M525 45V90"/></g>
<g font-size="12" fill="currentColor">
<text x="20" y="100">austenite γ</text>
<text x="20" y="118" font-size="11">FCC</text>
<text x="20" y="136" font-size="11">C in solid solution</text>
<text x="380" y="35">pearlite</text>
<text x="380" y="55" font-size="11">ferrite α (BCC)</text>
<text x="380" y="71" font-size="11">+ cementite Fe₃C</text>
<text x="380" y="87" font-size="11">lamellar structure</text>
<text x="380" y="155">martensite α′</text>
<text x="380" y="175" font-size="11">BCT, c/a &gt; 1</text>
<text x="380" y="191" font-size="11">trapped C stretches the</text>
<text x="380" y="207" font-size="11">lattice along one axis</text>
</g>
<g font-size="11" fill="currentColor">
<text x="250" y="38" text-anchor="middle">slow cooling</text>
<text x="250" y="53" text-anchor="middle">C escapes by diffusion</text>
<text x="250" y="192" text-anchor="middle">quenching</text>
<text x="250" y="207" text-anchor="middle">diffusionless, C cannot escape</text>
</g>
</svg>
<figcaption>Two paths for cooling a 0.76% carbon steel from the austenite range. The red dots are carbon. The vertical stripes in pearlite stand for alternating layers of ferrite (navy) and cementite (red).</figcaption>
</figure>

- **Slow cooling.** Below 727 ℃ austenite turns into ferrite, but ferrite can dissolve only 0.02 wt% carbon. The leftover carbon gathers by diffusion into cementite (Fe₃C), and the result is pearlite, with ferrite and cementite stacked in layers.
- **Quenching.** The carbon has no time to diffuse. The lattice, on its way from FCC to BCC, locks up with the carbon still inside as BCT (body-centered tetragonal), stretched along one axis. That is martensite. The distorted lattice blocks dislocation motion, so it is very hard and brittle. It is therefore usually tempered to bring back some of its toughness.

## Compared with HCP

HCP (hexagonal close-packed) has the same APF as FCC, 0.74, and the same coordination number, 12. The only difference is whether the close-packed planes stack as ABAB or as ABCABC (FCC).

Yet HCP metals such as Mg do not stretch well at room temperature. Their only close-packed plane is the basal plane (0001), in a single orientation, so the only easy slip systems are the 3 directions on that plane. Only 2 of them are independent. For a polycrystal to deform uniformly without gaps opening at grain boundaries, it needs 5 independent slip systems (the von Mises criterion). Basal slip alone cannot meet it. The APF is the same, but the ductility is different. This confirms the order of reasoning set out above.

## Common misconceptions

**"A higher APF means better ductility."** FCC and HCP have the same APF but different ductility. Judge ductility by the close-packed plane and the slip systems that move easily.

**"BCC has more slip systems, so it bends more easily."** Even with many of them, each one is hard to activate because the screw dislocation core is non-planar, and that difficulty is sensitive to temperature. That is where the DBTT comes from.

<span class="lv">Semiconductor Processing</span> **"The thermal oxidation rate of Si is set by planar density."** Only half right. In the Deal-Grove model, the oxidation rate splits into two terms.

| Term | What sets it | Dependence on orientation |
|---|---|---|
| linear rate constant B/A | The reaction at the Si/SiO₂ interface | Yes. B/A(111) ≈ 1.68 × B/A(100) |
| parabolic rate constant B | Diffusion of the oxidant through the oxide already formed (amorphous) | Almost none at high temperature and for thick oxides |

The mainstream explanation is that the interface reaction runs faster when there are more Si atoms at the interface, that is, more reaction sites ([Deal-Grove model summary](https://www.iue.tuwien.ac.at/phd/hollauer/node16.html)). But the number of Si atoms per plane works out to (110) 9.6 × 10¹⁴ cm⁻² > (111) 7.8 × 10¹⁴ > (100) 6.8 × 10¹⁴. In the intermediate thickness range, where the linear and parabolic terms both act, the reported oxidation rate is (111) > (110) > (100), which does not match the density order. So it is explained with modified models that add oxide stress to planar density ([the Irene and Massoud line of work](https://www.cambridge.org/core/journals/mrs-online-proceedings-library-archive/article/abs/thermal-xidation-of-silicon-in-dry-oxygen-the-role-of-crystallographic-orientation/46DF0DAC960195974CC53DE7F06FD85C)).

A crossover has also been reported, where (110) is faster than (111) in the thin initial regime and the order flips as the oxide thickens. Whether this crossover appears depends on the temperature and the oxidant. Planar density is the starting point; explaining the order also takes stress and process conditions.

## In semiconductors

Semiconductor crystals such as Si raise different questions from metals. Interconnect and packaging metals use the order of reasoning above as is.

| Perspective | Semiconductor crystals (Si, etc.) | Interconnect and packaging metals (Cu, W, etc.) |
|---|---|---|
| First question | Which plane or direction suits the process | How much does it deform and diffuse |
| Concepts used | crystal orientation, bond directionality, lattice parameter | slip system, diffusion, solid solubility |
| slip | A defect to eliminate | plastic deformation that absorbs stress |

**The structure of Si.** Si has the diamond cubic structure: an FCC lattice with two atoms, at (0,0,0) and (¼,¼,¼), on each lattice point.

| Item | Value |
|---|---|
| lattice parameter | 5.431 Å |
| coordination number | 4 (sp³ tetrahedral bonds) |
| APF | ≈ 0.34 |

The bonds point only in tetrahedral directions, so each atom has just 4 neighbors and the empty space is correspondingly large. Even on the same FCC lattice, how the atoms are placed changes the empty space a great deal.

<span class="lv">Semiconductor Devices</span> **Properties that depend on direction.**

| Property | Dependence on direction or plane | Where it matters in processing |
|---|---|---|
| Young's modulus | ⟨100⟩ about 130 GPa, ⟨111⟩ about 187 GPa | Wafer and package stress analysis has to include direction |
| interface trap density (D_it) | Reported lower on (100) than on (111) | One reason MOSFETs use (100) wafers |
| Thermal oxidation rate | Faster on (111) than on (100) | See misconception 3 above |

<span class="lv">Semiconductor Processing</span> **Slip is a defect.** Si also slips on {111}⟨110⟩ at high temperature.

- In a metal this is ductility, but in a wafer, slip dislocations caused by thermal stress lead to warpage and leakage and lower the yield.
- The larger the wafer, the larger the thermal stress and the stress from its own weight, and the more easily slip occurs.

<span class="lv">Semiconductor Processing</span> **Lattice mismatch.** Stacking different crystals creates strain in proportion to the difference in lattice parameter.

- Ge has a lattice parameter about 4% larger than Si. When SiGe is grown on Si, misfit dislocations form at the interface as soon as the layer passes the critical thickness.
- The same strain is sometimes applied on purpose to raise carrier mobility (strain engineering).

<span class="lv">Electronic Packaging</span> **Where metal meets Si.** Cu and Si have very different CTEs (coefficient of thermal expansion).

<figure class="fig">
<svg viewBox="0 0 520 250" style="width:min(520px,100%)" role="img" aria-label="TSV cross-section comparing room temperature with after heating. Cu expands more than Si, bulges out at the top, and stresses the interface">
<rect x="30" y="60" width="200" height="140" fill="currentColor" opacity="0.12"/>
<rect x="110" y="60" width="40" height="140" fill="var(--accent)" opacity="0.75"/>
<rect x="290" y="60" width="200" height="140" fill="currentColor" opacity="0.12"/>
<path d="M370 50Q390 44 410 50V200H370Z" fill="var(--accent)" opacity="0.75"/>
<g stroke="currentColor" stroke-width="1.5" fill="none">
<path d="M366 100H350M354 96L350 100L354 104M366 150H350M354 146L350 150L354 154"/>
<path d="M414 100H430M426 96L430 100L426 104M414 150H430M426 146L430 150L426 154"/>
<path d="M390 42V30M386 34L390 30L394 34"/>
</g>
<g font-size="12" fill="currentColor">
<text x="130" y="35" text-anchor="middle">Room temperature</text>
<text x="390" y="14" text-anchor="middle">After heating (ΔT)</text>
<text x="60" y="135">Si</text><text x="130" y="135" text-anchor="middle" fill="#fff">Cu</text>
<text x="320" y="135">Si</text><text x="390" y="135" text-anchor="middle" fill="#fff">Cu</text>
<text x="420" y="38" font-size="11">Cu protrusion</text>
<text x="300" y="222" font-size="11">Cu: compression</text>
<text x="300" y="238" font-size="11">Si: radial compression, hoop tension</text>
</g>
<g font-size="11" fill="currentColor">
<text x="30" y="222">α_Cu ≈ 17 ppm/K</text>
<text x="30" y="238">α_Si ≈ 2.6 ppm/K</text>
</g>
</svg>
<figcaption>Schematic cross-section of a TSV. On heating, Cu tries to expand much more than Si, but the surrounding Si holds it back, so stress builds at the interface and the Cu is pushed out at the top (Cu protrusion). The deformation is exaggerated for clarity.</figcaption>
</figure>

| Item | Value |
|---|---|
| Cu CTE | About 17 ppm/K |
| Si CTE | About 2.6 ppm/K |
| Strain mismatch between the two at ΔT = 200 K | (17 − 2.6) × 10⁻⁶ × 200 ≈ 0.29% |

- Every rise and fall in temperature adds thermal stress at the interface, which can lead to delamination or Si cracks.
- This difference is the main input to package thermal analysis.
- How much of that stress the FCC Cu takes up through plastic deformation brings us back to the order of reasoning for metals above.

## In my project

In [TGV copper filling](/projects/tgv-copper-filling) I laid a Ni seed layer on glass and plated Cu on top of it. Ni and Cu are both FCC, with lattice parameters of 3.523 Å and 3.615 Å. The lattice mismatch is (3.615 − 3.523) ÷ 3.523 ≈ 2.6%, smaller than for Ge on Si (about 4.2%).

This figure is weak evidence for interface stability, though. Lattice mismatch matters most for epitaxial growth or a coherent interface, where one crystal continues the lattice of the other. An electroless Ni seed on glass is polycrystalline, and electroless Ni is usually Ni-P, whose crystallinity varies with the conditions. Cu and Ni form an isomorphous system, soluble in each other at every composition, so at high temperature they interdiffuse and mix, and calling the interface "stable" becomes vague. What I actually judged the interface by was delamination. At 10 to 30 % ultrasonic power the seed did not delaminate; from 40 % the plated layer peeled.

## Check yourself

These are questions people often get wrong. Think of your answer first, then open it.

<details>
<summary>1. FCC and HCP have the same APF, 0.74. Do they have the same ductility, then?</summary>
<p>No. Both have a close-packed plane, but FCC has {111} in four orientations, giving 12 slip systems, while HCP has only the basal plane, giving 3 easy slip systems at room temperature. Judge ductility by the slip systems that move easily.</p>
</details>

<details>
<summary>2. BCC has 48 slip systems, more than FCC (12). Does it stretch better, then?</summary>
<p>No. There are many of them, but the screw dislocation core is non-planar, spread toward three {110} planes, so it is hard to move. It relies on thermal activation, so it gets sharply harder at low temperature. That is where the DBTT comes from.</p>
</details>

<details>
<summary>3. The main slip systems of FCC and BCC have the same d/b. Why is the Peierls stress different?</summary>
<p>The Peierls-Nabarro formula assumes the dislocation core lies flat on one plane. FCC fits this assumption, and splitting into partials shortens b, making d/b even larger. In a BCC screw dislocation the core spreads in three dimensions, which the formula cannot capture.</p>
</details>

<details>
<summary>4. BCC has a lower APF and so more empty space. Does it dissolve more carbon, then?</summary>
<p>The opposite. Its empty space is broken into many small sites, and even the largest, the tetrahedral site, has r/R ≈ 0.291. FCC has a single large octahedral site with r/R ≈ 0.414. That is why γ-Fe (about 2.1 wt%) dissolves far more than α-Fe (about 0.02 wt%).</p>
</details>

<details>
<summary>5. Does carbon also diffuse faster in γ-Fe, where more of it dissolves?</summary>
<p>No. Carbon diffuses faster in the less densely packed α-Fe. Solid solubility and diffusion are separate questions.</p>
</details>

<details>
<summary>6. Is martensite BCC?</summary>
<p>Strictly, it is BCT. With the carbon unable to escape, the lattice stretches along one axis on its way from FCC to BCC, so c/a is greater than 1. The less carbon, the closer c/a gets to 1, and the more it resembles BCC.</p>
</details>

<details>
<summary>7. When pure iron is heated and changes from BCC to FCC at 912 ℃, does its volume increase?</summary>
<p>It decreases. FCC has the higher APF, so the same number of atoms takes up less volume. It is a rare case where the volume drops suddenly during heating.</p>
</details>

<details>
<summary>8. Si has an FCC lattice. Does it stretch like Cu?</summary>
<p>No. The lattice is FCC, but the atomic arrangement is diamond cubic and the bonds are directional covalent bonds. At room temperature dislocations can barely move, so it breaks. On the same FCC lattice, a different bond type and basis give different properties.</p>
</details>

<details>
<summary>9. Is (111) the fastest to oxidize thermally in Si because it has the highest planar density?</summary>
<p>No. Per plane, Si has the most atoms on (110), with (111) second. The starting point is that the interface reaction is faster at higher atomic density, but explaining the order (111) &gt; (110) &gt; (100) in the intermediate thickness range, where the linear and parabolic terms mix, also takes oxide stress. Once the oxide is much thicker and the parabolic term (B) sets the rate, diffusion dominates and the orientation difference almost disappears. The two ranges have to be kept apart.</p>
</details>
