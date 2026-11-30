---
title: Attention Is All You Need，从公式读懂为什么可以舍弃循环
date: 2026-11-30
view: 个人学习
keyword: AI
summary: 注意力如何解决 RNN 只能逐步计算的问题，Q·K·V、√dₖ 缩放、多头、位置编码各自防止了什么问题，用论文自己的公式和数字逐一跟读。
tags: [Transformer, Attention, 论文]
---

我重读了 Vaswani 等 8 位作者在 NIPS 2017 发表的 Transformer 论文。正文不到 10 页，公式也只有几个。但每个公式都针对前代模型的一个具体问题，顺着"加了什么、为什么加"读下去，整个结构就清楚了。本文的数字和引文都来自这篇论文（NIPS 会议版）。论文里没有、由我补充的解读，都会注明。

## 出发点：RNN 必须等上一步算完

2017 年翻译模型的主流是 RNN（LSTM、GRU）编码器-解码器。RNN 用 h<sub>t−1</sub> 和第 t 个输入算出第 t 步的隐藏状态 h<sub>t</sub>。句子长度为 n 时就要依次计算 n 次，一个句子内部无法并行。论文指出，这个限制在长序列上最为严重：句子一长，受内存限制，也很难把多个句子放进同一个批次。

还有第二个问题。第一个词和第 n 个词要相互影响，信号必须经过 n 步。论文第 4 节认为，网络中信号往返的路径越短，越容易学到远距离位置之间的关系（long-range dependency），并把这个路径长度作为比较标准之一。

