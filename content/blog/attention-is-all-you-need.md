---
title: Attention Is All You Need, 순환을 버린 이유를 식으로 읽기
date: 2026-11-30
view: 개인 공부
keyword: AI
summary: RNN이 순서대로만 계산해야 했던 문제를 어텐션이 어떻게 풀었는지, Q·K·V와 √dₖ, 멀티헤드, 위치 인코딩이 각각 어떤 문제를 막는지 논문의 식과 숫자로 따라간다.
tags: [Transformer, Attention, 논문]
---

Vaswani 외 7명이 NIPS 2017에 낸 트랜스포머(Transformer) 논문을 다시 읽었다. 본문은 10쪽이 안 되고 식도 몇 개 없다. 그런데 식 하나하나가 앞선 모델의 문제 하나씩을 겨냥하고 있어서, 무엇을 왜 넣었는지 따라가면 구조 전체가 이해된다. 이 글의 숫자와 인용은 모두 이 논문(NIPS 학회본)에서 왔다. 논문에 없는 해석을 덧붙인 곳에는 그렇다고 적었다.

## 출발점: RNN은 앞 단계를 기다려야 한다

2017년 번역 모델의 주류는 RNN(LSTM, GRU) 인코더-디코더였다. RNN은 t번째 은닉 상태 h<sub>t</sub>를 h<sub>t−1</sub>과 t번째 입력으로 만든다. 문장 길이가 n이면 n번을 차례대로 계산해야 하고, 한 문장 안에서는 병렬화가 안 된다. 논문은 이 제약이 긴 문장에서 특히 문제라고 적었다. 문장이 길면 메모리 한계 때문에 여러 문장을 한 배치로 묶기도 어렵다.

문제가 하나 더 있다. 첫 단어와 n번째 단어가 서로 영향을 주려면 신호가 n단계를 거쳐 가야 한다. 논문 4절은 신경망 안에서 신호가 오가는 경로가 짧을수록 먼 위치 사이 관계(long-range dependency)를 배우기 쉽다고 보고, 이 경로 길이를 비교 기준 하나로 삼는다.

<figure class="fig">
<svg viewBox="0 0 640 210" style="width:min(640px,100%)" role="img" aria-label="RNN은 x₁의 정보가 h₅까지 순환 연결 네 개를 차례로 거치고, 셀프 어텐션은 다섯 위치가 모두 서로 직접 이어진 그림">
<g font-size="13" font-weight="600" fill="currentColor" text-anchor="middle"><text x="170" y="28">RNN</text><text x="490" y="28">셀프 어텐션</text></g>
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
<text x="170" y="62" font-size="12" text-anchor="middle" fill="var(--accent)">x₁ → h₅ : 4단계</text>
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
<text x="490" y="62" font-size="12" text-anchor="middle" fill="var(--accent)">x₁ → x₅ : 1단계</text>
</svg>
<figcaption>왼쪽은 RNN. x₁의 정보가 h₅에 닿으려면 빨간 순환 연결 네 개를 차례로 지나야 하고, 각 단계는 앞 단계가 끝나야 시작한다. 오른쪽은 셀프 어텐션. 다섯 위치가 모두 서로 직접 이어져 있어 x₁과 x₅ 사이도 한 단계이고, 열 개의 연결을 동시에 계산한다.</figcaption>
</figure>

어텐션 자체는 이미 있었다. Bahdanau 등(2014)이 RNN 번역기의 디코더가 원문 전체를 가중합으로 돌아보게 만들었다. 다만 논문에 따르면 몇몇 예외를 빼면 어텐션은 늘 RNN과 함께 쓰였고, 순서대로 계산해야 하는 제약은 RNN 쪽에 그대로 남아 있었다. 합성곱(CNN)으로 병렬화한 ConvS2S, ByteNet도 있었지만 먼 두 위치를 잇는 데 필요한 연산 수가 거리에 따라 늘었다. 이 논문은 RNN과 합성곱을 모두 빼고 어텐션만으로 인코더와 디코더를 만들었다. 제목이 가리키는 선택이 이것이다.

