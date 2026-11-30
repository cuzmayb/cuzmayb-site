---
title: Attention Is All You Need, reading why recurrence could go through the equations
date: 2026-11-30
view: Personal study
keyword: AI
summary: How attention removed the RNN's need to compute one step after another, and which problem each piece (Q, K, V, the √dₖ scale, multiple heads, positional encoding) is there to prevent, followed through the paper's own equations and numbers.
tags: [Transformer, Attention, Paper]
---

I reread the Transformer paper that Vaswani and seven co-authors presented at NIPS 2017. The body is under ten pages and has only a handful of equations. Each equation, though, targets one specific problem in the models that came before, so following what was added and why explains the whole architecture. Every number and quotation here comes from that paper (the NIPS proceedings version). Where I add an interpretation the paper does not make, I say so.

## Starting point: an RNN has to wait for the previous step

In 2017 the standard translation model was an RNN (LSTM, GRU) encoder-decoder. An RNN builds the hidden state h<sub>t</sub> at step t from h<sub>t−1</sub> and the t-th input. A sentence of length n takes n computations in a row, and nothing inside one sentence can run in parallel. The paper notes that this hurts most on long sequences, where memory limits also make it hard to batch many sentences together.

There is a second problem. For the first word and the n-th word to influence each other, the signal has to pass through n steps. Section 4 of the paper argues that the shorter the paths signals travel through the network, the easier it is to learn long-range dependencies, and uses this path length as one of its yardsticks.

<figure class="fig">
<svg viewBox="0 0 640 210" style="width:min(640px,100%)" role="img" aria-label="In the RNN, information from x₁ passes through four recurrent links in turn to reach h₅; in self-attention all five positions connect to each other directly">
<g font-size="13" font-weight="600" fill="currentColor" text-anchor="middle"><text x="170" y="28">RNN</text><text x="490" y="28">Self-attention</text></g>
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
<text x="170" y="62" font-size="12" text-anchor="middle" fill="var(--accent)">x₁ → h₅ : 4 steps</text>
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
<text x="490" y="62" font-size="12" text-anchor="middle" fill="var(--accent)">x₁ → x₅ : 1 step</text>
</svg>
<figcaption>Left, an RNN. Information from x₁ reaches h₅ only after passing through the four red recurrent links in turn, and each step starts only when the previous one ends. Right, self-attention. All five positions connect to each other directly, so x₁ to x₅ is one step, and all ten links are computed at once.</figcaption>
</figure>

Attention itself already existed. Bahdanau et al. (2014) let the decoder of an RNN translator look back over the whole source sentence as a weighted sum. According to the paper, though, attention was used together with a recurrent network in all but a few cases, and the sequential constraint stayed with the RNN. Convolutional models such as ConvS2S and ByteNet did run in parallel, but the number of operations needed to relate two distant positions grew with their distance. This paper removed both recurrence and convolution and built the encoder and decoder from attention alone. That choice is what the title refers to.

## Attention is a weighted average

The paper's definition is short. An attention function takes a query and a set of key-value pairs and returns one output. The output is a weighted sum of the values, and each value's weight comes from how well the query matches the key paired with that value.

A dictionary lookup makes this easy to picture. An ordinary dictionary returns the one meaning (value) whose headword (key) exactly matches the word you look up (query). Attention scores how similar the query is to every headword and returns all the meanings mixed in proportion to those scores. Because it blends instead of picking one entry, the whole operation is differentiable, and where to look, and how much, can be learned.

In self-attention, Q, K and V all come from the same place, the output of the previous layer. The same word vector is multiplied by three different learned matrices W<sup>Q</sup>, W<sup>K</sup>, W<sup>V</sup>. The paper does not explain why there are three roles. My reading: splitting key from value lets the model learn "what I am found by" separately from "what I hand over once found". Splitting query from key lets the amount word A attends to B differ from the amount B attends to A. If one vector were dotted with itself in both roles, that score would always be symmetric.

### A small worked example