<figure class="fig">
<svg viewBox="0 0 640 210" style="width:min(640px,100%)" role="img" aria-label="RNN 中 x₁ 的信息要依次经过四个循环连接才到达 h₅；自注意力中五个位置两两直接相连">
<g font-size="13" font-weight="600" fill="currentColor" text-anchor="middle"><text x="170" y="28">RNN</text><text x="490" y="28">自注意力</text></g>
<rect x="36" y="150" width="28" height="22" rx="3" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.6"/>
<path d="M50 150V112" stroke="currentColor" stroke-width="1.2" opacity="0.6"/><path d="M50 107L46 114H54Z" fill="currentColor" opacity="0.6"/>
<circle cx="50" cy="90" r="16" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="50" y="94" font-size="12" text-anchor="middle" fill="currentColor">h₁</text>
<text x="50" y="165" font-size="12" text-anchor="middle" fill="currentColor">x₁</text>
<path d="M66 90H88" stroke="var(--accent)" stroke-width="2"/><path d="M94 90L86 85.5V94.5Z" fill="var(--accent)"/>
<rect x="96" y="150" width="28" height="22" rx="3" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.6"/>
<path d="M110 150V112" stroke="currentColor" stroke-width="1.2" opacity="0.6"/><path d="M110 107L106 114H114Z" fill="currentColor" opacity="0.6"/>
<circle cx="110" cy="90" r="16" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="110" y="94" font-size="12" text-anchor="middle" fill="currentColor">h₂</text>
<text x="110" y="165" font-size="12" text-anchor="middle" fill="currentColor">x₂</text>
<path d="M126 90H148" stroke="var(--accent)" stroke-width="2"/><path d="M154 90L146 85.5V94.5Z" fill="var(--accent)"/>
<rect x="156" y="150" width="28" height="22" rx="3" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.6"/>
<path d="M170 150V112" stroke="currentColor" stroke-width="1.2" opacity="0.6"/><path d="M170 107L166 114H174Z" fill="currentColor" opacity="0.6"/>
<circle cx="170" cy="90" r="16" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="170" y="94" font-size="12" text-anchor="middle" fill="currentColor">h₃</text>
<text x="170" y="165" font-size="12" text-anchor="middle" fill="currentColor">x₃</text>
<path d="M186 90H208" stroke="var(--accent)" stroke-width="2"/><path d="M214 90L206 85.5V94.5Z" fill="var(--accent)"/>
<rect x="216" y="150" width="28" height="22" rx="3" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.6"/>
<path d="M230 150V112" stroke="currentColor" stroke-width="1.2" opacity="0.6"/><path d="M230 107L226 114H234Z" fill="currentColor" opacity="0.6"/>
<circle cx="230" cy="90" r="16" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="230" y="94" font-size="12" text-anchor="middle" fill="currentColor">h₄</text>
<text x="230" y="165" font-size="12" text-anchor="middle" fill="currentColor">x₄</text>
<path d="M246 90H268" stroke="var(--accent)" stroke-width="2"/><path d="M274 90L266 85.5V94.5Z" fill="var(--accent)"/>
<rect x="276" y="150" width="28" height="22" rx="3" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.6"/>
<path d="M290 150V112" stroke="currentColor" stroke-width="1.2" opacity="0.6"/><path d="M290 107L286 114H294Z" fill="currentColor" opacity="0.6"/>
<circle cx="290" cy="90" r="16" fill="none" stroke="currentColor" stroke-width="1.5"/>
<text x="290" y="94" font-size="12" text-anchor="middle" fill="currentColor">h₅</text>
<text x="290" y="165" font-size="12" text-anchor="middle" fill="currentColor">x₅</text>
<text x="170" y="62" font-size="12" text-anchor="middle" fill="var(--accent)">x₁ → h₅ : 4 步</text>
<path d="M370 134Q400 110 430 134" fill="none" stroke="currentColor" stroke-width="1" opacity="0.45"/>
<path d="M370 134Q430 86 490 134" fill="none" stroke="currentColor" stroke-width="1" opacity="0.45"/>
<path d="M370 134Q460 62 550 134" fill="none" stroke="currentColor" stroke-width="1" opacity="0.45"/>
<path d="M370 134Q490 38 610 134" fill="none" stroke="var(--accent)" stroke-width="2"/>
<path d="M430 134Q460 110 490 134" fill="none" stroke="currentColor" stroke-width="1" opacity="0.45"/>
<path d="M430 134Q490 86 550 134" fill="none" stroke="currentColor" stroke-width="1" opacity="0.45"/>
<path d="M430 134Q520 62 610 134" fill="none" stroke="currentColor" stroke-width="1" opacity="0.45"/>
<path d="M490 134Q520 110 550 134" fill="none" stroke="currentColor" stroke-width="1" opacity="0.45"/>
<path d="M490 134Q550 86 610 134" fill="none" stroke="currentColor" stroke-width="1" opacity="0.45"/>
<path d="M550 134Q580 110 610 134" fill="none" stroke="currentColor" stroke-width="1" opacity="0.45"/>
<circle cx="370" cy="150" r="16" fill="var(--bg, #fff)" stroke="currentColor" stroke-width="1.5"/>
<text x="370" y="154" font-size="12" text-anchor="middle" fill="currentColor">x₁</text>
<circle cx="430" cy="150" r="16" fill="var(--bg, #fff)" stroke="currentColor" stroke-width="1.5"/>
<text x="430" y="154" font-size="12" text-anchor="middle" fill="currentColor">x₂</text>
<circle cx="490" cy="150" r="16" fill="var(--bg, #fff)" stroke="currentColor" stroke-width="1.5"/>
<text x="490" y="154" font-size="12" text-anchor="middle" fill="currentColor">x₃</text>
<circle cx="550" cy="150" r="16" fill="var(--bg, #fff)" stroke="currentColor" stroke-width="1.5"/>
<text x="550" y="154" font-size="12" text-anchor="middle" fill="currentColor">x₄</text>
<circle cx="610" cy="150" r="16" fill="var(--bg, #fff)" stroke="currentColor" stroke-width="1.5"/>
<text x="610" y="154" font-size="12" text-anchor="middle" fill="currentColor">x₅</text>
<text x="490" y="62" font-size="12" text-anchor="middle" fill="var(--accent)">x₁ → x₅ : 1 步</text>
</svg>
<figcaption>左边是 RNN。x₁ 的信息要依次经过四个红色的循环连接才能到达 h₅，每一步都要等上一步结束才能开始。右边是自注意力。五个位置两两直接相连，x₁ 到 x₅ 也只有一步，十条连接同时计算。</figcaption>
</figure>

注意力本身早已存在。Bahdanau 等（2014）让 RNN 翻译模型的解码器以加权和的方式回看整个原句。但按论文的说法，除少数例外，注意力总是和 RNN 一起使用，逐步计算的限制仍然留在 RNN 那一侧。用卷积实现并行的 ConvS2S、ByteNet 也有，但连接两个远距离位置所需的运算次数随距离增长。这篇论文去掉了循环和卷积，只用注意力搭建编码器和解码器。标题指的就是这个选择。