## 어텐션은 가중 평균이다

논문의 정의는 짧다. 어텐션은 query 하나와 key-value 쌍 여러 개를 받아 출력 하나를 내는 함수다. 출력은 value들의 가중합이고, 각 value의 가중치는 query가 그 value와 짝지어진 key와 얼마나 잘 맞는지로 정한다.

사전 찾기에 빗대면 쉽다. 보통 사전은 찾는 말(query)과 똑같은 표제어(key)가 있으면 그 뜻(value) 하나를 돌려준다. 어텐션은 모든 표제어에 대해 찾는 말과 얼마나 비슷한지 점수를 매기고, 점수에 비례해 모든 뜻을 섞어 돌려준다. 하나를 딱 고르지 않고 부드럽게 섞으니 전 과정이 미분 가능하고, 어디를 얼마나 볼지를 학습으로 정할 수 있다.

셀프 어텐션에서는 Q, K, V가 모두 같은 곳, 앞 층의 출력에서 나온다. 같은 단어 벡터에 서로 다른 학습 행렬 W<sup>Q</sup>, W<sup>K</sup>, W<sup>V</sup>를 곱해 세 벡터를 만든다. 역할을 셋으로 나눈 이유를 논문이 따로 설명하지는 않는다. 내 해석은 이렇다. key와 value를 나누면 "무엇으로 찾힐지"와 "찾혔을 때 무엇을 넘길지"를 따로 배울 수 있다. query와 key를 나누면 단어 A가 B를 보는 정도와 B가 A를 보는 정도가 달라질 수 있다. 한 벡터를 자기들끼리 내적하면 이 점수는 늘 대칭이다.

### 작은 예로 계산해 보기

단어가 셋이고 d<sub>k</sub> = 2라고 하자. 숫자는 설명을 위해 지어낸 것이다.

| | key | value |
|---|---|---|
| 단어 1 | (2, 0) | (1, 0) |
| 단어 2 | (0, 2) | (0, 1) |
| 단어 3 | (1, 1) | (0.5, 0.5) |

어떤 단어의 query가 q = (2, 0)이면 출력은 네 단계로 나온다.

1. 내적 점수 q·k: 4, 0, 2
2. √d<sub>k</sub> = √2 ≈ 1.41로 나누기: 2.83, 0, 1.41
3. softmax: 0.768, 0.045, 0.187 (합 1)
4. value 가중합: 0.768·(1, 0) + 0.045·(0, 1) + 0.187·(0.5, 0.5) = (0.861, 0.139)

query와 방향이 같은 key를 가진 단어 1의 value가 출력 대부분을 차지한다. key가 query와 직교하는 단어 2는 거의 반영되지 않는다. 이 계산을 모든 단어의 query에 대해 한꺼번에 하면 논문의 식 (1)이 된다.

<math display="block"><mrow><mtext>Attention</mtext><mo>(</mo><mi>Q</mi><mo>,</mo><mi>K</mi><mo>,</mo><mi>V</mi><mo>)</mo><mo>=</mo><mtext>softmax</mtext><mrow><mo>(</mo><mfrac><mrow><mi>Q</mi><msup><mi>K</mi><mi>T</mi></msup></mrow><msqrt><msub><mi>d</mi><mi>k</mi></msub></msqrt></mfrac><mo>)</mo></mrow><mi>V</mi></mrow></math>

QK<sup>T</sup>는 n×n 행렬이고, (i, j) 칸은 i번째 단어의 query와 j번째 단어의 key의 내적이다. 모든 단어 쌍의 점수가 행렬 곱 한 번으로 나온다. 앞 단어의 결과를 기다릴 일이 없다.

## √d<sub>k</sub>로 나누는 이유