Take three words and d<sub>k</sub> = 2. The numbers are made up for illustration.

| | key | value |
|---|---|---|
| Word 1 | (2, 0) | (1, 0) |
| Word 2 | (0, 2) | (0, 1) |
| Word 3 | (1, 1) | (0.5, 0.5) |

For a query q = (2, 0), the output comes out in four steps.

1. Dot-product scores q·k: 4, 0, 2
2. Divide by √d<sub>k</sub> = √2 ≈ 1.41: 2.83, 0, 1.41
3. softmax: 0.768, 0.045, 0.187 (sums to 1)
4. Weighted sum of values: 0.768·(1, 0) + 0.045·(0, 1) + 0.187·(0.5, 0.5) = (0.861, 0.139)

Word 1, whose key points the same way as the query, supplies most of the output. Word 2, whose key is orthogonal to the query, barely contributes. Doing this for every word's query at once gives the paper's Equation (1).

<math display="block"><mrow><mtext>Attention</mtext><mo>(</mo><mi>Q</mi><mo>,</mo><mi>K</mi><mo>,</mo><mi>V</mi><mo>)</mo><mo>=</mo><mtext>softmax</mtext><mrow><mo>(</mo><mfrac><mrow><mi>Q</mi><msup><mi>K</mi><mi>T</mi></msup></mrow><msqrt><msub><mi>d</mi><mi>k</mi></msub></msqrt></mfrac><mo>)</mo></mrow><mi>V</mi></mrow></math>

QK<sup>T</sup> is an n×n matrix whose (i, j) entry is the dot product of word i's query with word j's key. One matrix multiplication produces the scores for every pair of words. Nothing waits on the result for an earlier word.

## Why divide by √d<sub>k</sub>

Dot-product attention without scaling existed before. What the paper adds is the single factor 1/√d<sub>k</sub>. The reasoning is in footnote 4. If the components of q and k are independent random variables with mean 0 and variance 1, then q·k = Σ q<sub>i</sub>k<sub>i</sub> is a sum of d<sub>k</sub> terms, with mean 0 and variance d<sub>k</sub>. The standard deviation √d<sub>k</sub> grows with the dimension; with the paper's d<sub>k</sub> = 64 it is 8.

Wide scores cause trouble in the softmax. Compare the scores (1, 0.5, −0.5) with the same scores times 8, (8, 4, −4).

| Scores | softmax output p | p(1 − p) |
|---|---|---|
| (1, 0.5, −0.5) | (0.547, 0.331, 0.122) | (0.248, 0.222, 0.107) |
| (8, 4, −4) | (0.982, 0.018, 0.000) | (0.018, 0.018, 0.000) |

p(1 − p) is the derivative of a softmax output p<sub>i</sub> with respect to its own score s<sub>i</sub>. When the scores spread out eightfold, the weight piles onto one entry and this gradient drops below a tenth of its earlier size. Very little training signal makes it back to the scores. The paper describes this as pushing the softmax "into regions where it has extremely small gradients". Dividing by √d<sub>k</sub> brings the scores' standard deviation back to about 1 regardless of dimension.

The experimental evidence the paper cites is another study [3]. For small d<sub>k</sub>, additive attention (scoring with a feed-forward network with one hidden layer) and dot-product attention performed similarly, but for large d<sub>k</sub> unscaled dot-product attention did worse. The paper says it "suspects" the variance growth above is the cause. The paper does not prove it. Dot-product was chosen over additive attention for speed and memory: the theoretical cost is similar, but dot-product attention runs on highly optimized matrix multiplication code.

## Why several heads

Attention output is a weighted average, so information from several positions gets blended into one vector. Section 2 of the paper calls this reduced effective resolution and offers multi-head attention as the counter. In the words of Section 3.2.2, with a single head, averaging inhibits attending to "different representation subspaces at different positions". Suppose a word needs to look at both its grammatical partner and its immediate neighbour: with one head, the two positions' values get mixed into one average. With several heads, each head picks its own places to look in its own projected space, and the results are concatenated and mixed again by W<sup>O</sup>.