## 注意力是加权平均

论文的定义很短。注意力函数接收一个 query 和一组 key-value 对，输出一个结果。输出是各 value 的加权和，每个 value 的权重由 query 与该 value 配对的 key 的匹配程度决定。

用查词典来想就容易了。普通词典在找到与查询词（query）完全相同的词条（key）时，返回那一个释义（value）。注意力则给每个词条打分，看它与查询词有多相似，再按分数把所有释义混合后返回。它按分数平滑地混合，所以整个过程可微，看哪里、看多少都可以通过训练学出来。

在自注意力中，Q、K、V 都来自同一处，即上一层的输出。同一个词向量分别乘以三个不同的可学习矩阵 W<sup>Q</sup>、W<sup>K</sup>、W<sup>V</sup>，得到三个向量。论文没有专门解释为什么分成三个角色。我的理解是：把 key 和 value 分开，可以分别学习"凭什么被找到"和"被找到后交出什么"；把 query 和 key 分开，词 A 关注 B 的程度就可以不同于 B 关注 A 的程度。如果同一个向量自己和自己做内积，这个分数永远是对称的。

### 用一个小例子算一遍

设有三个词，d<sub>k</sub> = 2。数字是为说明而编的。

| | key | value |
|---|---|---|
| 词 1 | (2, 0) | (1, 0) |
| 词 2 | (0, 2) | (0, 1) |
| 词 3 | (1, 1) | (0.5, 0.5) |

若某个词的 query 为 q = (2, 0)，输出分四步得到。

1. 内积分数 q·k：4、0、2
2. 除以 √d<sub>k</sub> = √2 ≈ 1.41：2.83、0、1.41
3. softmax：0.768、0.045、0.187（和为 1）
4. value 加权和：0.768·(1, 0) + 0.045·(0, 1) + 0.187·(0.5, 0.5) = (0.861, 0.139)

key 与 query 方向相同的词 1，其 value 占了输出的大部分。key 与 query 正交的词 2 几乎没有体现。对所有词的 query 一次性做这个计算，就是论文的式 (1)。

<math display="block"><mrow><mtext>Attention</mtext><mo>(</mo><mi>Q</mi><mo>,</mo><mi>K</mi><mo>,</mo><mi>V</mi><mo>)</mo><mo>=</mo><mtext>softmax</mtext><mrow><mo>(</mo><mfrac><mrow><mi>Q</mi><msup><mi>K</mi><mi>T</mi></msup></mrow><msqrt><msub><mi>d</mi><mi>k</mi></msub></msqrt></mfrac><mo>)</mo></mrow><mi>V</mi></mrow></math>

QK<sup>T</sup> 是 n×n 矩阵，第 (i, j) 格是第 i 个词的 query 与第 j 个词的 key 的内积。一次矩阵乘法就得到所有词对的分数，不必等前面词的结果。

## 为什么除以 √d<sub>k</sub>

不加缩放的点积注意力以前就有。论文加上的只是一个 1/√d<sub>k</sub>。依据在脚注 4。若 q 和 k 的各分量是均值 0、方差 1 的独立随机变量，那么 q·k = Σ q<sub>i</sub>k<sub>i</sub> 是 d<sub>k</sub> 项之和，均值 0，方差 d<sub>k</sub>。标准差 √d<sub>k</sub> 随维度增大，论文设定 d<sub>k</sub> = 64 时为 8。

分数的幅度一大，softmax 就会出问题。比较分数 (1, 0.5, −0.5) 和放大 8 倍的 (8, 4, −4)：

| 分数 | softmax 输出 p | p(1 − p) |
|---|---|---|
| (1, 0.5, −0.5) | (0.547, 0.331, 0.122) | (0.248, 0.222, 0.107) |
| (8, 4, −4) | (0.982, 0.018, 0.000) | (0.018, 0.018, 0.000) |

p(1 − p) 是 softmax 输出 p<sub>i</sub> 对自身分数 s<sub>i</sub> 的导数。分数拉开 8 倍后，权重集中到一格，这个梯度降到原来的十分之一以下，训练信号几乎传不回分数。论文的说法是 softmax 被推入"梯度极小的区域"。除以 √d<sub>k</sub> 后，分数的标准差无论维度多大都回到 1 左右。

