---
title: 扫描电子显微镜（SEM）
group: 测量设备
summary: SEM 的分辨率和衬度由信号在样品内部何处产生、从何处逸出决定。
tags: [测量设备, SEM]
---

## 回到基础

刚学 SEM 时，我背下了“电子波长短，所以看得清”。SE 看表面、BSE 看原子序数的表也一起背了。

后来对了一下数字就卡住了。10 kV 电子的波长是 0.012 nm，而 SEM 的分辨率在 1 nm 左右。如果分辨率由波长决定，这 100 倍的差距就说不通。

于是我从头追踪电子如何穿过透镜、在样品里怎么运动。这一页就是整理的结果。

## 工作原理

扫描电子显微镜（SEM，scanning electron microscope）把电子束在样品上逐点移动照射，把每一点发出的信号量转换成亮度来成像。

<div data-fig="sem"></div>

下面的剖面图按电子束经过的顺序剖开设备。

<figure class="fig">
<svg viewBox="0 0 640 430" style="width:min(640px,100%)" role="img" aria-label="SEM 镜筒剖面示意图。从上往下依次是电子枪、阳极、聚光镜、物镜光阑、扫描线圈、物镜。电子束在聚光镜下方会聚一次后再发散，在物镜处聚到样品上的一点。扫描线圈使电子束向侧面偏转，让点在样品上移动。样品旁边是二次电子探测器，物镜下方是环形背散射电子探测器。右上方的显示器用同一扫描信号点亮同一位置。">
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
<text x="146" y="34" text-anchor="end">电子枪</text>
<text x="146" y="78" text-anchor="end">阳极（加速）</text>
<text x="146" y="117" text-anchor="end">聚光镜</text>
<text x="146" y="200" text-anchor="end">物镜光阑</text>
<text x="146" y="232" text-anchor="end">扫描线圈</text>
<text x="146" y="285" text-anchor="end">物镜</text>
<text x="146" y="310" text-anchor="end" fill="var(--accent)">BSE 探测器</text>
<text x="146" y="363" text-anchor="end">样品</text>
<text x="470" y="374" text-anchor="middle">SE 探测器</text>
<text x="540" y="231" text-anchor="middle">扫描信号</text>
<text x="550" y="168" text-anchor="middle" font-size="11" opacity="0.8">用同一信号移动显示器上的点</text>
<text x="550" y="50" text-anchor="middle">显示器</text>
<text x="312" y="176" font-size="11" opacity="0.8">crossover</text>
<text x="344" y="256" font-size="11" fill="var(--accent)">偏转的电子束</text>
<text x="300" y="410" text-anchor="middle" font-size="11" opacity="0.8">透镜不成像，只把电子束聚到一点</text>
</g>
</svg>
<figcaption>SEM 镜筒（column）剖面。红色带是电子束。它在聚光镜下方会聚一次（crossover）后再发散，物镜光阑切掉外侧的角度后，物镜把它聚到样品上的一点。虚线束是扫描线圈使电子束偏转时的情形。显示器上的红格与电子束此刻在样品上的位置相同。透镜尺寸和角度为便于观看做了夸大。</figcaption>
</figure>

1. **电子枪：引出电子并加速。** 加热灯丝（热电子发射），或在尖锐的针尖上加强电场（场发射）引出电子，再用 1~30 kV 加速。
2. **聚光镜和物镜：把电子束聚到一点。** 电磁铁弯曲电子轨道，把电子源缩小后投到样品上。这个点（probe，束斑）在好的设备上为 1 nm 左右。
3. **物镜光阑：决定电子束的角度。** 挡住大幅张开的电子，决定会聚到样品上的半角 α。
4. **扫描线圈：移动点。** 把电子束向侧面偏转，在样品上一行一行扫过。同一信号也移动显示器上的点，所以放大倍数等于显示器宽度除以扫过的宽度。
5. **探测器：计数发出的信号。** 电子束打到的点会发出二次电子（SE）、背散射电子（BSE）和 X 射线，各自的探测器计数其数量。

