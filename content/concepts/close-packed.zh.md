---
title: 密排面与密排方向
group: 晶体结构
summary: 用密勒指数写出方向和晶面，计算线密度和面密度，找出每种结构中最密的晶面和方向。用同样的计算来理解滑移系，以及 Si 晶圆不同晶面取向之间的差别。
tags:
  - 晶体结构
  - 密勒指数
---

没有标注的内容在材料科学基础（Callister 教材的水平）中学到。更高阶课程讲的部分，用 <span class="lv">课程</span> 这样的标签注明课程名。各学校的课程名称略有不同。

## 线与面

在晶体中说"朝哪边"时，要分两种情况。方向（direction）是在晶体中画的一条线，晶面（plane）是切开晶体的一个平面。密排方向（close-packed direction）是原子沿这条线紧挨着、没有空隙地排成一列的方向。密排面（close-packed plane）是原子在面上排得最密的晶面。

两者的度量单位也不同。方向按单位长度的原子数来量，晶面按单位面积的原子数来量。FCC、BCC、HCP 的晶胞（unit cell）在 [FCC, BCC](/concepts/fcc-bcc) 页面中整理过，这里在晶胞上画出方向和晶面。

## 用密勒指数表示

密勒指数（Miller index）是把晶格常数（lattice parameter）取为 1，用坐标来表示方向和晶面的方法。

**方向。** 用终点坐标减去起点坐标，再化成最小整数比。从原点到 (1,1,0) 就是 [110]。从 (1,0,0) 到 (0,1,0)，(0,1,0) − (1,0,0) = (−1,1,0)，所以是 [−1 1 0]。教材中负数写成数字上方加横线，本页写成 −1。

**晶面。** 分三步。先读出晶面在 x、y、z 轴上的截距（与轴平行则为 ∞），再取倒数，如有分数就化成整数。晶面经过原点时截距为 0，无法读取。这时把原点移到相邻的顶点再读。

| 截距 | 倒数 | 密勒指数 |
|---|---|---|
| 1, 1, 1 | 1, 1, 1 | (111) |
| 1, ∞, ∞ | 1, 0, 0 | (100) |
| 1, 1, ∞ | 1, 1, 0 | (110) |
| ½, 1, ∞ | 2, 1, 0 | (210) |

括号形状不同，意思也不同。

| 记号 | 含义 | 例 |
|---|---|---|
| [uvw] | 一个方向 | [110] |
| ⟨uvw⟩ | 由对称性等价的一族方向（晶向族） | ⟨110⟩：[110]、[1 −1 0]、[101]、[0 1 −1] 等 |
| (hkl) | 一个晶面 | (111) |
| {hkl} | 由对称性等价的一族晶面（晶面族） | {111}：(111)、(−1 1 1)、(1 −1 1)、(1 1 −1) |

{111} 由四个互不平行的晶面组成。(−1 −1 −1) 与 (111) 平行，算作同一个晶面。

后面会反复用到两条规则。

- 方向 [uvw] 位于晶面 (hkl) 上的条件是 hu + kv + lw = 0。与晶系无关，都成立。
- 在立方晶系（cubic）中，[hkl] 方向垂直于 (hkl) 晶面。其他晶系一般不成立。

HCP 使用四轴的密勒-布拉维指数（Miller-Bravais index）(hkil)，其中 i = −(h + k)。底面是 (0001)，底面上原子相接触的方向是 ⟨1 1 −2 0⟩。

## 线密度与面密度

两个量的定义如下。

- 线密度（linear density）LD = 中心位于方向矢量上的原子数 ÷ 矢量长度
- 面密度（planar density）PD = 中心位于晶面上的原子数 ÷ 晶面面积

只计中心恰好落在线或面上的原子。只是稍微擦过截面的原子不计。线段两端的原子各算一半。面片顶点上的原子按顶点角度计入，所以正方形顶点算 ¼（90°/360°），正三角形顶点算 1/6（60°/360°）。

晶格常数与原子半径 r 的关系是：FCC 为 a = 2<math><msqrt><mn>2</mn></msqrt></math> r，BCC 为 a = 4r/<math><msqrt><mn>3</mn></msqrt></math>。