论文给出的实验依据是另一项研究 [3] 的结果。d<sub>k</sub> 小时，加性注意力（用只有一个隐藏层的前馈网络打分）与点积注意力表现相近；d<sub>k</sub> 大时，不加缩放的点积注意力更差。论文写的是"怀疑（suspect）"原因在于上述方差增大，这是假设，并未证明。选点积而不选加性注意力，是因为速度和内存：理论计算量相近，但点积可以用高度优化的矩阵乘法代码运行。

## 为什么要多个头

注意力的输出是加权平均，多个位置的信息会被糅进一个向量。论文第 2 节称之为有效分辨率（effective resolution）下降，并把多头注意力作为对策。按 3.2.2 节的说法，只有一个头时，平均会妨碍模型同时关注"不同位置的不同表示子空间"。比如一个词既要看语法上与它配对的词，又要看紧邻的词，单个头里这两处的 value 会混进同一个平均。有多个头时，每个头在自己的投影空间里各自决定看哪里，结果拼接后再由 W<sup>O</sup> 混合。

<math display="block"><mrow><mtext>MultiHead</mtext><mo>(</mo><mi>Q</mi><mo>,</mo><mi>K</mi><mo>,</mo><mi>V</mi><mo>)</mo><mo>=</mo><mtext>Concat</mtext><mo>(</mo><msub><mtext>head</mtext><mn>1</mn></msub><mo>,</mo><mo>…</mo><mo>,</mo><msub><mtext>head</mtext><mi>h</mi></msub><mo>)</mo><msup><mi>W</mi><mi>O</mi></msup><mo>,</mo><mspace width="1em"/><msub><mtext>head</mtext><mi>i</mi></msub><mo>=</mo><mtext>Attention</mtext><mo>(</mo><mi>Q</mi><msubsup><mi>W</mi><mi>i</mi><mi>Q</mi></msubsup><mo>,</mo><mi>K</mi><msubsup><mi>W</mi><mi>i</mi><mi>K</mi></msubsup><mo>,</mo><mi>V</mi><msubsup><mi>W</mi><mi>i</mi><mi>V</mi></msubsup><mo>)</mo></mrow></math>

基础模型 d<sub>model</sub> = 512、h = 8，每个头 d<sub>k</sub> = d<sub>v</sub> = 512/8 = 64。每个头的维度按比例缩小，所以总计算量与一个 512 维的单头相近，相当于把同样的计算分成八路来用。

Table 3 (A) 在计算量固定的条件下只改变头数，基于英→德开发集（newstest2013）。

| h | d<sub>k</sub> = d<sub>v</sub> | BLEU (dev) | PPL (dev) |
|---|---|---|---|
| 1 | 512 | 24.9 | 5.29 |
| 4 | 128 | 25.5 | 5.00 |
| 8 | 64 | 25.8 | 4.92 |
| 16 | 32 | 25.8 | 4.91 |
| 32 | 16 | 25.4 | 5.01 |

单头比最佳设置低 0.9 BLEU。头数增加到 32 又会下降，看起来是每个头的维度缩到 16 的影响。同表 (B) 中其他条件保持基础模型不变、只把 d<sub>k</sub> 减到 16、32，BLEU 降到 25.1、25.4。论文据此认为，判断 query 和 key 是否匹配并不容易，比点积更精细的兼容性函数也许会有帮助。

## 顺序要另外加进去

仅靠自注意力看不出词序。把输入词的顺序打乱，QK<sup>T</sup> 的行和列以同样方式重排，输出也只是按同样顺序换了位置，每个词得到的值不变。"dog bites man" 和 "man bites dog" 作为一袋词就完全相同了。论文写道，模型里既没有循环也没有卷积，必须直接注入位置信息，于是在输入嵌入上加一个随位置变化的向量（positional encoding）。两者维度都是 d<sub>model</sub>，所以可以相加。