光学显微镜的透镜一次就把整个样品成像。SEM 的透镜只把电子束聚到一点，图像是把逐点测得的值拼起来的。所以能看清多小的东西，由发出信号的区域大小决定。

## 用数字看

电子波长由德布罗意关系 λ = h/p 加上相对论修正求得。

**λ ≈ 1.226 / <math><msqrt><mrow><mi>V</mi><mo>(</mo><mn>1</mn><mo>+</mo><mn>0.978</mn><mo>×</mo><msup><mn>10</mn><mrow><mo>−</mo><mn>6</mn></mrow></msup><mi>V</mi><mo>)</mo></mrow></msqrt></math> nm**（V 以伏特计）

入射电子在样品中直到能量耗尽所走的深度（electron range，电子射程）用 Kanaya-Okayama 公式估算。加速电压越高越深，元素越重、越致密越浅。

| 加速电压 | 电子波长 | Si 中的电子射程 | Cu 中的电子射程 |
|---|---|---|---|
| 1 kV | 0.039 nm | 约 0.03 μm | 约 0.01 μm |
| 5 kV | 0.017 nm | 约 0.5 μm | 约 0.14 μm |
| 10 kV | 0.012 nm | 约 1.5 μm | 约 0.5 μm |
| 20 kV | 0.009 nm | 约 4.7 μm | 约 1.5 μm |

波长比 1 nm 的分辨率小一百倍，电子射程则大一千倍以上。分辨率在两者之间某处决定，在哪里决定取决于看哪种信号。

<figure class="fig">
<svg viewBox="0 0 600 240" style="width:min(600px,100%)" role="img" aria-label="在对数刻度上比较长度。电子波长 0.012 nm，束斑直径约 1 nm，SE 逸出深度 1 nm 到几十 nm，光学显微镜极限 200 nm，Si 中 10 kV 时 BSE 发出深度几百 nm，Si 中电子射程 10 kV 为 1.5 μm、20 kV 为 4.7 μm">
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
<text x="60" y="64">电子波长（10 kV）</text>
<text x="220" y="64" text-anchor="middle">束斑直径（FEG）</text>
<text x="404" y="64" text-anchor="middle">光学显微镜极限</text>
<text x="279" y="97" text-anchor="middle" fill="var(--accent)">SE 逸出深度</text>
<text x="374" y="132" text-anchor="end">BSE 发出深度（Si，10 kV）</text>
<text x="468" y="202" text-anchor="end">Si 中电子射程，10 kV</text>
<text x="508" y="222" text-anchor="end">20 kV</text>
</g>
</svg>
<figcaption>每格 10 倍的对数刻度。波长比束斑直径小两个数量级，对分辨率几乎没有影响。真正决定图像分辨率的尺寸集中在 1 nm（束斑）到几 μm（电子射程）之间。选哪种信号，决定了看到的是其中哪个尺寸。</figcaption>
</figure>

## 分辨率

分两步。电子束能聚成多细的点（束斑直径），以及进去的电子在样品里扩散多远之后才把信号送出来。

### 束斑直径

<span class="lv">材料分析</span>

| 贡献 | 近似式 | α 增大时 |
|---|---|---|
| 衍射 | d_d ≈ 0.61 λ/α | 变小 |
| 球差 | d_s ≈ ½ C_s α³ | 迅速变大 |
| 色差 | d_c ≈ C_c α · ΔE/E₀ | 变大 |
| 电子源尺寸 | 由束流和电子源亮度决定 | 束流相同时变小 |

电磁透镜无法抵消像差（Scherzer 定理）。减小 α，衍射变大；增大 α，球差按 α³ 变大，所以两者相近处有最优 α。C_s = 1 mm、10 kV 时最优 α 约 9 mrad，直径约 1 nm。波长是 0.01 nm、分辨率却停在 1 nm，原因就在这里。