스케일링 없는 dot-product 어텐션은 전에도 있었다. 논문이 더한 것은 1/√d<sub>k</sub> 하나다. 근거는 각주 4에 있다. q와 k의 성분이 평균 0, 분산 1인 독립 확률변수라면 q·k = Σ q<sub>i</sub>k<sub>i</sub>는 d<sub>k</sub>개 항의 합이라 평균 0, 분산 d<sub>k</sub>가 된다. 표준편차 √d<sub>k</sub>가 차원과 함께 커지고, 논문 설정 d<sub>k</sub> = 64에서는 8이다.

점수의 폭이 커지면 softmax가 문제를 일으킨다. 점수 (1, 0.5, −0.5)와 이를 8배 한 (8, 4, −4)를 비교하면 이렇다.

| 점수 | softmax 출력 p | p(1 − p) |
|---|---|---|
| (1, 0.5, −0.5) | (0.547, 0.331, 0.122) | (0.248, 0.222, 0.107) |
| (8, 4, −4) | (0.982, 0.018, 0.000) | (0.018, 0.018, 0.000) |

p(1 − p)는 softmax 출력 p<sub>i</sub>를 자기 점수 s<sub>i</sub>로 미분한 값이다. 점수가 8배로 벌어지면 가중치가 한 칸에 몰리고, 이 기울기가 10분의 1 아래로 줄어든다. 학습 신호가 점수까지 거의 돌아오지 못한다. 논문은 이것을 softmax가 "기울기가 극히 작은 영역"으로 밀려난다고 표현했다. √d<sub>k</sub>로 나누면 점수의 표준편차가 차원과 상관없이 1 근처로 돌아온다.

논문이 드는 실험 근거는 다른 연구[3]의 결과다. d<sub>k</sub>가 작을 때는 additive 어텐션(은닉층 하나짜리 신경망으로 점수를 매기는 방식)과 dot-product 어텐션의 성능이 비슷했지만, d<sub>k</sub>가 크면 스케일링 없는 dot-product가 더 나빴다. 논문은 그 원인을 위의 분산 증가로 "추정한다(suspect)"고 썼다. 원인을 증명한 것은 아니다. additive 대신 dot-product를 고른 이유는 속도와 메모리다. 이론 계산량은 비슷해도 dot-product는 고도로 최적화된 행렬 곱 코드로 돌릴 수 있다.

## 헤드를 여러 개 두는 이유

어텐션 출력은 가중 평균이라, 여러 위치의 정보가 한 벡터 안에 뭉개진다. 논문 2절은 이것을 유효 해상도(effective resolution)가 떨어진다고 부르고, 멀티헤드 어텐션을 그 대책으로 내놓는다. 3.2.2절의 표현으로는 헤드가 하나면 평균 때문에 "서로 다른 위치의 서로 다른 표현 부분공간"을 함께 보기 어렵다. 예를 들어 한 단어가 문법상 짝이 되는 단어와 바로 옆 단어를 동시에 봐야 하면, 헤드 하나에서는 두 곳의 value가 한 평균에 섞인다. 헤드가 여럿이면 각 헤드가 자기 투영 공간에서 따로 볼 곳을 정하고, 결과를 이어 붙인 뒤 W<sup>O</sup>로 다시 섞는다.

<math display="block"><mrow><mtext>MultiHead</mtext><mo>(</mo><mi>Q</mi><mo>,</mo><mi>K</mi><mo>,</mo><mi>V</mi><mo>)</mo><mo>=</mo><mtext>Concat</mtext><mo>(</mo><msub><mtext>head</mtext><mn>1</mn></msub><mo>,</mo><mo>…</mo><mo>,</mo><msub><mtext>head</mtext><mi>h</mi></msub><mo>)</mo><msup><mi>W</mi><mi>O</mi></msup><mo>,</mo><mspace width="1em"/><msub><mtext>head</mtext><mi>i</mi></msub><mo>=</mo><mtext>Attention</mtext><mo>(</mo><mi>Q</mi><msubsup><mi>W</mi><mi>i</mi><mi>Q</mi></msubsup><mo>,</mo><mi>K</mi><msubsup><mi>W</mi><mi>i</mi><mi>K</mi></msubsup><mo>,</mo><mi>V</mi><msubsup><mi>W</mi><mi>i</mi><mi>V</mi></msubsup><mo>)</mo></mrow></math>

