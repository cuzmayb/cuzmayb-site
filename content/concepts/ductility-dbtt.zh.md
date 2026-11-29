---
title: 延性与 DBTT
group: 力学性能
summary: 延性衡量材料在断裂前能发生多少塑性变形。BCC 金属在温度降低时会从韧性断裂转变为脆性断裂，这个分界温度就是 DBTT。
tags:
  - 力学性能
  - 延性
  - DBTT
---

没有标注的内容在材料科学基础（Callister 教材的水平）中学到。更高阶课程讲的部分，用 <span class="lv">课程</span> 这样的标签注明课程名。各学校的课程名称略有不同。

## 出发点

[FCC, BCC](/concepts/fcc-bcc) 页面的表中写着"低温行为：FCC 保持延性，BCC 有 DBTT"。原子层面的原因在那里已经整理过。但延性（ductility）怎么测、DBTT 用什么试验来确定，并没有单独整理。本页汇总的就是这些测量方面的概念。

## 应力-应变曲线

拉伸试验从两端拉伸试样，记录载荷 F 和伸长量 Δl。分别除以原始横截面积 A₀ 和原始长度 l₀，就得到工程应力（engineering stress）σ = F/A₀ 和工程应变（engineering strain）ε = Δl/l₀。把两者画成图，就是工程应力-应变曲线。

<figure class="fig">
<svg viewBox="0 0 560 300" style="width:min(560px,100%)" role="img" aria-label="工程应力-应变曲线。延性金属的曲线依次经过弹性阶段、用 0.2% 偏移法确定的屈服强度、均匀塑性变形、UTS、颈缩和断裂，曲线下的面积为韧性。脆性材料的曲线直线上升后立即断裂">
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
<text x="20" y="140" transform="rotate(-90 20 140)" text-anchor="middle">工程应力 σ</text>
<text x="530" y="266" text-anchor="end">工程应变 ε</text>
<text x="72" y="266" text-anchor="middle" font-size="10">0.2%</text>
<text x="235" y="293" text-anchor="middle">%EL（断裂后残留的永久变形）</text>
<text x="100" y="200">弹性 (E = σ/ε)</text>
<text x="112" y="140">σ_y (0.2% 偏移)</text>
<text x="150" y="110">均匀塑性变形</text>
<text x="300" y="46" text-anchor="middle">UTS</text>
<text x="385" y="56">necking（颈缩）</text>
<text x="456" y="116">断裂</text>
<text x="330" y="102">延性金属</text>
<text x="290" y="212" text-anchor="middle">曲线下面积 = 韧性（toughness）</text>
<text x="112" y="46" fill="var(--accent)">脆性材料</text>
</g>
</svg>
<figcaption>深蓝色是延性金属，红色是脆性材料。为了便于看清，0.2% 偏移画得比较大。断裂后卸载时，弹性变形部分会回弹（右侧虚线），所以 %EL 按回弹后剩下的长度来量。坐标轴上故意没有标数字。</figcaption>
</figure>

曲线从左往右这样读。

- **弹性阶段（elastic region）。** σ 与 ε 成正比，卸载后恢复原长。斜率是杨氏模量（Young's modulus）E = σ/ε。
- **屈服强度（yield strength）σ_y。** 偏离直线、开始发生塑性变形（plastic deformation）时的应力。大多数金属没有明显的拐点，所以把弹性直线向右平移 0.002（0.2%）应变，取它与曲线的交点作为 σ_y。这就是 0.2% 偏移法。
- **均匀塑性变形（uniform plastic deformation）。** 整个试样均匀变细并伸长。位错堆积产生加工硬化（strain hardening），应力持续上升。
- **抗拉强度（ultimate tensile strength, UTS）。** 曲线的最高点。从这里开始，硬化跟不上截面积的减小。
- **颈缩（necking）。** 变形集中到一处，只有那一段变细。实际截面在减小，而 σ 仍除以原始截面积 A₀，所以工程应力下降。颈缩处的真应力（true stress）则继续上升。
- **断裂（fracture）。** 在颈缩处断开。