<figure class="fig">
<svg viewBox="0 0 520 270" style="width:min(520px,100%)" role="img" aria-label="横轴为会聚半角 α，纵轴为束斑直径，均为对数。衍射项随 α 增大而减小，球差项按 α 的三次方增大。两者合成的曲线在中间最低，该点就是最优 α">
<g fill="none" stroke="currentColor" stroke-width="1.2">
<path d="M70 26V230H476"/>
<path d="M80 52L440 192" stroke-dasharray="5 4" opacity="0.7"/>
<path d="M230 230L420 20" stroke-dasharray="5 4" opacity="0.7"/>
<path d="M305 116V230" stroke-dasharray="2 3" opacity="0.6"/>
</g>
<path d="M90 47C200 88 270 112 305 116C340 120 375 85 404 30" fill="none" stroke="var(--accent)" stroke-width="2.2"/>
<circle cx="305" cy="116" r="4.5" fill="var(--accent)"/>
<g font-size="12" fill="currentColor">
<text x="150" y="66">衍射 ∝ 1/α</text>
<text x="428" y="46" text-anchor="end">球差 ∝ α³</text>
<text x="312" y="214" fill="var(--accent)">↑ 直径最小</text>
<text x="305" y="248" text-anchor="middle">最优 α（几到十 mrad）</text>
<text x="476" y="248" text-anchor="end" font-size="11" opacity="0.8">会聚半角 α（对数）→</text>
<text x="76" y="20" font-size="11" opacity="0.8">束斑直径（对数）</text>
<text x="80" y="160" font-size="11" opacity="0.8">α 小时因衍射变模糊，束流也小</text>
</g>
</svg>
<figcaption>束斑直径与会聚半角 α。虚线分别是衍射和球差的贡献，红色曲线是两者合成的直径。透镜像差无法消除，所以靠增大 α 来减小衍射是有限度的，平衡点在几 mrad 附近。图中省略了色差和电子源尺寸项。</figcaption>
</figure>

降低电压，色差项（ΔE/E₀）变大，束斑变粗。加大束流，点也会变粗。高分辨率采用能量展宽小、亮度高出约一千倍的场发射电子枪（FEG），原因就在这里。

### 在样品内部扩散的范围

入射电子在样品中碰撞，改变方向并损失能量。这个区域就是相互作用体积（interaction volume）。信号在这里面产生，但能逸出到外面的深度由信号的能量决定。

<figure class="fig">
<svg viewBox="0 0 620 290" style="width:min(620px,100%)" role="img" aria-label="电子束从上方射入样品表面，表面下方展开梨形的相互作用体积。二次电子来自表面下很薄的一层，背散射电子来自其下更宽的区域，特征 X 射线来自最宽最深的整个区域">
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
<text x="322" y="30">电子束（直径约 1 nm）</text>
<text x="70" y="52">样品表面</text>
<text x="446" y="60" fill="var(--accent)">二次电子（SE）</text><text x="446" y="76" font-size="11" opacity="0.8">只从表面几 nm 内逸出</text>
<text x="446" y="115">背散射电子（BSE）</text><text x="446" y="131" font-size="11" opacity="0.8">直到射程百分之几十的深度</text>
<text x="446" y="197">特征 X 射线</text><text x="446" y="213" font-size="11" opacity="0.8">μm 量级，因谱线而异</text>
<text x="70" y="270" font-size="11" opacity="0.8">原子序数越低、加速电压越高，体积越大越深</text>
</g>
</svg>
<figcaption>从上方射入的电子在样品中扩散的相互作用体积。比例与实际不同。20 kV、Si 中外边界有几 μm，而红色 SE 层只有几 nm，按真实比例画的话 SE 层根本看不见。</figcaption>
</figure>

- **二次电子（SE）**：入射电子从样品原子上打出来的、能量低于 50 eV 的电子。很快被吸收，只有表面几 nm（绝缘体为几十 nm）内产生的才能出来。所以 SE 看的是表面。
- **背散射电子（BSE）**：入射电子本身被原子核大角度偏转后返回出来的电子。能量高，从更深处也能出来。
- **特征 X 射线**：外层电子填补内层空位时发出的光。能来自 μm 深处。

在 SE 中，电子束进入位置直接产生的那部分（SE1）形成 nm 分辨率。BSE 出射到表面时在大范围内产生的 SE（SE2）只会给背景铺一层模糊，抹不掉 SE1 的锐利边界。降低电压会缩小体积，SE2 也只在电子束附近发出，所以束斑稍粗，表面也可能更清晰。