기본 모델은 d<sub>model</sub> = 512, h = 8이고, 헤드마다 d<sub>k</sub> = d<sub>v</sub> = 512/8 = 64다. 헤드 하나의 차원을 그만큼 줄였으므로 전체 계산량은 512차원 헤드 하나와 비슷하다. 같은 양의 계산을 여덟 갈래로 나눠 쓰는 셈이다.

Table 3 (A)는 계산량을 고정한 채 헤드 수만 바꾼 결과다. 영→독 개발 세트(newstest2013) 기준이다.

| h | d<sub>k</sub> = d<sub>v</sub> | BLEU (dev) | PPL (dev) |
|---|---|---|---|
| 1 | 512 | 24.9 | 5.29 |
| 4 | 128 | 25.5 | 5.00 |
| 8 | 64 | 25.8 | 4.92 |
| 16 | 32 | 25.8 | 4.91 |
| 32 | 16 | 25.4 | 5.01 |

헤드 하나는 가장 좋은 설정보다 BLEU가 0.9 낮다. 헤드를 32개까지 늘려도 다시 떨어지는데, 헤드당 차원이 16까지 줄어든 영향으로 보인다. 같은 표 (B)에서 다른 조건은 기본 모델 그대로 두고 d<sub>k</sub>만 16, 32로 줄이면 BLEU가 25.1, 25.4로 내려간다. 논문은 이를 두고 query와 key가 맞는지 판단하는 일이 쉽지 않으며, 내적보다 정교한 비교 함수가 도움이 될 수도 있다고 적었다.

## 순서는 따로 넣어 줘야 한다

셀프 어텐션만으로는 단어 순서를 알 수 없다. 입력 단어의 순서를 바꾸면 QK<sup>T</sup>의 행과 열이 같은 방식으로 뒤바뀌고, 출력도 같은 순서로 자리만 바뀔 뿐 각 단어가 받는 값은 그대로다. "dog bites man"과 "man bites dog"이 단어 묶음으로는 똑같아진다. 논문은 RNN도 합성곱도 없으니 위치 정보를 직접 넣어야 한다고 쓰고, 입력 임베딩에 위치마다 다른 벡터(positional encoding)를 더한다. 차원이 d<sub>model</sub>로 같아서 더할 수 있다.

<math display="block"><mrow><mi>P</mi><msub><mi>E</mi><mrow><mo>(</mo><mi>p</mi><mi>o</mi><mi>s</mi><mo>,</mo><mn>2</mn><mi>i</mi><mo>)</mo></mrow></msub><mo>=</mo><mi>sin</mi><mo>(</mo><mi>p</mi><mi>o</mi><mi>s</mi><mo>/</mo><msup><mn>10000</mn><mrow><mn>2</mn><mi>i</mi><mo>/</mo><msub><mi>d</mi><mtext>model</mtext></msub></mrow></msup><mo>)</mo><mo>,</mo><mspace width="1em"/><mi>P</mi><msub><mi>E</mi><mrow><mo>(</mo><mi>p</mi><mi>o</mi><mi>s</mi><mo>,</mo><mn>2</mn><mi>i</mi><mo>+</mo><mn>1</mn><mo>)</mo></mrow></msub><mo>=</mo><mi>cos</mi><mo>(</mo><mi>p</mi><mi>o</mi><mi>s</mi><mo>/</mo><msup><mn>10000</mn><mrow><mn>2</mn><mi>i</mi><mo>/</mo><msub><mi>d</mi><mtext>model</mtext></msub></mrow></msup><mo>)</mo></mrow></math>

pos는 위치, i는 차원 번호다. 차원 한 쌍마다 주파수가 다른 사인파이고, 파장은 2π에서 10000·2π까지 등비수열로 늘어난다. 앞쪽 차원은 위치가 한 칸 바뀔 때마다 크게 변하고, 뒤쪽 차원은 수천 칸에 걸쳐 천천히 변한다. 시계의 초침, 분침, 시침을 함께 읽으면 시각이 하나로 정해지듯, 여러 주기를 함께 보면 위치가 하나로 정해진다.