| 结构 | 方向 | 矢量长度 | 原子数 | LD |
|---|---|---|---|---|
| FCC | [100] | a = 2<math><msqrt><mn>2</mn></msqrt></math> r | 两端 ½ × 2 = 1 | 1/(2<math><msqrt><mn>2</mn></msqrt></math> r) ≈ 0.354/r |
| FCC | [110] | <math><msqrt><mn>2</mn></msqrt></math> a = 4r | 两端 ½ × 2 + 面心 1 = 2 | 1/(2r) = 0.500/r |
| BCC | [100] | a = 4r/<math><msqrt><mn>3</mn></msqrt></math> | 1 | <math><msqrt><mn>3</mn></msqrt></math>/(4r) ≈ 0.433/r |
| BCC | [110] | <math><msqrt><mn>2</mn></msqrt></math> a | 1（体心不在面对角线上） | <math><msqrt><mn>3</mn></msqrt></math>/(4<math><msqrt><mn>2</mn></msqrt></math> r) ≈ 0.306/r |
| BCC | [111] | <math><msqrt><mn>3</mn></msqrt></math> a = 4r | 两端 ½ × 2 + 体心 1 = 2 | 1/(2r) = 0.500/r |

1/(2r) 是原子排成一列紧挨着时的值，LD 不可能比它更大。LD 等于 1/(2r) 的方向就是密排方向。

| 结构 | 晶面 | 面积 | 原子数 | PD |
|---|---|---|---|---|
| FCC | (100) | a² = 8r² | 顶点 ¼ × 4 + 面心 1 = 2 | 1/(4r²) = 0.250/r² |
| FCC | (111) | 边长 4r 的正三角形：4<math><msqrt><mn>3</mn></msqrt></math> r² | 顶点 1/6 × 3 + 边中点 ½ × 3 = 2 | 1/(2<math><msqrt><mn>3</mn></msqrt></math> r²) ≈ 0.289/r² |
| BCC | (100) | a² = 16r²/3 | 顶点 ¼ × 4 = 1 | 3/(16r²) ≈ 0.188/r² |
| BCC | (110) | a × <math><msqrt><mn>2</mn></msqrt></math> a = 16<math><msqrt><mn>2</mn></msqrt></math> r²/3 | 顶点 ¼ × 4 + 体心 1 = 2 | 3/(8<math><msqrt><mn>2</mn></msqrt></math> r²) ≈ 0.265/r² |

FCC (111) 按立方体中连接三个顶点的正三角形来数。三条边都是面对角线，长度为 <math><msqrt><mn>2</mn></msqrt></math> a = 4r，面积为 (<math><msqrt><mn>3</mn></msqrt></math>/4)(4r)² = 4<math><msqrt><mn>3</mn></msqrt></math> r²。三个顶点原子各算 1/6，位于各边中点的三个面心原子各算 ½，共 2 个。

1/(2<math><msqrt><mn>3</mn></msqrt></math> r²) 是在平面上把等大圆排得最密的六方排列的值。因为每个圆占据其外切正六边形的面积 2<math><msqrt><mn>3</mn></msqrt></math> r²。PD 等于这个值的晶面就是密排面。原子大小不同的金属 r 也不同，所以只比较结构的几何时，像这张表一样统一用 1/r² 为单位。

## 各结构的密排面与密排方向

| 结构 | 密排面 | 密排方向 | 一个面内的密排方向数 | 主要滑移系（slip system） |
|---|---|---|---|---|
| FCC | {111}，PD 1/(2<math><msqrt><mn>3</mn></msqrt></math> r²) | ⟨110⟩，LD 1/(2r) | 3 | {111}⟨110⟩，4 × 3 = 12 |
| HCP | (0001)，PD 1/(2<math><msqrt><mn>3</mn></msqrt></math> r²) | ⟨1 1 −2 0⟩，LD 1/(2r) | 3 | 基面滑移（basal slip），1 × 3 = 3 |
| BCC | 没有。最密的 {110} 的 PD 也只有最大值的 0.92 倍 | ⟨111⟩，LD 1/(2r) | 每个 {110} 中 2 个 | {110}⟨111⟩，6 × 2 = 12 |

**FCC。** 密排方向 ⟨110⟩ 位于密排面 {111} 内。下图中的三角形是 {111} 中的一个面 (1 −1 1)。三条边都是面对角线，各边方向 [110]、[011]、[−1 0 1] 满足 1·u − 1·v + 1·w = 0，都在这个面上。原子沿这三条边相互接触。{111} 有 4 个互不平行的面，每个面上各有 3 个 ⟨110⟩，所以滑移系为 12 个。