<figure class="fig">
<svg viewBox="0 0 600 270" style="width:min(600px,100%)" role="img" aria-label="左边 20 kV：相互作用体积大，电子束进入处的 SE1 很窄，但 BSE 从大范围内出射到表面，使 SE2 分布很宽。右边 2 kV：相互作用体积小，SE1 和 SE2 几乎来自同一位置">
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
<text x="162" y="22" fill="var(--accent)">SE1：电子束进入的位置</text>
<text x="20" y="84" font-size="11">SE2：BSE</text><text x="20" y="98" font-size="11">出射的大范围</text>
<text x="236" y="200" font-size="11" opacity="0.8">Si 中深度几 μm</text>
<text x="482" y="92" font-size="11" opacity="0.8">约 0.1 μm</text>
<text x="450" y="130" text-anchor="middle" font-size="11">SE1 和 SE2</text><text x="450" y="144" text-anchor="middle" font-size="11">几乎在同一位置</text>
</g>
</svg>
<figcaption>红色深格是 SE1，浅色带是 SE2 发出的宽度。20 kV 时 BSE 在 μm 宽的范围内返回表面并产生 SE2，这些 SE2 给背景铺上一层模糊。2 kV 时体积本身很小，SE2 也只在电子束附近发出。这就是束斑稍微变粗、图像却可能更清晰的原因。比例与实际不同。</figcaption>
</figure>

## 衬度的来源

图像的亮度是从该点进入探测器的信号量。

**SE：表面倾斜和棱边。** 在倾斜面上，电子束在 SE 能逸出的薄层里走得更长，SE 更多（大致为 1/cosθ）。棱边有两个面可供 SE 逸出，所以更亮；孔底的 SE 被侧壁挡住，所以暗。

<figure class="fig">
<svg viewBox="0 0 640 220" style="width:min(640px,100%)" role="img" aria-label="四种情况的 SE 信号。平坦面为基准，倾斜面更多，棱边最多，孔底被侧壁挡住最少。用下方方块的深浅表示图像亮度">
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
<text x="80" y="204">平坦面</text><text x="240" y="204">倾斜面</text><text x="400" y="204">棱边</text><text x="560" y="204">孔底</text>
<text x="80" y="218" font-size="11" opacity="0.8">基准</text><text x="240" y="218" font-size="11" opacity="0.8">按 1/cos θ 增加</text><text x="400" y="218" font-size="11" opacity="0.8">有两个逸出面</text><text x="560" y="218" font-size="11" opacity="0.8">被侧壁挡住</text>
</g>
</svg>
<figcaption>红线是电子束，虚线是逸出的 SE。下方红色方块越深，该点在图像中越亮。SE 能逸出的只有表面下几 nm 的薄层，所以电子束在这层里走多长、SE 要出去的表面有多近，决定了亮度。</figcaption>
</figure>

**BSE：原子序数。** Z 越大，原子核把入射电子大角度偏转送回的比例（η）越大。通孔截面中 Cu 比 Si 亮就是这个原因。不过 Z 越大曲线越平，BSE 亮度只告诉你平均原子序数。是什么元素，用测量 X 射线的 EDS 确认。