<math display="block"><mrow><mi>P</mi><msub><mi>E</mi><mrow><mo>(</mo><mi>p</mi><mi>o</mi><mi>s</mi><mo>,</mo><mn>2</mn><mi>i</mi><mo>)</mo></mrow></msub><mo>=</mo><mi>sin</mi><mo>(</mo><mi>p</mi><mi>o</mi><mi>s</mi><mo>/</mo><msup><mn>10000</mn><mrow><mn>2</mn><mi>i</mi><mo>/</mo><msub><mi>d</mi><mtext>model</mtext></msub></mrow></msup><mo>)</mo><mo>,</mo><mspace width="1em"/><mi>P</mi><msub><mi>E</mi><mrow><mo>(</mo><mi>p</mi><mi>o</mi><mi>s</mi><mo>,</mo><mn>2</mn><mi>i</mi><mo>+</mo><mn>1</mn><mo>)</mo></mrow></msub><mo>=</mo><mi>cos</mi><mo>(</mo><mi>p</mi><mi>o</mi><mi>s</mi><mo>/</mo><msup><mn>10000</mn><mrow><mn>2</mn><mi>i</mi><mo>/</mo><msub><mi>d</mi><mtext>model</mtext></msub></mrow></msup><mo>)</mo></mrow></math>

pos 是位置，i 是维度序号。每对维度是一条频率不同的正弦波，波长从 2π 到 10000·2π 呈等比数列。前面的维度每移动一个位置就变化很大，后面的维度要跨过几千个位置才慢慢变化。把秒针、分针、时针一起读就能确定时刻，同样，把多个周期一起看就能确定位置。

论文选这个函数是为了相对位置。对任意固定偏移 k，PE<sub>pos+k</sub> 都可以写成 PE<sub>pos</sub> 的线性函数。只看频率为 ω 的一对 sin、cos，由三角函数和角公式直接可得：

- sin(ω(pos + k)) = cos(ωk)·sin(ω·pos) + sin(ωk)·cos(ω·pos)
- cos(ω(pos + k)) = −sin(ωk)·sin(ω·pos) + cos(ωk)·cos(ω·pos)

系数只取决于 k，与 pos 无关。移动 k 个位置，就是对每对维度乘上一个 2×2 旋转矩阵。论文假设，这个性质能让模型轻松学会按相对位置（"隔了几个词"）去关注。

换成可学习的位置嵌入（Table 3 (E)）得到 BLEU 25.7，与基础模型的 25.8 几乎相同。仍然选正弦波，理由是它也许能外推到比训练时更长的句子。论文里没有检验这种外推的结果。

## 一层里的其余部分

注意力在位置之间混合信息，每层附带的前馈网络（FFN）则对每个位置单独、相同地作用。FFN(x) = max(0, xW<sub>1</sub> + b<sub>1</sub>)W<sub>2</sub> + b<sub>2</sub>，输入输出 512 维，中间 2048 维。同一层的所有位置共享权重，不同层的权重不同。论文指出，也可以把它看作两个卷积核大小为 1 的卷积。

每个子层外面套一个残差连接，再接 layer normalization，输出为 LayerNorm(x + Sublayer(x))。残差连接是把输入和输出相加，维度必须一致，所以所有子层和嵌入层的输出都定为 d<sub>model</sub> = 512。输入、输出嵌入与 softmax 前的线性变换共用同一个权重矩阵，嵌入层中再把这些权重乘以 √d<sub>model</sub>。

编码器和解码器各堆叠 6 层。多头注意力用在三处。

| 位置 | Q 来源 | K、V 来源 | 作用 |
|---|---|---|---|
| 编码器自注意力 | 编码器上一层 | 编码器上一层 | 原句的词彼此相看 |
| 解码器自注意力（掩码） | 解码器上一层 | 解码器上一层 | 译文中每个位置只看到自己为止 |
| 编码器-解码器注意力 | 解码器上一层 | 编码器输出 | 正在翻译的位置查看整个原句 |

解码器以已生成的词元为输入，一次生成下一个词元（auto-regressive）。训练时整句参考译文一次性输入，所以第 i 个位置不能提前看到 i 之后的答案。于是在进入 softmax 前，把分数矩阵中不允许的格子改为 −∞。因为 e<sup>−∞</sup> = 0，这些格子的权重恰好为 0。再配合把输出嵌入右移一位，第 i 个位置的预测只依赖 i 之前位置的已知输出。