<figure class="fig">
<svg viewBox="0 0 400 275" style="width:min(400px,100%)" role="img" aria-label="在 FCC 晶胞上把 (1 −1 1) 面涂成三角形，并沿该面的上边画出 [110] 方向箭头。三角形上的三个顶点原子和三个面心原子用红色标出">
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
<text x="287" y="186" font-size="12" fill="currentColor">(1 −1 1) 面</text>
</g>
</svg>
<figcaption>FCC 晶胞和 {111} 中的一个面 (1 −1 1)。红色原子是中心位于该面上的原子，浅色原子在面外。箭头是面内的密排方向 [110]，从顶点 (0,0,1) 沿顶面对角线到 (1,1,1)。在这个投影中 (111) 三角形几乎是侧着看的，所以选了同属 {111} 族、正面朝向读者的面。原子画得比实际小。</figcaption>
</figure>

**HCP。** 基面（basal plane）(0001) 的原子排列与 FCC (111) 完全相同，都是六方排列，PD 也相同。不过在 HCP 中，密排面只有基面这一个取向。该面上的三个 ⟨1 1 −2 0⟩ 方向构成 3 个易滑移系。

**BCC。** 密排方向是有的。沿体对角线 ⟨111⟩，顶点、体心、顶点原子相互接触，LD 为 1/(2r)。密排面则没有。最密的 {110} 的 PD 为 3/(8<math><msqrt><mn>2</mn></msqrt></math> r²)，与六方排列值之比为 (3/4)<math><msqrt><mn>3</mn><mo>/</mo><mn>2</mn></msqrt></math> ≈ 0.92。在 (110) 面上，体心原子与顶点原子相距 <math><msqrt><mn>3</mn></msqrt></math> a/2 = 2r，正好接触；但沿 [001] 相邻的顶点原子相距 a ≈ 2.31r，隔开了 0.31r。因此在面内一个原子接触的近邻只有 4 个，少于六方排列的 6 个。

## 同一比例下的三个晶面

把原子半径取成一样，三个晶面并排画出来，PD 的差别就一目了然。