논문이 이 함수를 고른 이유는 상대 위치다. 고정된 거리 k에 대해 PE<sub>pos+k</sub>를 PE<sub>pos</sub>의 선형 함수로 쓸 수 있다. 같은 주파수 ω를 쓰는 sin, cos 한 쌍만 보면 삼각함수 덧셈정리에서 바로 나온다.

- sin(ω(pos + k)) = cos(ωk)·sin(ω·pos) + sin(ωk)·cos(ω·pos)
- cos(ω(pos + k)) = −sin(ωk)·sin(ω·pos) + cos(ωk)·cos(ω·pos)

계수가 k에만 달려 있고 pos와는 상관없다. k칸 떨어진 위치로 옮기는 일이 차원 쌍마다 2×2 회전 행렬 하나를 곱하는 일이 된다. 논문은 이 성질 덕분에 모델이 "몇 칸 떨어진 단어"를 보는 법을 쉽게 배울 것이라는 가설을 세웠다.

학습되는 위치 임베딩으로 바꾼 결과(Table 3 (E))는 BLEU 25.7로, 기본 모델 25.8과 거의 같았다. 그래도 사인파를 고른 것은 학습 때보다 긴 문장에도 적용할 수 있을지 모른다는 이유에서다. 이 외삽 가능성을 시험한 결과는 논문에 없다.

## 층 하나를 이루는 나머지

어텐션이 위치 사이에서 정보를 섞는다면, 층마다 붙은 피드포워드 망(FFN)은 각 위치에 따로, 똑같이 적용된다. FFN(x) = max(0, xW<sub>1</sub> + b<sub>1</sub>)W<sub>2</sub> + b<sub>2</sub>이고, 입력과 출력은 512차원, 가운데는 2048차원이다. 같은 층 안의 모든 위치가 가중치를 공유하고, 층이 다르면 가중치도 다르다. 논문은 이것을 커널 크기 1인 합성곱 두 개로 봐도 된다고 적었다.

각 부층(sub-layer)에는 잔차 연결과 layer normalization을 붙여 출력을 LayerNorm(x + Sublayer(x))로 만든다. 잔차 연결은 입력과 출력을 더하는 것이라 차원이 같아야 한다. 그래서 모든 부층과 임베딩 층의 출력을 d<sub>model</sub> = 512로 맞췄다. 입력·출력 임베딩과 softmax 앞 선형 변환은 같은 가중치 행렬을 함께 쓰고, 임베딩 층에서는 그 가중치에 √d<sub>model</sub>을 곱한다.

인코더와 디코더는 이런 층을 6개씩 쌓는다. 멀티헤드 어텐션은 세 군데에 쓰인다.

| 쓰이는 곳 | Q 출처 | K, V 출처 | 하는 일 |
|---|---|---|---|
| 인코더 셀프 어텐션 | 인코더 앞 층 | 인코더 앞 층 | 원문 단어끼리 서로 본다 |
| 디코더 셀프 어텐션 (마스크) | 디코더 앞 층 | 디코더 앞 층 | 번역문에서 자기 위치까지만 본다 |
| 인코더-디코더 어텐션 | 디코더 앞 층 | 인코더 출력 | 번역 중인 위치가 원문 전체를 본다 |

디코더는 앞서 만든 토큰을 입력으로 받아 다음 토큰을 하나씩 만든다(auto-regressive). 학습 때는 정답 번역문 전체를 한꺼번에 넣으므로, i번째 위치가 i 뒤의 정답을 미리 보면 안 된다. 그래서 softmax에 들어가기 전 점수 행렬에서 허용되지 않는 칸을 −∞로 바꾼다. e<sup>−∞</sup> = 0이라 그 칸의 가중치는 정확히 0이 된다. 출력 임베딩을 한 칸 밀어 넣는 것과 합쳐, i번째 위치의 예측은 i보다 앞선 위치의 정답에만 기댄다.

