---
title: Why Samsung stacked the capacitor up instead of digging down
date: 2026-11-29
view: Personal study
keyword: 반도체 소자
summary: Trench versus stack, the split at 4M DRAM. I reread the 1988 decision from the angle of process order and failure analysis.
tags: [DRAM, Capacitor, Stack, Trench]
---

## The problem

A DRAM cell is one transistor and one capacitor. The capacitor needs enough charge for a read to tell 0 from 1. Up to 1M DRAM, a capacitor lying flat on the wafer surface gave enough capacitance. From 4M on, the cell area shrank and a flat capacitor was no longer enough.

If the area stays fixed, the only option is to use height. There were two directions.

- **Trench**: etch deep into the silicon substrate and build the capacitor on the walls. It goes down.
- **Stack**: build the transistor first and stack the capacitor on top. It goes up.

## In the late 1980s the industry was split

| Trench | Stack |
|---|---|
| IBM, TI, Siemens | Hitachi, Mitsubishi, Matsushita |
| Toshiba, NEC | |

Many of the leaders were on the trench side. Which one was right could only be known once mass production began.

## Samsung's decisive calls

**It tried both before choosing one.** In May 1986 Samsung started developing both approaches at once. Its US subsidiary (SSI) took trench, and the Korean team led by Jin Dae-je took stack. It cost twice as much, but if one side got stuck no time was lost. Samsung had already run two competing teams this way for 1M DRAM.

**It read a weakness in the leaders' progress.** Vice President Kim Kwang-ho brought back word that Japanese companies were struggling to shrink chips with trench. That was a sign trench might get through this generation but stall at the next shrink. It set off the internal debate in earnest.

**It narrowed the criterion to "can we fix it".** Jin Dae-je and Kwon Oh-hyun reported to Chairman Lee Kun-hee that with trench there is nothing you can do once a defect appears, while a stack is built upward, so you can look inside it and verify it. The record also notes that Jin, who came from IBM, had originally favored trench. Lee's own recollection follows the same line: building up is easier than digging underground, and easier to fix when something goes wrong.

**It did not follow the majority.** With IBM, Toshiba and NEC on trench, Lee settled it: "Even if Japan had not chosen stack, we go with stack." There is also testimony that he flew to the US lab himself to announce the move to stack.

**After deciding, it merged the organization.** In February 1988 the Korean team produced good 4M DRAM dies with stack first. The US trench team was then moved to marketing and information gathering, and DRAM development went entirely to the Korean team at Giheung. Samsung did not keep carrying both approaches.

## Rereading it as an engineer

"Stacking is easier" breaks down into three points in process terms. What follows is my own textbook-level understanding.

**Process order.** A trench capacitor is built into the substrate before the transistor. It then goes through every high-temperature step that follows, such as gate oxidation and source/drain activation. A stack goes on after the transistor is finished, so the two parts are easier to optimize separately.

**Failure analysis.** Raising yield means cutting open failed cells to find the cause. A trench deep in the substrate is awkward to cross-section and inspect. A structure built on top is relatively easy to reach. This is where Lee's "you can look inside" connects.

**Scaling.** Each new generation shrinks the cell again. With trench, the opening gets narrower, so it has to go deeper for the same capacitance, and neighboring trenches get closer, raising leakage and interference. Stack could mix several methods: raising the height, increasing area with cylinder shapes or a rough surface, and switching to higher-permittivity (high-k) films.

## The outcome

Many of the companies that chose trench ran into yield problems on the way to mass production. Hyundai and Goldstar also started with trench and switched to stack in 1989. Toshiba and NEC lost the lead by switching late. Samsung developed the first 64M DRAM in 1992 and became number one in DRAM market share the same year.

Today all three DRAM makers (Samsung, SK hynix, Micron) use stacked capacitors. Trench capacitors were used where memory is mixed into logic chips, such as IBM's eDRAM.

Stack has its limits too. As the capacitors grow thinner and taller, etching gets harder and the pillars lean or collapse. That limit is one reason for research into next-generation DRAM with vertically built cells.

## Stack alone was not what kept Samsung alive

Hitachi, Fujitsu and Mitsubishi were also in the stack camp and survived, but Samsung became number one. As a latecomer, it used methods of its own.

**Parallel development.** As above, two teams developed the same product in different ways at the same time. Samsung did this from 256K through 4M. It is expensive, but no time is lost if the technology choice turns out wrong. For a latecomer, lost time cost more.

**Overlapping two generations.** Samsung started 64M development in June 1990, before 16M was finished. The team that handed 4M to production moved to 64M, and the 16M team moved to 256M, rotating teams one generation ahead. To start level with the leaders, it could not wait a generation.

**Not cutting investment in a downturn.** In 1985 and 1986, when 64K DRAM prices fell below cost and the fab ran at 30% utilization, Samsung held on. From 1988 to 1991 its DRAM capital spending averaged about 400 million dollars a year, 2.3 times that of Toshiba, the biggest spender among the Japanese makers.

**Scaling up the production unit early.** In 1993, when 6-inch wafers were the standard, Samsung made Line 5 an 8-inch line. An 8-inch wafer yields about twice as many chips, so even though 16M was developed around the same time as in Japan, Samsung pulled ahead in volume.

All four point the same way. When things are uncertain, widen the options to buy time; once the call is clear, put everything on one side and bet big. The stack decision sits inside that pattern.

## What I take from it

Lee later said he had a feeling stack was right but was not 100% sure, and that he was lucky. In 1988 no one could know which was correct before mass production.

What I take from the story is the criterion. When two technologies look about equal in performance, the one where you can find and fix the cause of a problem had the edge in mass production. After working on finding thermal defects in HBM and learning that a layer you cannot see is also a layer you cannot fix, that criterion hits closer.

## References

- Electronic Times (전자신문), "[50 Years of Korean Semiconductors] Samsung went stack, Hyundai went trench" (2016-08-31, Korean)
- Song Sung-soo, "The fruit of competition and luck", Uri History Net, National Institute of Korean History (Korean)
- Shin Dong-A, "Exploring economic thinker Lee Kun-hee 35" (2022-07-23, Korean)
- Seoul Economic Daily, "[Moments of choice] Samsung Electronics semiconductors" (2006-08-27) and "How did Samsung become number one within 10 years of entering DRAM?" (2019-12-17, Korean)
- Song Sung-soo, "The first development and mass production of 64M DRAM", HelloDD (2026-07-21, Korean)