<figure class="fig">
<svg viewBox="0 0 330 270" style="width:min(330px,100%)" role="img" aria-label="5×5 分数矩阵。对角线及其下方的格子被填充，对角线上方的格子写着 −∞">
<text x="200" y="26" font-size="12" text-anchor="middle" fill="currentColor">key 位置 j</text>
<text x="48" y="150" font-size="12" text-anchor="middle" fill="currentColor" transform="rotate(-90 48 150)">query 位置 i</text>
<text x="128" y="52" font-size="12" text-anchor="middle" fill="currentColor">1</text>
<text x="100" y="83" font-size="12" text-anchor="end" fill="currentColor">1</text>
<text x="164" y="52" font-size="12" text-anchor="middle" fill="currentColor">2</text>
<text x="100" y="119" font-size="12" text-anchor="end" fill="currentColor">2</text>
<text x="200" y="52" font-size="12" text-anchor="middle" fill="currentColor">3</text>
<text x="100" y="155" font-size="12" text-anchor="end" fill="currentColor">3</text>
<text x="236" y="52" font-size="12" text-anchor="middle" fill="currentColor">4</text>
<text x="100" y="191" font-size="12" text-anchor="end" fill="currentColor">4</text>
<text x="272" y="52" font-size="12" text-anchor="middle" fill="currentColor">5</text>
<text x="100" y="227" font-size="12" text-anchor="end" fill="currentColor">5</text>
<rect x="110" y="60" width="36" height="36" fill="var(--accent)" opacity="0.22"/>
<text x="164" y="82" font-size="11" text-anchor="middle" fill="currentColor" opacity="0.6">−∞</text>
<text x="200" y="82" font-size="11" text-anchor="middle" fill="currentColor" opacity="0.6">−∞</text>
<text x="236" y="82" font-size="11" text-anchor="middle" fill="currentColor" opacity="0.6">−∞</text>
<text x="272" y="82" font-size="11" text-anchor="middle" fill="currentColor" opacity="0.6">−∞</text>
<rect x="110" y="96" width="36" height="36" fill="var(--accent)" opacity="0.22"/>
<rect x="146" y="96" width="36" height="36" fill="var(--accent)" opacity="0.22"/>
<text x="200" y="118" font-size="11" text-anchor="middle" fill="currentColor" opacity="0.6">−∞</text>
<text x="236" y="118" font-size="11" text-anchor="middle" fill="currentColor" opacity="0.6">−∞</text>
<text x="272" y="118" font-size="11" text-anchor="middle" fill="currentColor" opacity="0.6">−∞</text>
<rect x="110" y="132" width="36" height="36" fill="var(--accent)" opacity="0.22"/>
<rect x="146" y="132" width="36" height="36" fill="var(--accent)" opacity="0.22"/>
<rect x="182" y="132" width="36" height="36" fill="var(--accent)" opacity="0.22"/>
<text x="236" y="154" font-size="11" text-anchor="middle" fill="currentColor" opacity="0.6">−∞</text>
<text x="272" y="154" font-size="11" text-anchor="middle" fill="currentColor" opacity="0.6">−∞</text>
<rect x="110" y="168" width="36" height="36" fill="var(--accent)" opacity="0.22"/>
<rect x="146" y="168" width="36" height="36" fill="var(--accent)" opacity="0.22"/>
<rect x="182" y="168" width="36" height="36" fill="var(--accent)" opacity="0.22"/>
<rect x="218" y="168" width="36" height="36" fill="var(--accent)" opacity="0.22"/>
<text x="272" y="190" font-size="11" text-anchor="middle" fill="currentColor" opacity="0.6">−∞</text>
<rect x="110" y="204" width="36" height="36" fill="var(--accent)" opacity="0.22"/>
<rect x="146" y="204" width="36" height="36" fill="var(--accent)" opacity="0.22"/>
<rect x="182" y="204" width="36" height="36" fill="var(--accent)" opacity="0.22"/>
<rect x="218" y="204" width="36" height="36" fill="var(--accent)" opacity="0.22"/>
<rect x="254" y="204" width="36" height="36" fill="var(--accent)" opacity="0.22"/>
<path d="M110 60h180v180h-180ZM146 60v180M110 96h180M182 60v180M110 132h180M218 60v180M110 168h180M254 60v180M110 204h180" fill="none" stroke="currentColor" stroke-width="1" opacity="0.5"/>
</svg>
<figcaption>解码器自注意力的分数矩阵 QK<sup>T</sup>/√d<sub>k</sub>。行是 query 位置，列是 key 位置。只有着色的格子在 softmax 中获得权重，对角线上方的格子改为 −∞，权重为 0。整个矩阵一次算完，每一行却只看到自己的位置为止。</figcaption>
</figure>