<figure class="fig">
<svg viewBox="0 0 330 270" style="width:min(330px,100%)" role="img" aria-label="5×5 점수 행렬. 대각선과 그 아래 칸은 채워져 있고, 대각선 위 칸에는 −∞가 적혀 있다">
<text x="200" y="26" font-size="12" text-anchor="middle" fill="currentColor">key 위치 j</text>
<text x="48" y="150" font-size="12" text-anchor="middle" fill="currentColor" transform="rotate(-90 48 150)">query 위치 i</text>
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
<figcaption>디코더 셀프 어텐션의 점수 행렬 QK<sup>T</sup>/√d<sub>k</sub>. 행이 query 위치, 열이 key 위치다. 칠한 칸만 softmax에서 가중치를 받고, 대각선 위 칸은 −∞로 바뀌어 가중치가 0이 된다. 행렬 전체를 한 번에 계산하면서도 각 행은 자기 위치까지만 본다.</figcaption>
</figure>

## 세 종류의 층을 같은 잣대로 재기

논문 4절은 셀프 어텐션, RNN, 합성곱 층을 세 기준으로 비교한다. 층 하나의 계산량, 최소 순차 연산 수(병렬화가 얼마나 되는지), 그리고 앞에서 말한 가장 먼 두 위치 사이의 경로 길이다. n은 문장 길이, d는 표현 차원, k는 합성곱 커널 크기, r은 제한된 셀프 어텐션이 보는 이웃 범위다.

| 층 종류 | 층당 계산량 | 순차 연산 | 최대 경로 길이 |
|---|---|---|---|
| 셀프 어텐션 | O(n²·d) | O(1) | O(1) |
| RNN | O(n·d²) | O(n) | O(n) |
| 합성곱 | O(k·n·d²) | O(1) | O(log<sub>k</sub> n) |
| 셀프 어텐션 (범위 r로 제한) | O(r·n·d) | O(1) | O(n/r) |

계산량의 출처는 이렇게 셀 수 있다. 셀프 어텐션은 n×n개의 위치 쌍마다 d차원 내적을 한다. RNN은 n번의 단계마다 d×d 행렬과 d차원 벡터를 곱한다. 둘의 비는 n/d이므로 문장 길이 n이 차원 d보다 짧으면 셀프 어텐션이 더 싸다. 논문은 word-piece나 byte-pair로 자른 번역 문장이 대부분 이 경우라고 적었다. 기본 모델은 d = 512다.

n이 d보다 훨씬 긴 입력에서는 순서가 뒤집힌다. 논문은 각 위치 주변 r개만 보게 제한하는 방법을 제안해 두었다. 계산량은 r·n·d로 줄지만 경로 길이가 n/r로 늘어난다. 이 논문에서 실험하지는 않았고 앞으로의 과제로 남겼다.

합성곱은 순차 연산이 O(1)이라 병렬화는 되지만, 커널 폭 k가 n보다 작으면 한 층이 모든 위치 쌍을 잇지 못한다. 이으려면 연속 커널로 O(n/k)층, dilated 합성곱으로 O(log<sub>k</sub> n)층을 쌓아야 한다. 표의 세 기준을 모두 놓고 보면, 순차 연산과 경로 길이가 둘 다 O(1)인 층은 셀프 어텐션뿐이다.

## 학습 비용과 결과

학습 데이터는 WMT 2014 영-독 약 450만 문장 쌍(byte-pair 어휘 약 37,000개)과 영-불 3,600만 문장(word-piece 어휘 32,000개)이다. 모두 P100 GPU 8장을 단 컴퓨터 한 대에서 학습했다.

| 모델 | 파라미터 | 스텝당 시간 | 스텝 수 | 학습 시간 |
|---|---|---|---|---|
| base (N = 6, d<sub>model</sub> = 512, h = 8) | 6,500만 | 0.4 s | 100,000 | 12시간 |
| big (N = 6, d<sub>model</sub> = 1024, d<sub>ff</sub> = 4096, h = 16) | 2억 1,300만 | 1.0 s | 300,000 | 3.5일 |