<figure class="fig">
<svg viewBox="0 0 520 270" style="width:min(520px,100%)" role="img" aria-label="横轴为原子序数 Z，纵轴为背散射系数 η。C 0.06，Al 0.15，Si 0.16，Cu 0.30，Sn 0.4，Au 0.50。Z 越大曲线越平缓。Al 和 Si 几乎相同，Cu 约为 Si 的两倍">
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
<text x="212" y="166" font-size="11" fill="var(--accent)">Cu 约为 Si 的 2 倍</text>
<text x="300" y="200" font-size="11" opacity="0.8">Z 越大斜率越小，</text><text x="300" y="214" font-size="11" opacity="0.8">Z 每差 1 的衬度越小</text>
<text x="52" y="174" text-anchor="end" font-size="11" opacity="0.75">0.2</text><text x="52" y="114" text-anchor="end" font-size="11" opacity="0.75">0.4</text><text x="52" y="54" text-anchor="end" font-size="11" opacity="0.75">0.6</text>
<text x="160" y="248" text-anchor="middle" font-size="11" opacity="0.75">20</text><text x="260" y="248" text-anchor="middle" font-size="11" opacity="0.75">40</text><text x="360" y="248" text-anchor="middle" font-size="11" opacity="0.75">60</text><text x="460" y="248" text-anchor="middle" font-size="11" opacity="0.75">80</text>
<text x="470" y="264" text-anchor="end" font-size="11" opacity="0.8">原子序数 Z →</text>
<text x="66" y="34" font-size="11" opacity="0.8">背散射系数 η</text>
</g>
</svg>
<figcaption>入射电子中重新弹出的比例 η。数值是垂直入射时的近似值。轻元素一侧 Z 稍有不同 η 就变化很大，越往重元素一侧曲线越平。</figcaption>
</figure>

<span class="lv">材料分析</span> **EDS 的条件。** 要高效激发某元素的 X 射线，束能量应在吸收边能量的 2 倍左右。Cu Kα（吸收边 8.98 keV）需要约 20 kV，在这个电压下 X 射线来自 μm 深处，所以 EDS 的空间分辨率也在 μm 量级。

## 测量条件与限制

**真空。** 在空气中，电子会撞上气体而散开。也有往样品室通入少量气体来中和荷电的低真空 SEM，但图像没那么清晰。

**荷电。** 把每个入射电子对应的出射电子数记为 σ，σ < 1 时积累负电荷，σ > 1 时积累正电荷。绝缘体中积累的电荷使电子束偏转，图像变模糊。可以把电压降到 σ 再次等于 1 的电压 E2（光刻胶 1~2 kV，SiO₂ 约 4 kV）附近，或镀一层很薄的金或碳把电荷导走。

<figure class="fig">
<svg viewBox="0 0 540 270" style="width:min(540px,100%)" role="img" aria-label="横轴为束能量（对数），纵轴为总产额 σ。极低能量时小于 1，在 E1 超过 1，在几百 eV 达到最大，然后在 E2 再次降到 1 以下。E1 与 E2 之间带正电并会自行停止，高于 E2 时带负电并持续积累">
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
<text x="242" y="84" text-anchor="middle" fill="var(--accent)">σ &gt; 1：带正电，自行停止</text>
<text x="370" y="128">σ &lt; 1：带负电，</text><text x="370" y="142">电位大幅积累</text>
<text x="190" y="264" text-anchor="middle" font-size="11" opacity="0.75">100 eV</text><text x="310" y="264" text-anchor="middle" font-size="11" opacity="0.75">1 keV</text><text x="430" y="264" text-anchor="middle" font-size="11" opacity="0.75">10 keV</text>
<text x="496" y="248" text-anchor="end" font-size="11" opacity="0.8">束能量（对数）→</text>
<text x="76" y="64" font-size="11" opacity="0.8">每个入射电子对应的出射电子数 σ</text>
</g>
</svg>
<figcaption>绝缘体总产额 σ 随束能量变化的示意图。σ 大于 1 时出去的电子更多，表面带正电；正电荷把要逸出的 SE 拉回来，使 σ 回到 1 附近，荷电会自行停止。高于 E2 时电子留下，积累负电荷。负电位使入射电子减速，把着陆能量拉向 E2，所以这一侧最终也会停止，但在此之前表面电位会增大到几百 V 乃至 kV，电子束偏转，图像变模糊。正荷电在几 V 就停止。E1、E2 和最大值因材料而异。</figcaption>
</figure>

**只看表面。** 电子束不穿过样品，所以内部要切开来看。让电子穿过薄样品看内部的设备是 TEM。

**景深大。** α 只有几 mrad，焦点偏离时点也不太模糊。凹凸不平的断口能整体清晰，就是这个原因。

## 选择的顺序