### 衡量延性与韧性的指标

延性用断裂前发生了多少塑性变形来衡量。常用两个值。

| 指标 | 定义 | 备注 |
|---|---|---|
| %EL（elongation，伸长率） | (l_f − l₀) / l₀ × 100 | l_f 是断裂后把两段对接起来量得的长度。必须同时注明标距 l₀ 才能比较 |
| %RA（reduction in area，断面收缩率） | (A₀ − A_f) / A₀ × 100 | A_f 是断口的截面积。反映颈缩有多深 |

%EL 随 l₀ 变化的原因是颈缩。伸长量中由颈缩区贡献的部分与 l₀ 无关，大致恒定。所以 l₀ 越短，这部分所占比重越大，%EL 就越高。

韧性（toughness）是到断裂为止单位体积吸收的能量，即曲线下的面积。强度和延性都要有，面积才大。脆性材料（红线）即使 σ 升得很高，也会在没有塑性变形的情况下立即断裂，面积很小。

| 性能 | 曲线上看哪里 | 回答什么问题 |
|---|---|---|
| 强度（strength） | σ_y、UTS 的高度 | 能承受多大的应力 |
| 延性（ductility） | 到断裂点的横向长度 | 断裂前能伸长多少 |
| 韧性（toughness） | 曲线下的面积 | 断裂前能吸收多少能量 |

## 韧性断裂与脆性断裂

看断口就能知道是以哪种方式断裂的。

| | 韧性断裂（ductile fracture） | 脆性断裂（brittle fracture） |
|---|---|---|
| 断裂前的变形 | 包括颈缩在内，塑性变形大 | 几乎没有塑性变形 |
| 裂纹扩展 | 缓慢且稳定。要继续加载才会扩展 | 快速且不稳定。一旦开始就会自行扩展 |
| 机理 | 内部形成微孔（microvoid），长大并相互连接（microvoid coalescence） | 沿特定晶面劈开的解理（cleavage，穿晶断裂），或沿晶界扩展的沿晶（intergranular）断裂 |
| 宏观形貌 | 杯锥状（cup-and-cone）。中间平坦，边缘是 45° 的剪切唇 | 垂直于载荷的平坦断面 |
| 放大观察（SEM） | 密布凹陷的韧窝（dimple） | 发亮的平坦小刻面（facet），以及像河流支流一样分叉的河流花样（river pattern） |

杯锥状断口是按顺序形成的。颈缩中心先出现微孔，微孔连接成垂直于载荷的裂纹。裂纹向外扩展，剩下的边缘环沿最大切应力方向，即约 45° 断开。

脆性断裂危险，是因为它没有预兆。韧性断裂时能看到试样伸长、变细，而脆性断裂即使在低于 σ_y 的工程应力下，从缺口或缺陷处萌生的裂纹也会瞬间横穿整个截面。

## 夏比冲击试验与 DBTT

拉伸试验是慢慢拉的。实际结构破坏的情形，往往有缺口、加载快、温度低。把这三个条件同时加上的试验就是夏比冲击试验（Charpy impact test）。

- 在方形棒状试样中间开一个 V 形缺口（V-notch）。
- 从规定高度释放摆锤（pendulum），打击缺口的背面。
- 摆锤打断试样后升起的高度比初始高度低。这一势能差就是试样吸收的能量，单位为 J。

在多个温度下重复同样的试验，把吸收能量对温度作图，不同材料会得到不同的形状。