## 用同一把尺子量三种层

论文第 4 节从三个标准比较自注意力、循环层和卷积层：每层的计算量，最少顺序运算次数（能并行到什么程度），以及前面说的最远两个位置之间的路径长度。n 为序列长度，d 为表示维度，k 为卷积核大小，r 为受限自注意力的邻域大小。

| 层类型 | 每层计算量 | 顺序运算 | 最大路径长度 |
|---|---|---|---|
| 自注意力 | O(n²·d) | O(1) | O(1) |
| 循环层 | O(n·d²) | O(n) | O(n) |
| 卷积层 | O(k·n·d²) | O(1) | O(log<sub>k</sub> n) |
| 自注意力（限制在 r 内） | O(r·n·d) | O(1) | O(n/r) |

计算量可以直接数出来。自注意力对 n×n 个位置对各做一次 d 维内积；RNN 在 n 步中每步做一次 d×d 矩阵与 d 维向量的乘法。两者之比为 n/d，所以序列长度 n 小于维度 d 时自注意力更便宜。论文指出，切成 word-piece 或 byte-pair 的翻译句子大多属于这种情况。基础模型 d = 512。

输入远长于 d 时，大小关系就反过来了。论文提出让每个位置只看周围 r 个位置，计算量降到 r·n·d，但路径长度增加到 n/r。这篇论文没有做实验，留作今后的工作。

卷积的顺序运算是 O(1)，可以并行，但卷积核宽度 k 小于 n 时，一层连不起所有位置对。要连起来，连续卷积核需要 O(n/k) 层，空洞卷积需要 O(log<sub>k</sub> n) 层。把表中三个标准放在一起看，顺序运算和路径长度都是 O(1) 的只有自注意力。

## 训练成本与结果

训练数据是 WMT 2014 英-德约 450 万句对（byte-pair 词表约 37,000）和英-法 3,600 万句（word-piece 词表 32,000）。全部在一台装有 8 块 P100 GPU 的机器上训练。

| 模型 | 参数 | 每步时间 | 步数 | 训练时间 |
|---|---|---|---|---|
| base（N = 6，d<sub>model</sub> = 512，h = 8） | 6,500 万 | 0.4 s | 100,000 | 12 小时 |
| big（N = 6，d<sub>model</sub> = 1024，d<sub>ff</sub> = 4096，h = 16） | 2.13 亿 | 1.0 s | 300,000 | 3.5 天 |

下面从 newstest2014 的结果（Table 2）中选了几行。训练 FLOPs 按训练时间 × GPU 数 × 单块 GPU 的持续单精度性能（P100 取 9.5 TFLOPS）估算。

| 模型 | 英→德 BLEU | 英→法 BLEU | 英→德训练 FLOPs |
|---|---|---|---|
| GNMT + RL | 24.6 | 39.92 | 2.3 × 10¹⁹ |
| ConvS2S | 25.16 | 40.46 | 9.6 × 10¹⁸ |
| MoE | 26.03 | 40.56 | 2.0 × 10¹⁹ |
| GNMT + RL 集成 | 26.30 | 41.16 | 1.8 × 10²⁰ |
| ConvS2S 集成 | 26.36 | 41.29 | 7.7 × 10¹⁹ |
| Transformer (base) | 27.3 | 38.1 | 3.3 × 10¹⁸ |
| Transformer (big) | 28.4 | 41.0 | 2.3 × 10¹⁹ |

英→德上，训练 12 小时的 base 模型超过了此前包括集成在内的所有模型，训练 FLOPs 约为 ConvS2S 单模型的三分之一。big 模型达到 28.4，比此前最好成绩高出 2.0 BLEU 以上。英→法上，big 模型的 41.0 是单模型中的最好成绩，训练成本不到此前最佳模型的四分之一，但仍低于 GNMT + RL（41.16）和 ConvS2S（41.29）两个集成模型。

正则化对结果影响很大。每个子层输出加 0.1 的 dropout，目标分布加 0.1 的 label smoothing。Table 3 (D) 中去掉 dropout，开发集 BLEU 从 25.8 降到 24.6。论文指出，label smoothing 让模型不那么确定，perplexity 变差，但 BLEU 提高。