<math display="block"><mrow><mtext>MultiHead</mtext><mo>(</mo><mi>Q</mi><mo>,</mo><mi>K</mi><mo>,</mo><mi>V</mi><mo>)</mo><mo>=</mo><mtext>Concat</mtext><mo>(</mo><msub><mtext>head</mtext><mn>1</mn></msub><mo>,</mo><mo>…</mo><mo>,</mo><msub><mtext>head</mtext><mi>h</mi></msub><mo>)</mo><msup><mi>W</mi><mi>O</mi></msup><mo>,</mo><mspace width="1em"/><msub><mtext>head</mtext><mi>i</mi></msub><mo>=</mo><mtext>Attention</mtext><mo>(</mo><mi>Q</mi><msubsup><mi>W</mi><mi>i</mi><mi>Q</mi></msubsup><mo>,</mo><mi>K</mi><msubsup><mi>W</mi><mi>i</mi><mi>K</mi></msubsup><mo>,</mo><mi>V</mi><msubsup><mi>W</mi><mi>i</mi><mi>V</mi></msubsup><mo>)</mo></mrow></math>

The base model has d<sub>model</sub> = 512 and h = 8, so each head uses d<sub>k</sub> = d<sub>v</sub> = 512/8 = 64. Because each head's dimension shrinks by the same factor, the total cost is similar to one head with the full 512 dimensions. The same amount of computation is split eight ways.

Table 3 (A) varies only the number of heads while holding computation fixed, on the English-to-German development set (newstest2013).

| h | d<sub>k</sub> = d<sub>v</sub> | BLEU (dev) | PPL (dev) |
|---|---|---|---|
| 1 | 512 | 24.9 | 5.29 |
| 4 | 128 | 25.5 | 5.00 |
| 8 | 64 | 25.8 | 4.92 |
| 16 | 32 | 25.8 | 4.91 |
| 32 | 16 | 25.4 | 5.01 |

A single head is 0.9 BLEU below the best setting. Going up to 32 heads drops again, which looks like the effect of shrinking each head to 16 dimensions. In row (B) of the same table, keeping everything else at the base model and cutting only d<sub>k</sub> to 16 or 32 lowers BLEU to 25.1 and 25.4. The paper reads this as a sign that judging whether a query and key match is not easy, and that a more sophisticated compatibility function than the dot product might help.

## Order has to be put in separately

Self-attention on its own cannot see word order. Permute the input words and the rows and columns of QK<sup>T</sup> permute the same way; the outputs move to new places in the same order, but each word receives the same values. "dog bites man" and "man bites dog" become the same bag of words. The paper notes that with no recurrence and no convolution, position information must be injected, and adds a different vector for each position (positional encoding) to the input embeddings. Both have dimension d<sub>model</sub>, so they can be summed.

<math display="block"><mrow><mi>P</mi><msub><mi>E</mi><mrow><mo>(</mo><mi>p</mi><mi>o</mi><mi>s</mi><mo>,</mo><mn>2</mn><mi>i</mi><mo>)</mo></mrow></msub><mo>=</mo><mi>sin</mi><mo>(</mo><mi>p</mi><mi>o</mi><mi>s</mi><mo>/</mo><msup><mn>10000</mn><mrow><mn>2</mn><mi>i</mi><mo>/</mo><msub><mi>d</mi><mtext>model</mtext></msub></mrow></msup><mo>)</mo><mo>,</mo><mspace width="1em"/><mi>P</mi><msub><mi>E</mi><mrow><mo>(</mo><mi>p</mi><mi>o</mi><mi>s</mi><mo>,</mo><mn>2</mn><mi>i</mi><mo>+</mo><mn>1</mn><mo>)</mo></mrow></msub><mo>=</mo><mi>cos</mi><mo>(</mo><mi>p</mi><mi>o</mi><mi>s</mi><mo>/</mo><msup><mn>10000</mn><mrow><mn>2</mn><mi>i</mi><mo>/</mo><msub><mi>d</mi><mtext>model</mtext></msub></mrow></msup><mo>)</mo></mrow></math>