newstest2014 결과(Table 2)에서 몇 줄을 골랐다. 학습 FLOPs는 학습 시간 × GPU 수 × GPU 한 장의 지속 단정밀도 성능(P100은 9.5 TFLOPS로 잡음)으로 어림한 값이다.

| 모델 | 영→독 BLEU | 영→불 BLEU | 영→독 학습 FLOPs |
|---|---|---|---|
| GNMT + RL | 24.6 | 39.92 | 2.3 × 10¹⁹ |
| ConvS2S | 25.16 | 40.46 | 9.6 × 10¹⁸ |
| MoE | 26.03 | 40.56 | 2.0 × 10¹⁹ |
| GNMT + RL 앙상블 | 26.30 | 41.16 | 1.8 × 10²⁰ |
| ConvS2S 앙상블 | 26.36 | 41.29 | 7.7 × 10¹⁹ |
| Transformer (base) | 27.3 | 38.1 | 3.3 × 10¹⁸ |
| Transformer (big) | 28.4 | 41.0 | 2.3 × 10¹⁹ |

영→독에서는 12시간 학습한 base 모델이 앙상블을 포함한 이전 모든 모델을 넘었다. 학습 FLOPs는 ConvS2S 단일 모델의 3분의 1 정도다. big 모델은 28.4로 이전 최고 기록보다 2.0 BLEU 이상 높았다. 영→불에서 big 모델의 41.0은 단일 모델 가운데 최고였고, 이전 최고 모델 학습 비용의 4분의 1이 안 들었다. 앙상블인 GNMT + RL(41.16)과 ConvS2S(41.29)보다는 낮다.

정규화도 결과를 크게 좌우했다. 부층 출력마다 dropout 0.1을, 정답 분포에는 label smoothing 0.1을 걸었다. Table 3 (D)에서 dropout을 빼면 개발 세트 BLEU가 25.8에서 24.6으로 떨어진다. label smoothing은 모델이 덜 확신하게 만들어 perplexity는 나빠지지만 BLEU는 올렸다고 논문은 적었다.

## 논문이 남긴 숙제

논문은 스스로 몇 가지 한계를 적어 두었다.

- **긴 입력.** n² 계산량 때문에 아주 긴 입력에는 제한된 어텐션이 필요하다고 보고, 결론에서 이미지, 오디오, 비디오 같은 큰 입출력을 다룰 국소 어텐션 연구를 다음 과제로 꼽았다.
- **평균에 따른 해상도 손실.** 멀티헤드는 이 손실을 줄일 뿐이다.
- **비교 함수.** Table 3 (B)를 근거로 내적보다 정교한 비교 함수가 나을 수 있다고 했다.
- **생성은 여전히 순차적이다.** 학습 때는 정답 문장이 다 있으니 모든 위치를 한 번에 계산한다. 번역문을 실제로 만들 때 디코더는 여전히 한 토큰씩 나아간다(빔 크기 4, 최대 길이는 입력 길이 + 50). 결론은 생성을 덜 순차적으로 만드는 것을 다음 목표 가운데 하나로 적었다.
- **외삽.** 사인파 위치 인코딩이 더 긴 문장에 통할 것이라는 기대는 가설로 남았다.

## 스스로 확인

자주 헷갈리는 질문들이다. 답을 먼저 떠올린 뒤 펼쳐 본다.

<details>
<summary>1. 셀프 어텐션 층은 RNN 층보다 항상 계산이 적은가?</summary>
<p>아니다. 층당 계산량은 셀프 어텐션이 n²·d, RNN이 n·d²라 n &lt; d일 때만 셀프 어텐션이 싸다. 셀프 어텐션이 항상 앞서는 것은 순차 연산 수와 경로 길이 쪽이다. 같은 계산량이라도 순서대로 기다릴 필요가 없으니 GPU에서 한꺼번에 돌릴 수 있다.</p>
</details>