<figure class="fig">
<svg viewBox="0 0 600 220" style="width:min(600px,100%)" role="img" aria-label="用相同原子半径画出的三个晶面的原子排列。左边是 FCC (111) 的六方排列，中间是 FCC (100) 的正方排列，右边是 BCC (110) 的有心矩形排列。每种排列的二维单位面积用红线标出">
<g fill="currentColor" opacity="0.3">
<circle cx="37" cy="35" r="14"/><circle cx="65" cy="35" r="14"/><circle cx="93" cy="35" r="14"/><circle cx="121" cy="35" r="14"/><circle cx="149" cy="35" r="14"/><circle cx="51" cy="59.2" r="14"/><circle cx="79" cy="59.2" r="14"/><circle cx="107" cy="59.2" r="14"/><circle cx="135" cy="59.2" r="14"/><circle cx="163" cy="59.2" r="14"/><circle cx="37" cy="83.5" r="14"/><circle cx="65" cy="83.5" r="14"/><circle cx="93" cy="83.5" r="14"/><circle cx="121" cy="83.5" r="14"/><circle cx="149" cy="83.5" r="14"/><circle cx="51" cy="107.7" r="14"/><circle cx="79" cy="107.7" r="14"/><circle cx="107" cy="107.7" r="14"/><circle cx="135" cy="107.7" r="14"/><circle cx="163" cy="107.7" r="14"/>
<circle cx="240.6" cy="35" r="14"/><circle cx="280.2" cy="35" r="14"/><circle cx="319.8" cy="35" r="14"/><circle cx="359.4" cy="35" r="14"/><circle cx="240.6" cy="74.6" r="14"/><circle cx="280.2" cy="74.6" r="14"/><circle cx="319.8" cy="74.6" r="14"/><circle cx="359.4" cy="74.6" r="14"/><circle cx="240.6" cy="114.2" r="14"/><circle cx="280.2" cy="114.2" r="14"/><circle cx="319.8" cy="114.2" r="14"/><circle cx="359.4" cy="114.2" r="14"/><circle cx="260.4" cy="54.8" r="14"/><circle cx="300" cy="54.8" r="14"/><circle cx="339.6" cy="54.8" r="14"/><circle cx="260.4" cy="94.4" r="14"/><circle cx="300" cy="94.4" r="14"/><circle cx="339.6" cy="94.4" r="14"/>
<circle cx="431.4" cy="35" r="14"/><circle cx="477.1" cy="35" r="14"/><circle cx="522.9" cy="35" r="14"/><circle cx="568.6" cy="35" r="14"/><circle cx="431.4" cy="67.3" r="14"/><circle cx="477.1" cy="67.3" r="14"/><circle cx="522.9" cy="67.3" r="14"/><circle cx="568.6" cy="67.3" r="14"/><circle cx="431.4" cy="99.7" r="14"/><circle cx="477.1" cy="99.7" r="14"/><circle cx="522.9" cy="99.7" r="14"/><circle cx="568.6" cy="99.7" r="14"/><circle cx="431.4" cy="132" r="14"/><circle cx="477.1" cy="132" r="14"/><circle cx="522.9" cy="132" r="14"/><circle cx="568.6" cy="132" r="14"/><circle cx="454.3" cy="51.2" r="14"/><circle cx="500" cy="51.2" r="14"/><circle cx="545.7" cy="51.2" r="14"/><circle cx="454.3" cy="83.5" r="14"/><circle cx="500" cy="83.5" r="14"/><circle cx="545.7" cy="83.5" r="14"/><circle cx="454.3" cy="115.8" r="14"/><circle cx="500" cy="115.8" r="14"/><circle cx="545.7" cy="115.8" r="14"/>
</g>
<path d="M79 59.2L107 59.2L121 83.5L93 83.5ZM280.2 35L319.8 35L319.8 74.6L280.2 74.6ZM477.1 67.3L522.9 67.3L522.9 99.7L477.1 99.7Z" fill="none" stroke="var(--accent)" stroke-width="1.5"/>
<g fill="currentColor" text-anchor="middle">
<text x="100" y="172" font-size="13" font-weight="600">FCC (111)</text>
<text x="100" y="190" font-size="12">PD ≈ 0.289/r²</text>
<text x="100" y="207" font-size="11">相对最大值 1.00</text>
<text x="300" y="172" font-size="13" font-weight="600">FCC (100)</text>
<text x="300" y="190" font-size="12">PD = 0.250/r²</text>
<text x="300" y="207" font-size="11">相对最大值 0.87</text>
<text x="500" y="172" font-size="13" font-weight="600">BCC (110)</text>
<text x="500" y="190" font-size="12">PD ≈ 0.265/r²</text>
<text x="500" y="207" font-size="11">相对最大值 0.92</text>
</g>
</svg>
<figcaption>三个晶面的原子半径 r 都画得一样。红线是二维单位面积。FCC (111) 的菱形 2<math><msqrt><mn>3</mn></msqrt></math> r² 中有 1 个原子，FCC (100) 的正方形 8r² 中有 2 个，BCC (110) 的矩形 16<math><msqrt><mn>2</mn></msqrt></math> r²/3 中有 2 个。只有 FCC (111) 中一个原子与 6 个近邻接触。BCC (110) 中横向相邻的原子之间能看到空隙。</figcaption>
</figure>

## 滑移与 Si 晶圆

**滑移。** 金属一般在最密的面上、沿最密的方向滑移。面越密，面间距 d 越大；方向越密，每次移动的距离 b 越短，位错（dislocation）就越容易运动。FCC 有 12 个满足这些条件的 {111}⟨110⟩，所以延展性好。BCC 没有密排面，在 {110}、{112}、{123} 上沿 ⟨111⟩ 滑移。为什么这一差别会进一步导致低温行为的分化，整理在 [FCC, BCC](/concepts/fcc-bcc) 的 Peierls 应力与位错芯部分。

<span class="lv">半导体工艺</span> **Si 晶圆。** Si 是金刚石立方（diamond cubic）结构，相当于在 FCC 点阵的每个阵点上放两个原子（(0,0,0) 和 (¼,¼,¼)）。晶格常数为 5.431 Å。面密度按单层原子这样数。

- (100)：和 FCC 点阵的 (100) 面一样，a² 内有 2 个。(¼,¼,¼) 一侧的原子在相距 a/4 的另一个面上。
- (110)：a × <math><msqrt><mn>2</mn></msqrt></math> a 的矩形内，2 个点阵原子和 2 个 (¼,¼,¼) 一侧的原子位于同一面上，共 4 个。
- (111)：一层中只有点阵原子，每 <math><msqrt><mn>3</mn></msqrt></math> a²/4 面积 1 个。(¼,¼,¼) 一侧的原子紧贴在下一个点阵面的正下方，两层组成一对（双层，bilayer）。表中的值按其中一层计算。