<figure class="fig">
<svg viewBox="0 0 560 270" style="width:min(560px,100%)" role="img" aria-label="夏比吸收能量与温度的关系。FCC 在所有温度下都高且平坦。BCC 是从高温的上平台、中间的转变区到低温的下平台的 S 形曲线，中点为 DBTT。高强度材料和多数 HCP 金属在整个范围内都很低">
<g stroke="currentColor" stroke-width="1.2" fill="none"><path d="M60 20V240H530"/></g>
<path d="M70 60H520" fill="none" stroke="currentColor" stroke-width="2"/>
<path d="M70 195H220C280 195 280 100 340 100H520" fill="none" stroke="var(--accent)" stroke-width="2"/>
<path d="M70 222H520" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.5"/>
<path d="M280 147.5V240" fill="none" stroke="var(--accent)" stroke-width="1" stroke-dasharray="4 3"/>
<circle cx="280" cy="147.5" r="3.5" fill="var(--accent)"/>
<g font-size="11" fill="currentColor">
<text x="20" y="130" transform="rotate(-90 20 130)" text-anchor="middle">吸收能量 (J)</text>
<text x="530" y="256" text-anchor="end">温度 T</text>
<text x="280" y="256" text-anchor="middle" fill="var(--accent)">DBTT</text>
<text x="520" y="46" text-anchor="end">FCC（Cu、Al、Ni 等）</text>
<text x="520" y="86" text-anchor="end" fill="var(--accent)">BCC（低碳钢等）</text>
<text x="360" y="122">upper shelf（韧性断裂）</text>
<text x="80" y="181">lower shelf（脆性断裂）</text>
<text x="262" y="124" text-anchor="end">transition</text>
<text x="262" y="140" text-anchor="end">（转变区）</text>
<text x="520" y="209" text-anchor="end" opacity="0.7">高强度材料、多数 HCP 金属</text>
</g>
</svg>
<figcaption>只表示形状的示意图。深蓝色粗线是 FCC，红色是 BCC，浅色线是高强度材料和多数 HCP 金属。这里把 DBTT 取在上平台与下平台的中间能量处。</figcaption>
</figure>

- **FCC。** 温度降低，吸收能量依然很高。断口一直是韧性断裂。
- **BCC。** 高温一侧有高而平的上平台（upper shelf），断口是布满韧窝的韧性断裂。低温一侧的下平台（lower shelf）能量低，断口是解理。两者之间的转变区（transition region）能量急剧下降，断口上韧性部分和脆性部分混杂。
- **高强度材料、多数 HCP 金属。** 吸收能量往往在整个温度范围内都很低。强度高意味着 σ_y 本来就高，裂纹尖端通过塑性变形吸收能量的余地小。

### DBTT 不是唯一确定的值

DBTT（ductile-to-brittle transition temperature，韧脆转变温度）是在转变区内挑出一个温度所起的名字。转变区本身有一定的温度宽度，选哪一点取决于约定。常用的判据有三种。