pos is the position and i the dimension index. Each pair of dimensions is a sinusoid of a different frequency, with wavelengths forming a geometric progression from 2π to 10000·2π. The early dimensions change a lot from one position to the next; the late ones drift slowly over thousands of positions. Reading the second, minute and hour hands together fixes the time of day, and reading many periods together fixes the position in the same way.

The paper chose this function for relative position. For any fixed offset k, PE<sub>pos+k</sub> can be written as a linear function of PE<sub>pos</sub>. Looking at one sin, cos pair with frequency ω, this follows directly from the angle-addition formulas.

- sin(ω(pos + k)) = cos(ωk)·sin(ω·pos) + sin(ωk)·cos(ω·pos)
- cos(ω(pos + k)) = −sin(ωk)·sin(ω·pos) + cos(ωk)·cos(ω·pos)

The coefficients depend only on k, not on pos. Shifting by k positions amounts to multiplying each dimension pair by one 2×2 rotation matrix. The paper hypothesized that this would make it easy for the model to learn to attend by relative position, "k words away".

Swapping in learned positional embeddings (Table 3 (E)) gave BLEU 25.7, nearly the same as the base model's 25.8. The sinusoids were kept because they may let the model extrapolate to sequences longer than any seen in training. The paper reports no test of that extrapolation.

## The rest of a layer

Attention mixes information across positions; the feed-forward network (FFN) in each layer is applied to each position separately and identically. FFN(x) = max(0, xW<sub>1</sub> + b<sub>1</sub>)W<sub>2</sub> + b<sub>2</sub>, with 512 dimensions in and out and 2048 in between. All positions in a layer share the weights; different layers have different weights. The paper notes this can also be seen as two convolutions with kernel size 1.

Each sub-layer is wrapped in a residual connection followed by layer normalization, so its output is LayerNorm(x + Sublayer(x)). A residual connection adds input to output, so the dimensions must match; that is why every sub-layer and the embedding layers output d<sub>model</sub> = 512. The input and output embeddings and the linear transformation before the softmax share one weight matrix, and in the embedding layers those weights are multiplied by √d<sub>model</sub>.

The encoder and decoder each stack six of these layers. Multi-head attention appears in three places.

| Where | Q from | K, V from | What it does |
|---|---|---|---|
| Encoder self-attention | Previous encoder layer | Previous encoder layer | Source words look at each other |
| Decoder self-attention (masked) | Previous decoder layer | Previous decoder layer | Each target position looks only up to itself |
| Encoder-decoder attention | Previous decoder layer | Encoder output | The position being translated looks over the whole source |

The decoder takes the tokens it has produced so far as input and generates the next one, one at a time (auto-regressive). In training the whole reference translation goes in at once, so position i must not see the reference tokens after i. Before the softmax, the disallowed entries of the score matrix are set to −∞. Since e<sup>−∞</sup> = 0, those entries get exactly zero weight. Together with shifting the output embeddings by one position, this makes the prediction at position i depend only on the known outputs at positions before i.

<figure class="fig">
<svg viewBox="0 0 330 270" style="width:min(330px,100%)" role="img" aria-label="A 5×5 score matrix. The diagonal and the cells below it are filled; the cells above the diagonal read −∞">
<text x="200" y="26" font-size="12" text-anchor="middle" fill="currentColor">key position j</text>
<text x="48" y="150" font-size="12" text-anchor="middle" fill="currentColor" transform="rotate(-90 48 150)">query position i</text>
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
<figcaption>The score matrix QK<sup>T</sup>/√d<sub>k</sub> of decoder self-attention. Rows are query positions, columns key positions. Only the shaded cells receive weight in the softmax; the cells above the diagonal are set to −∞ and get zero weight. The whole matrix is computed at once, yet each row sees only up to its own position.</figcaption>
</figure>

## Measuring three kinds of layer with one yardstick