| 晶面 | 原子数 / 面积 | 面密度 (cm⁻²) | 每个表面原子的断键数 | 断键密度 (cm⁻²) |
|---|---|---|---|---|
| (100) | 2/a² | 6.78 × 10¹⁴ | 2 | 1.36 × 10¹⁵ |
| (110) | 4/(<math><msqrt><mn>2</mn></msqrt></math> a²) | 9.59 × 10¹⁴ | 1 | 9.59 × 10¹⁴ |
| (111) | 4/(<math><msqrt><mn>3</mn></msqrt></math> a²) | 7.83 × 10¹⁴ | 1 | 7.83 × 10¹⁴ |

只看单层原子，(110) 最密。但在工艺中特殊的面是 {111}。

- **解理（cleavage）。** Si 最容易沿 {111} 解理。从双层之间较宽的间隙劈开时，每个原子只断一个键，单位面积断开的键数在三个面中最少。表面能也相应最低。
- **KOH 腐蚀停止（etch stop）。** 用 KOH 等碱性溶液湿法腐蚀时，{111} 比 (100) 慢得多。{111} 表面原子的四个键中有三个与下层相连，(100) 只有两个。通常用这个键数差来解释，但具体机理因模型而异。在 (100) 晶圆上开掩模窗口进行腐蚀，{111} 面会作为侧壁留下来。(100) 与 (111) 法线的夹角由 cos θ = 1/<math><msqrt><mn>3</mn></msqrt></math> 得出，为 54.74°，形成这个角度的 V 形槽（V-groove）和空腔（cavity）。

MOSFET 为什么用 (100) 晶圆，以及热氧化速率随晶面取向的差别，见 [FCC, BCC](/concepts/fcc-bcc) 的半导体部分。

## 自我检查

这些是常被搞混的问题。先想好答案再展开。

<details>
<summary>1. BCC 有密排方向却没有密排面，这怎么可能？</summary>
<p>方向和晶面是分开判断的。沿 ⟨111⟩ 原子相互接触，LD 达到最大值 1/(2r)。晶面方面，即使最密的 {110}，一个原子在面内也只与 4 个近邻接触，PD 约为六方排列的 0.92 倍。虽然有原子紧挨着的列，但这种结构无法把这些列铺成六方排列。</p>
</details>

<details>
<summary>2. 在立方晶系中，(100) 和 (001) 是同一个面吗？</summary>
<p>它们是不同的面，但由对称性等价，都属于 {100}，PD 也相同。这是因为 a = b = c 且三个轴对称。在 c 不同的四方（tetragonal）结构中（例如 BCT 的马氏体），(100) 和 (001) 并不等价。</p>
</details>

<details>
<summary>3. 前面说"⟨110⟩ 位于 {111} 内"。那么 [110] 在 (111) 上吗？</summary>
<p>不在。1·1 + 1·1 + 1·0 = 2，不满足 hu + kv + lw = 0。位于 (111) 上的 ⟨110⟩ 是 [1 −1 0]、[1 0 −1]、[0 1 −1] 这三个。说族与族之间的关系时，意思是每个面上有该方向族中的一部分。</p>
</details>

<details>
<summary>4. 在立方晶系中，[111] 方向和 (111) 面是什么关系？</summary>
<p>相互垂直。在立方晶系中，指数相同的方向就是该面的法线。在 HCP 或四方这类轴长或轴角不等的晶系中，一般不成立。</p>
</details>

<details>
<summary>5. 在 Si 中 {111} 是腐蚀停止面，也是解理面，那它是原子最密的面吗？</summary>
<p>不是。按单层原子计，面密度最高的是 (110)，为 9.59 × 10¹⁴ cm⁻²，(111) 为 7.83 × 10¹⁴ cm⁻²。{111} 特殊，是因为表面原子以三个键与下层相连，并且从双层之间劈开时断键密度最低。把金属密排面的逻辑原样套到共价晶体上会出错。</p>
</details>

<details>
<summary>6. 面密度最高的面，热氧化也最快吗？</summary>
<p>没那么简单。界面反应速率是从界面原子密度出发来解释的，但厚膜区的氧化速率顺序是 (111) &gt; (110) &gt; (100)，与面密度顺序 (110) &gt; (111) &gt; (100) 不一致。要再加上氧化膜应力等因素，顺序才对得上。详见 <a href="/concepts/fcc-bcc">FCC, BCC</a> 的热氧化部分。</p>
</details>