| 想看的东西 | 信号 | 加速电压 | 依据 |
|---|---|---|---|
| 表面形貌、薄层 | SE | 低（1~5 kV） | 体积小，SE2 和荷电减少 |
| 截面上金属与 Si 的界线 | BSE | 10~20 kV | η 的差异形成 Z 衬度 |
| 是什么元素 | EDS | 吸收边的 2 倍以上 | 空间分辨率在 μm 量级 |
| 光刻胶、氧化膜 | SE | E2 附近 | 让进出的电子数平衡 |

## 常见误解

**“分辨率由电子波长决定。”** 透镜像差把 α 限制得很小，束斑因此粗到 1 nm 左右，上面还要叠加样品内部的扩散。波长只能解释为什么能突破光学显微镜 200 nm 的极限。

**“加速电压越高越清晰。”** 束斑变细，但在样品内部扩散得更宽。表面薄的结构在低电压下可能更清晰。

**“BSE 中亮的地方就是重元素 X。”** BSE 只告诉你平均原子序数，表面倾斜和晶体取向（channeling contrast）也会改变亮度。元素用 EDS 确认。

**“用 EDS 测几十 nm 薄膜的成分。”** 20 kV 时 X 射线来自几 μm 深处，会混入衬底信号。

## 在半导体中

<span class="lv">半导体工艺</span> **CD-SEM。** 从上方测量图形线宽（CD）。光刻胶受电子照射会收缩并荷电，所以降到 300~800 V 测量，线宽由边缘处的 SE 信号（edge effect，边缘效应）判定。

<span class="lv">电子封装</span> **截面 SEM。** 切开样品，看通孔是否填满，凸点界面有没有空洞（void）。BSE 中 Cu 亮，空洞是黑的。机械抛光时软的 Cu 会被抹开盖住空洞，所以用离子束（CP、FIB）切出的截面。

## 自我检查

这些是常被搞混的问题。先想好答案，再展开看。

<details>
<summary>1. 10 kV 电子的波长是 0.012 nm。为什么 SEM 分辨率停在 1 nm 左右？</summary>
<p>电磁透镜的球差和色差很大，会聚角 α 只能用几个 mrad。这样仅衍射项 0.61λ/α 就到了 nm 量级，再加上像差和电子源尺寸。图像上还要叠加样品内部扩散的信号。</p>
</details>

<details>
<summary>2. SE 和 BSE 来自同一个相互作用体积。为什么只有 SE 看表面？</summary>
<p>SE 能量低于 50 eV，在固体里很快被吸收，只有表面几 nm 内产生的才能出来。BSE 带着入射能量的相当一部分出来，所以能从更深处逸出。</p>
</details>

<details>
<summary>3. 通孔截面的 BSE 图像中，Cu 为什么比 Si 亮？</summary>
<p>背散射系数 η 随原子序数增大。Cu（Z = 29）约 0.30，Si（Z = 14）约 0.16，Cu 送回的入射电子约为 Si 的两倍。</p>
</details>

<details>
<summary>4. 观察绝缘样品时，为什么降低加速电压能减少荷电？</summary>
<p>每个入射电子对应的出射电子数 σ 等于 1 的电压（E2），光刻胶在 1~2 kV，氧化物在几 kV 以上。调到它附近，进出的电子平衡，电荷几乎不积累。高电压下 σ < 1，会积累负电荷，表面电位增大到几百 V 以上，使电子束偏转。</p>
</details>

<details>
<summary>5. 用 20 kV EDS 测 100 nm 厚薄膜的成分，会有什么问题？</summary>
<p>20 kV 时，以 Si 计，X 射线来自几 μm 深处。薄膜下面衬底的 X 射线也会被一起测到，成分就测错了。要么在保证 E₀/E_c 约为 2 的前提下降低加速电压，要么把样品减薄后用 TEM-EDS 测。</p>
</details>

<details>
<summary>6. SEM 和 TEM 最大的区别是什么？</summary>
<p>SEM 把电子束聚到一点，逐点统计从表面发出的信号。TEM 让几百 kV 的电子穿过薄样品，由透镜用透射的电子成像。样品薄、扩散减少只是条件；能看到原子排列，是因为透镜把透射电子波的相位差转换成了像。TEM 也有把电子束聚成点来扫描的 STEM 模式。</p>
</details>