Section 4 compares self-attention, recurrent and convolutional layers on three criteria: the computation per layer, the minimum number of sequential operations (how much can run in parallel), and the path length between the two most distant positions discussed above. n is the sequence length, d the representation dimension, k the convolution kernel size, and r the neighbourhood size of restricted self-attention.

| Layer type | Complexity per layer | Sequential operations | Maximum path length |
|---|---|---|---|
| Self-attention | O(n²·d) | O(1) | O(1) |
| Recurrent | O(n·d²) | O(n) | O(n) |
| Convolutional | O(k·n·d²) | O(1) | O(log<sub>k</sub> n) |
| Self-attention (restricted to r) | O(r·n·d) | O(1) | O(n/r) |

The complexities can be counted directly. Self-attention does a d-dimensional dot product for each of the n×n position pairs. An RNN multiplies a d×d matrix by a d-dimensional vector at each of n steps. The ratio is n/d, so self-attention is cheaper when the sequence length n is smaller than the dimension d. The paper notes this is usually the case for translation sentences split into word-pieces or byte-pairs. The base model has d = 512.

For inputs much longer than d the order flips. The paper proposes restricting each position to a neighbourhood of r positions, which cuts the cost to r·n·d but stretches the path length to n/r. It was not tested in this paper and is left as future work.

Convolution has O(1) sequential operations, so it parallelizes, but with kernel width k smaller than n one layer cannot connect every pair of positions. Connecting them takes O(n/k) layers of contiguous kernels or O(log<sub>k</sub> n) layers of dilated convolutions. Across the three criteria in the table, self-attention is the only layer with O(1) for both sequential operations and path length.

## Training cost and results

The training data was WMT 2014 English-German, about 4.5 million sentence pairs (a byte-pair vocabulary of about 37,000 tokens), and English-French, 36 million sentences (a 32,000 word-piece vocabulary). Everything was trained on one machine with eight P100 GPUs.

| Model | Parameters | Time per step | Steps | Training time |
|---|---|---|---|---|
| base (N = 6, d<sub>model</sub> = 512, h = 8) | 65 million | 0.4 s | 100,000 | 12 hours |
| big (N = 6, d<sub>model</sub> = 1024, d<sub>ff</sub> = 4096, h = 16) | 213 million | 1.0 s | 300,000 | 3.5 days |

A few rows from the newstest2014 results (Table 2). Training FLOPs are estimated as training time × number of GPUs × each GPU's sustained single-precision capacity (9.5 TFLOPS for the P100).

| Model | EN-DE BLEU | EN-FR BLEU | EN-DE training FLOPs |
|---|---|---|---|
| GNMT + RL | 24.6 | 39.92 | 2.3 × 10¹⁹ |
| ConvS2S | 25.16 | 40.46 | 9.6 × 10¹⁸ |
| MoE | 26.03 | 40.56 | 2.0 × 10¹⁹ |
| GNMT + RL ensemble | 26.30 | 41.16 | 1.8 × 10²⁰ |
| ConvS2S ensemble | 26.36 | 41.29 | 7.7 × 10¹⁹ |
| Transformer (base) | 27.3 | 38.1 | 3.3 × 10¹⁸ |
| Transformer (big) | 28.4 | 41.0 | 2.3 × 10¹⁹ |

On English-German, the base model trained for 12 hours beat every earlier model, ensembles included, using about a third of the training FLOPs of a single ConvS2S model. The big model's 28.4 was more than 2.0 BLEU above the previous best. On English-French, the big model's 41.0 was the best single-model score, at less than a quarter of the training cost of the previous state of the art. It is still below the GNMT + RL (41.16) and ConvS2S (41.29) ensembles.

Regularization mattered a lot. Dropout of 0.1 was applied to each sub-layer output, and label smoothing of 0.1 to the targets. In Table 3 (D), removing dropout drops development BLEU from 25.8 to 24.6. The paper notes that label smoothing makes the model less sure, which hurts perplexity but improves BLEU.

## What the paper leaves open

