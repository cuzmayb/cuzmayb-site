---
title: How to read the JEDEC thermal standards (JESD51)
date: 2026-11-29
view: Personal study
keyword: Thermal
summary: Behind a single θJA number on a datasheet sit three standard documents. Start with which board, what air conditions and which method it was measured with.
tags: [JEDEC, JESD51, Thermal, θJA, ΨJT]
---

## What confused me first

While doing HBM thermal analysis I tried to take θJA straight from a package datasheet. The same package had noticeably different values in different sources. I assumed one of them was wrong, but they had been measured under different conditions.

JESD51 is not one document but a numbered family. To understand one number, first find out which documents were combined to produce it.

## Sort the document numbers first

| Role | Document | What it fixes |
|---|---|---|
| Method | JESD51-1 | Measuring junction temperature electrically (temperature-sensitive parameter) |
| Environment | JESD51-2A | Natural convection, still air |
| | JESD51-6 | Forced convection, moving air |
| | JESD51-8 | Junction-to-board |
| Board | JESD51-3 | 1s board, a single-layer board with low thermal conductivity |
| | JESD51-7 | 2s2p board, a four-layer board with internal copper planes |
| | JESD51-9 | Board for area array packages such as BGA |
| θJC | JESD51-14 | Transient dual interface (TDI) method |
| Reporting and use | JESD51-12 | How to report values and where to use them |

A note like "JESD51-2A, JESD51-7" next to a datasheet θJA means "measured in still air on a four-layer board". A 1s board and a 2s2p board pull different amounts of heat out through the bottom, so θJA changes a lot between them. That was the difference between the two sources I had.

## θ and Ψ are different

At first I read both as "thermal resistance". The definitions say otherwise.

- **θ (thermal resistance)**: measured under conditions that force practically all the heat through one path. For θJC only one case face touches the heat sink and the rest is insulated.
- **Ψ (thermal characterization parameter)**: the temperature difference between two points divided by the total power, while heat spreads along many paths as it would in real use. It divides by total power, not by the heat that actually flowed along that path, so it is not a resistance.

So they are used in different places.

- θJA is for comparing packages with each other. My product's board and enclosure differ from the JEDEC board, so computing the real junction temperature from θJA gives the wrong answer.
- ΨJT is for estimating junction temperature backwards from the temperature measured at the center of the package top in the real device. Ψ is usually small, so the surface and junction temperatures come out close.
- θJC is for heat-sink design and as a boundary condition in thermal simulation.

## Why θJC has its own document

The old method (MIL-STD-883) put a thermocouple on the case surface. But the case temperature in the θJC definition is the temperature at the boundary between the package and the TIM, where there is physically no place to put a thermocouple. Each company attached thermocouples differently, and the values didn't agree.

The TDI method in JESD51-14 does not measure that temperature directly. It measures the transient thermal response Zth(t) twice, changing only the interface between case and heat sink (for example a dry contact and thermal grease). While heat is still inside the chip the two curves overlap; they split the moment heat crosses the case and reaches the changed interface. The point where they split is θJC.

This uses the same Zth(t) signal as my [structure function post](/blog/why-only-first-layer). Once I understood why deeper layers were hard to see in the structure function, it also made sense why TDI uses only one point, "where do they split". A single boundary can be picked up fairly reliably.

## Reading order

When I open a new document I read it in this order.

1. **Scope**: which packages and which heat paths the standard covers. JESD51-14 narrows its scope in the title itself, to "devices with heat flow through a single path".
2. **Terms and definitions**: symbol definitions. Even the same letters, such as TA, TT and ΨJB, have slightly different reference points from document to document.
3. **Environment and board**: the parts that refer to other numbered documents. This is where the combination is decided.
4. **shall / should**: shall is a requirement, should is a recommendation. When comparing data, just matching the shall parts clears up many of the differences.
5. **Reporting format**: JESD51-12. It lists which conditions must be stated along with a value. Conversely, if a datasheet leaves those conditions out, I treat the value with suspicion.

## Not sorted out yet

HBM stacks several dies and has heat sources in several places. A single θJA that assumes one device cannot describe it. I have confirmed that JESD51-31 exists for multi-chip packages, but I haven't read it yet. I'll continue here once I have.

## References

- JEDEC, JESD51-2A (2008), JESD51-14 (2010), JESD51-12
- ROHM, *How to Use the Thermal Resistance and Thermal Characteristics Parameters* (2023)