<details>
<summary>2. √d<sub>k</sub> 대신 d<sub>k</sub>로 나누면 더 안전하지 않은가?</summary>
<p>각주 4의 가정에서 내적의 표준편차는 √d<sub>k</sub>다. d<sub>k</sub>로 나누면 표준편차가 1/√d<sub>k</sub>, 논문 설정에서는 1/8로 줄어 점수가 0 근처에 몰린다. 그러면 softmax가 거의 균등한 가중치를 내서 모든 value의 단순 평균에 가까워지고, 어디를 볼지 고르는 능력이 약해진다. √d<sub>k</sub>는 점수의 폭을 1 근처에 맞추는 값이다. 논문에서 d<sub>k</sub>로 나누는 실험을 한 것은 아니고, 분산 계산에서 따라 나오는 결론이다.</p>
</details>

<details>
<summary>3. 헤드를 8개 두면 어텐션 계산이 8배가 되는가?</summary>
<p>아니다. 헤드마다 d<sub>model</sub>/h = 64차원으로 투영해서 계산하므로 전체 계산량은 512차원 헤드 하나와 비슷하다. Table 3 (A)는 이렇게 계산량을 고정한 채 헤드 수만 바꾼 비교다.</p>
</details>

<details>
<summary>4. 위치 인코딩을 빼면 모델은 어떻게 되는가?</summary>
<p>셀프 어텐션과 FFN 모두 위치마다 같은 연산을 하므로, 입력 순서를 바꾸면 출력도 자리만 바뀐다. 모델은 각 단어가 어떤 단어들과 같이 있는지만 알고 어디에 있는지는 모른다. "dog bites man"과 "man bites dog"을 구분할 근거가 없어진다.</p>
</details>

<details>
<summary>5. 트랜스포머는 번역문도 병렬로 한 번에 만드는가?</summary>
<p>학습 때만 그렇다. 정답 번역문이 주어지고 마스크가 뒤쪽을 가려 주니 모든 위치의 예측을 한 번에 계산한다. 실제로 번역할 때는 정답이 없으므로 디코더가 앞서 만든 토큰을 받아 다음 토큰을 하나씩 만든다. 논문 결론도 생성을 덜 순차적으로 만드는 것을 앞으로의 목표로 꼽았다.</p>
</details>

<details>
<summary>6. 디코더 셀프 어텐션에서 마스크를 빼고 학습하면 어떻게 되는가?</summary>
<p>i번째 위치가 i번째 이후의 정답 토큰을 볼 수 있으니, 다음 단어를 예측하는 대신 옆 칸의 정답을 옮겨 적는 법을 배운다. 학습 손실은 낮아지지만 실제 번역 때는 그 정답이 없어서 쓸모가 없다. 마스크는 학습 때의 정보 조건을 생성 때와 같게 맞추는 장치다.</p>
</details>

## 참고

- A. Vaswani, N. Shazeer, N. Parmar, J. Uszkoreit, L. Jones, A. N. Gomez, Ł. Kaiser, I. Polosukhin, "Attention Is All You Need," *NIPS* 2017, arXiv:1706.03762. 이 글의 숫자는 NIPS 학회본 기준이다. arXiv에 나중에 올라온 판에는 일부 결과가 다르게 적혀 있으니 다른 글과 비교할 때 판을 확인한다.
- D. Bahdanau, K. Cho, Y. Bengio, "Neural Machine Translation by Jointly Learning to Align and Translate," arXiv:1409.0473, 2014. (논문의 참고문헌 [2])
- D. Britz, A. Goldie, M.-T. Luong, Q. V. Le, "Massive Exploration of Neural Machine Translation Architectures," arXiv:1703.03906, 2017. (참고문헌 [3], √d<sub>k</sub> 근거로 인용된 실험)
- 학습·평가 코드: [tensorflow/tensor2tensor](https://github.com/tensorflow/tensor2tensor)