The paper names several limits itself.

- **Long inputs.** Because of the n² cost, very long inputs need restricted attention; the conclusion lists local attention for large inputs and outputs such as images, audio and video as next work.
- **Resolution lost to averaging.** Multiple heads only reduce it.
- **The compatibility function.** Based on Table 3 (B), something more sophisticated than the dot product might do better.
- **Generation is still sequential.** In training, with the reference sentence available, all positions are computed at once. When actually producing a translation, the decoder still moves one token at a time (beam size 4, maximum length input length + 50). The conclusion names making generation less sequential as one of the next goals.
- **Extrapolation.** The hope that sinusoidal encodings carry over to longer sentences remains a hypothesis.

## Check yourself

Questions that often trip people up. Think of the answer before opening each one.

<details>
<summary>1. Is a self-attention layer always cheaper than a recurrent layer?</summary>
<p>No. Per layer, self-attention costs n²·d and an RNN costs n·d², so self-attention is cheaper only when n &lt; d. Where self-attention always wins is sequential operations and path length. Even at the same cost, nothing has to wait in line, so a GPU can run it all at once.</p>
</details>

<details>
<summary>2. Wouldn't dividing by d<sub>k</sub> instead of √d<sub>k</sub> be safer?</summary>
<p>Under the assumptions of footnote 4, the dot product's standard deviation is √d<sub>k</sub>. Dividing by d<sub>k</sub> shrinks it to 1/√d<sub>k</sub>, 1/8 in the paper's setting, so scores crowd around 0. The softmax then gives nearly uniform weights, close to a plain average of all values, and the ability to choose where to look weakens. √d<sub>k</sub> is the factor that keeps the spread of scores near 1. The paper did not run a divide-by-d<sub>k</sub> experiment; this follows from the variance calculation.</p>
</details>

<details>
<summary>3. Do eight heads make attention eight times as expensive?</summary>
<p>No. Each head projects to d<sub>model</sub>/h = 64 dimensions, so the total cost is similar to one 512-dimensional head. Table 3 (A) is exactly this comparison, varying the number of heads at fixed computation.</p>
</details>

<details>
<summary>4. What happens to the model without positional encoding?</summary>
<p>Self-attention and the FFN apply the same operation at every position, so permuting the input only permutes the output. The model knows which words appear together but not where each one is. It has no basis for telling "dog bites man" from "man bites dog".</p>
</details>

<details>
<summary>5. Does the Transformer also produce the translation in parallel?</summary>
<p>Only in training. With the reference translation given and the mask hiding later positions, predictions for every position are computed at once. In actual translation there is no reference, so the decoder takes the tokens it has made and produces the next one at a time. The paper's conclusion lists making generation less sequential as future work.</p>
</details>

<details>
<summary>6. What if decoder self-attention were trained without the mask?</summary>
<p>Position i could see the reference tokens after i, so instead of predicting the next word it would learn to copy the answer from the next cell. Training loss would fall, but at translation time that answer does not exist, so what it learned is useless. The mask makes the information available in training match what will be available during generation.</p>
</details>

## References

- A. Vaswani, N. Shazeer, N. Parmar, J. Uszkoreit, L. Jones, A. N. Gomez, Ł. Kaiser, I. Polosukhin, "Attention Is All You Need," *NIPS* 2017, arXiv:1706.03762. The numbers here follow the NIPS proceedings version. Later arXiv versions report some results differently, so check the version when comparing with other write-ups.
- D. Bahdanau, K. Cho, Y. Bengio, "Neural Machine Translation by Jointly Learning to Align and Translate," arXiv:1409.0473, 2014. (Reference [2] in the paper)
- D. Britz, A. Goldie, M.-T. Luong, Q. V. Le, "Massive Exploration of Neural Machine Translation Architectures," arXiv:1703.03906, 2017. (Reference [3], the experiment cited for the √d<sub>k</sub> scale)
- Training and evaluation code: [tensorflow/tensor2tensor](https://github.com/tensorflow/tensor2tensor)