| 判据 | 确定方法 |
|---|---|
| 中间能量 | 吸收能量为上平台与下平台能量中间值时的温度 |
| 固定能量 | 吸收能量达到规定值时的温度。常用 27 J，有的标准也用 40 J、60 J（[tec-science](https://www.tec-science.com/?p=3296)、[TWI](https://www.twi-global.com/technical-knowledge/job-knowledge/mechanical-testing-notched-bar-or-impact-testing-071)） |
| 断口形貌 | 断口的 50% 为韧性（剪切）断口时的温度。称为 FATT（fracture appearance transition temperature） |

即使是同一种钢，判据不同，DBTT 也不同。比较 DBTT 时，要先确认它是按哪种判据确定的。

### 使 DBTT 升高或降低的因素

<span class="lv">材料力学性能</span>

即使是同一种 BCC 钢，DBTT 也会随组织和条件而变化。

| 因素 | DBTT 变化 |
|---|---|
| 晶粒尺寸（grain size）大 | 升高 |
| 晶粒细化（grain refinement） | 降低。是能同时提高强度和韧性的少有方法 |
| C、P 含量高 | 升高 |
| 应变速率（strain rate）快 | 升高。这就是冲击载荷比静载荷更危险的原因 |
| 缺口尖锐 | 升高。缺口尖端应力集中，并处于三向应力状态 |
| 中子辐照（irradiation） | 升高。是管理反应堆压力容器钢时要考虑的项目 |

### 战时船舶的断裂

第二次世界大战期间，美国用焊接方式大量建造了自由轮（Liberty ship）等货船和 T2 油轮。其中一部分在寒冷天气和冷水中出现裂纹，甚至断成两截。原因被认为包括：当时钢材中硫和磷含量高，焊缝及其周边强度低且脆，以及缺口、方形舱口转角等应力集中部位（[Mariners' Museum](https://www.marinersmuseum.org/2021/01/brittle-fracture-when-ships-split-in-two/)）。

著名的例子是 T2 油轮 SS Schenectady。1943 年 1 月 16 日夜里，试航几天后，它停靠在美国 Portland 的舾装码头时，船体中部断成两截。裂纹起始于甲板上设计中应力集中部位的一处有缺陷的焊缝。最终报告把原因归结为在使用温度下对缺口敏感的钢材（[TWI](https://www.twi-global.com/media-and-events/insights/schenectady-t2-tanker)）。它当时并不是在海上遭遇大浪。这些事故之后，钢材规范中加入了缺口韧性要求，断裂力学研究也正式开始。

## 为什么只有 BCC 会发生转变

<span class="lv">材料力学性能</span>

原子层面的原因整理在 [FCC, BCC](/concepts/fcc-bcc) 中。简单重述一下：BCC 的螺位错（screw dislocation）芯向三个面方向展开，是非平面（non-planar）结构，需要靠热激活（thermal activation）形成扭折对（kink-pair）才能运动。所以温度降低时 σ_y 急剧上升。FCC 的位错芯在密排面上扁平展开，σ_y 几乎不受温度影响。

而发生解理的应力 σ_f 涉及原子键的断裂，随温度变化不大。把两条曲线画在一起，就能看出转变发生在哪里。

<figure class="fig">
<svg viewBox="0 0 520 260" style="width:min(520px,100%)" role="img" aria-label="屈服强度和解理应力随温度的变化。屈服强度曲线越往低温越陡峭上升，解理应力几乎持平。两条线相交的温度就是 DBTT，左侧为脆性区，右侧为韧性区">
<g stroke="currentColor" stroke-width="1.2" fill="none"><path d="M60 20V230H500"/></g>
<path d="M70 30C170 160 240 190 500 200" fill="none" stroke="currentColor" stroke-width="2"/>
<path d="M70 142L500 136" fill="none" stroke="var(--accent)" stroke-width="2"/>
<path d="M185 140V230" fill="none" stroke="currentColor" stroke-width="1" stroke-dasharray="4 3" opacity="0.7"/>
<circle cx="185" cy="140" r="3.5" fill="currentColor"/>
<g font-size="11" fill="currentColor">
<text x="20" y="125" transform="rotate(-90 20 125)" text-anchor="middle">应力 σ</text>
<text x="500" y="248" text-anchor="end">温度 T</text>
<text x="185" y="248" text-anchor="middle">DBTT</text>
<text x="100" y="42">σ_y(T)：屈服强度</text>
<text x="500" y="122" text-anchor="end" fill="var(--accent)">σ_f：解理应力</text>
<text x="122" y="195" text-anchor="middle">脆性</text>
<text x="122" y="210" text-anchor="middle" font-size="10">σ_y &gt; σ_f</text>
<text x="380" y="160" text-anchor="middle">韧性</text>
<text x="380" y="175" text-anchor="middle" font-size="10">σ_y &lt; σ_f</text>
</g>
</svg>
<figcaption>BCC 金属的示意图。深蓝色是 σ_y(T)，红色是几乎持平的 σ_f。温度低于两线交点时，解理先于塑性变形发生。用这种方式解释转变的图称为 Yoffe 图，或 Cottrell 转变模型。</figcaption>
</figure>

在右侧高温区，σ_y 低于 σ_f。即使应力集中在裂纹尖端，材料也会先屈服，通过塑性变形释放应力，最终以韧性断裂告终。温度降低、σ_y 超过 σ_f 后，解理裂纹在屈服之前就先扩展了。前面的因素表也可以用这张图来解读。晶粒细化使 σ_f 比 σ_y 提高得更多，把交点向左移；快的应变速率把 σ_y 曲线往上抬，把交点向右移。FCC 的 σ_y 曲线低而平坦，不会与 σ_f 相交。

## 在封装中

<span class="lv">电子封装</span>

封装中的金属断裂主要有两种情形。一种是温度循环（thermal cycling）。芯片、基板、焊料、Cu 布线的 CTE 各不相同，每次温度升降都会在焊点和 Cu 互连上施加反复的变形。另一种是跌落/冲击载荷（drop/impact loading）。手持设备掉落时，焊点承受短促而快速的载荷，而如前所述，快的应变速率是把材料推向脆性一侧的条件。

SAC（Sn-Ag-Cu）系无铅焊料的主要成分是 Sn。常温下稳定的 β-Sn 是体心四方（body-centered tetragonal）结构，不是 FCC。有报道称 SAC305 焊点在极低温下会从可见韧窝的韧性断裂转变为脆性断裂，并把这一现象与 β-Sn 不对称的四方结构联系起来解释（[HIT 研究摘要](https://scholar.hit.edu.cn/en/publications/mechanical-properties-and-fracture-mechanisms-of-sn-30ag-05cu-sol/)）。转变温度随试样尺寸、试验方法和确定转变的判据而异，各研究报道的值不同。因此，用于极低温或低温冲击环境的封装，要另外确认焊料的低温冲击特性。

Sn 还有另一种低温现象，叫锡疫（tin pest）。在 13.2 ℃ 以下，金属态的 β-Sn（白锡，四方）可能转变为半导体的 α-Sn（灰锡，立方），此时体积增大约 27%，碎成粉末（[CALCE](https://calce.umd.edu/tin-pests)）。据说这种转变起步慢，在 −30~−40 ℃ 附近最快。在 Sn-Pb 焊料中，Pb 和杂质会抑制它，但有人担心无铅焊料的这种保护较弱。同一份 CALCE 资料总结说，块体试样中能观察到这种转变，但实际焊点由于周围的约束而相当耐受，现场尚无发生锡疫的案例。锡疫是相变，而 DBTT 是同一相内断裂方式的变化，两者要区分开来看。

## 自我检查

这些是常被搞混的问题。先想好答案再展开。

<details>
<summary>1. 强度、延性、韧性分别看曲线的哪里？</summary>
<p>强度看 σ_y 和 UTS 的高度，延性看到断裂点伸长了多少（横向长度），韧性看曲线下的面积。韧性要高度和长度兼备才会大。</p>
</details>

<details>
<summary>2. 屈服强度高的材料，韧性也一定高吗？</summary>
<p>不一定。即使 σ_y 高，如果没有塑性变形就立即断裂，曲线下的面积也很小。高强度钢在夏比试验中整个温度范围内吸收能量都偏低，就是一个例子。</p>
</details>

<details>
<summary>3. 为什么 FCC 金属几乎没有 DBTT？</summary>
<p>FCC 的位错芯在密排面上扁平展开，σ_y 几乎不受温度影响。即使温度降低，σ_y 也不会超过解理应力 σ_f，所以在裂纹尖端会持续屈服，释放应力。</p>
</details>

<details>
<summary>4. DBTT 是每种材料唯一确定的值吗？</summary>
<p>不是。转变是有温度宽度的区间，DBTT 是按判据在其中选出的一点。用中间能量、27 J 这样的固定能量，还是 50% 断口形貌（FATT），得到的值都不同。即使是同一种材料，也会随晶粒尺寸、应变速率、缺口形状而变化。</p>
</details>

<details>
<summary>5. 用同一种材料测 %EL，不同试样得到的值不一样，为什么？</summary>
<p>可能是标距 l₀ 不同。颈缩区产生的伸长与 l₀ 无关，大致恒定，所以 l₀ 越短，这部分所占比重越大，%EL 就越高。比较 %EL 时要同时注明标距。%RA 只看断口截面积，受这一影响较小。</p>
</details>

<details>
<summary>6. 颈缩开始后工程应力下降，是材料变弱了吗？</summary>
<p>不是。工程应力是除以原始截面积 A₀ 的值，没有反映颈缩使实际截面减小的部分。颈缩处的真应力（true stress）一直上升到断裂为止。</p>
</details>