## 论文留下的课题

论文自己列出了几项局限。

- **长输入。** 由于 n² 计算量，非常长的输入需要受限注意力；结论把面向图像、音频、视频等大规模输入输出的局部注意力列为下一步工作。
- **平均带来的分辨率损失。** 多头只能减轻这种损失。
- **兼容性函数。** 根据 Table 3 (B)，比点积更精细的函数可能更好。
- **生成仍是逐步的。** 训练时有完整参考句，所有位置一次算完。真正生成译文时，解码器仍然一次走一个词元（束宽 4，最大长度为输入长度 + 50）。结论把让生成不那么依赖顺序列为下一步目标之一。
- **外推。** 正弦位置编码能用于更长句子的期望，仍停留在假设。

## 自我检查

几个容易混淆的问题。先想好答案再展开。

<details>
<summary>1. 自注意力层的计算量总是比循环层少吗？</summary>
<p>不是。每层计算量自注意力为 n²·d，RNN 为 n·d²，只有 n &lt; d 时自注意力才更便宜。自注意力总是占优的是顺序运算次数和路径长度。即使计算量相同，也不需要排队等待，GPU 可以一次全算。</p>
</details>

<details>
<summary>2. 除以 d<sub>k</sub> 而不是 √d<sub>k</sub>，不是更保险吗？</summary>
<p>在脚注 4 的假设下，内积的标准差是 √d<sub>k</sub>。除以 d<sub>k</sub> 会把标准差缩到 1/√d<sub>k</sub>，在论文设定下是 1/8，分数挤在 0 附近。softmax 于是给出几乎均匀的权重，接近所有 value 的简单平均，选择看哪里的能力变弱。√d<sub>k</sub> 是让分数幅度保持在 1 左右的值。论文没有做除以 d<sub>k</sub> 的实验，这是由方差计算推出的结论。</p>
</details>

<details>
<summary>3. 用 8 个头，注意力计算量就变成 8 倍吗？</summary>
<p>不会。每个头投影到 d<sub>model</sub>/h = 64 维再计算，总计算量与一个 512 维的单头相近。Table 3 (A) 正是在计算量固定的条件下只改头数的比较。</p>
</details>

<details>
<summary>4. 去掉位置编码，模型会怎样？</summary>
<p>自注意力和 FFN 对每个位置都做相同的运算，打乱输入顺序，输出也只是换了位置。模型只知道每个词和哪些词在一起，不知道它在哪里，"dog bites man" 和 "man bites dog" 就无从区分。</p>
</details>

<details>
<summary>5. Transformer 生成译文时也是并行一次完成的吗？</summary>
<p>只有训练时是。给定参考译文，再由掩码遮住后面的位置，所有位置的预测一次算完。实际翻译时没有参考答案，解码器以已生成的词元为输入，一次生成下一个。论文结论也把让生成不那么依赖顺序列为今后的目标。</p>
</details>

<details>
<summary>6. 解码器自注意力去掉掩码来训练会怎样？</summary>
<p>第 i 个位置能看到 i 之后的参考词元，模型学到的就是从旁边格子抄答案，而不是预测下一个词。训练损失会降低，但实际翻译时那个答案并不存在，学到的东西用不上。掩码的作用是让训练时可用的信息与生成时一致。</p>
</details>

## 参考

- A. Vaswani, N. Shazeer, N. Parmar, J. Uszkoreit, L. Jones, A. N. Gomez, Ł. Kaiser, I. Polosukhin, "Attention Is All You Need," *NIPS* 2017, arXiv:1706.03762。本文数字以 NIPS 会议版为准。arXiv 上后来的版本有些结果写法不同，与其他文章对比时请确认版本。
- D. Bahdanau, K. Cho, Y. Bengio, "Neural Machine Translation by Jointly Learning to Align and Translate," arXiv:1409.0473, 2014。（论文参考文献 [2]）
- D. Britz, A. Goldie, M.-T. Luong, Q. V. Le, "Massive Exploration of Neural Machine Translation Architectures," arXiv:1703.03906, 2017。（参考文献 [3]，√d<sub>k</sub> 缩放所引用的实验）
- 训练与评估代码：[tensorflow/tensor2tensor](https://github.com/tensorflow/tensor2tensor)
