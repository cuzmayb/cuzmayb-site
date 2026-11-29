---
title: 주사전자현미경(SEM)
date: 2026-11-20
group: 측정 장비
summary: SEM의 분해능과 대비는 신호가 시료 안 어디서 생겨 빠져나오느냐가 정한다.
tags: [측정 장비, SEM]
---

## Back to Basics

SEM을 처음 배울 때 "전자는 파장이 짧아서 잘 보인다"고 외웠다. SE는 표면, BSE는 원자번호라는 표도 같이 외웠다.

그러다 숫자를 맞춰 보고 막혔다. 10 kV 전자의 파장은 0.012 nm인데 SEM 분해능은 1 nm 정도다. 파장이 분해능을 정한다면 100배 차이를 설명할 수 없다.

그래서 전자가 렌즈를 지나 시료 안에서 어떻게 움직이는지부터 다시 따라갔다. 이 페이지는 그 정리다.

## 동작 원리

주사전자현미경(SEM, scanning electron microscope)은 전자빔을 시료 위에 한 점씩 옮기며 쬐고, 점마다 나온 신호의 양을 밝기로 바꿔 영상을 만든다.

<div data-fig="sem"></div>

아래 단면도는 빔이 지나가는 순서대로 장비를 자른 것이다.

<figure class="fig">
<svg viewBox="0 0 640 430" style="width:min(640px,100%)" role="img" aria-label="SEM 경통 단면 모식도. 위에서부터 전자총, 양극, 집속 렌즈, 대물 조리개, 주사 코일, 대물 렌즈가 있고, 빔은 집속 렌즈 아래에서 한 번 모였다가 다시 퍼지고 대물 렌즈에서 시료 위 한 점으로 모인다. 주사 코일이 빔을 옆으로 휘게 해 점이 시료 위를 옮겨 간다. 시료 옆에 이차전자 검출기, 대물 렌즈 밑에 고리 모양 후방산란전자 검출기가 있다. 오른쪽 위 모니터는 같은 주사 신호로 같은 자리를 밝힌다.">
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
<text x="146" y="34" text-anchor="end">전자총</text>
<text x="146" y="78" text-anchor="end">양극 (가속)</text>
<text x="146" y="117" text-anchor="end">집속 렌즈</text>
<text x="146" y="200" text-anchor="end">대물 조리개</text>
<text x="146" y="232" text-anchor="end">주사 코일</text>
<text x="146" y="285" text-anchor="end">대물 렌즈</text>
<text x="146" y="310" text-anchor="end" fill="var(--accent)">BSE 검출기</text>
<text x="146" y="363" text-anchor="end">시료</text>
<text x="470" y="374" text-anchor="middle">SE 검출기</text>
<text x="540" y="231" text-anchor="middle">주사 신호</text>
<text x="550" y="168" text-anchor="middle" font-size="11" opacity="0.8">같은 신호로 모니터 점도 옮김</text>
<text x="550" y="50" text-anchor="middle">모니터</text>
<text x="312" y="176" font-size="11" opacity="0.8">crossover</text>
<text x="344" y="256" font-size="11" fill="var(--accent)">휘어진 빔</text>
<text x="300" y="410" text-anchor="middle" font-size="11" opacity="0.8">렌즈는 상을 맺지 않고 빔을 한 점으로 모으기만 한다</text>
</g>
</svg>
<figcaption>SEM 경통(column) 단면. 빨간 띠가 빔이다. 집속 렌즈 아래에서 한 번 모였다가(crossover) 다시 퍼지고, 대물 조리개가 바깥 각도를 잘라 낸 뒤, 대물 렌즈가 시료 위 한 점으로 모은다. 점선 빔은 주사 코일이 빔을 휘게 했을 때다. 모니터의 빨간 칸은 지금 빔이 있는 시료 위치와 같은 자리다. 렌즈 크기와 각도는 보기 쉽게 과장했다.</figcaption>
</figure>

1. **전자총: 전자를 뽑아 가속한다.** 필라멘트를 달구거나(열전자 방출) 뾰족한 팁에 강한 전기장을 걸어(전계 방출) 전자를 뽑고, 1~30 kV로 가속한다.
2. **집속 렌즈와 대물 렌즈: 빔을 한 점으로 모은다.** 전자석이 전자의 궤도를 휘어 전자원을 축소해 시료 위에 찍는다. 이 점(probe)은 좋은 장비에서 1 nm 안팎이다.
3. **대물 조리개: 빔의 각도를 정한다.** 크게 벌어진 전자를 막아, 시료로 모여드는 반각 α를 정한다.
4. **주사 코일: 점을 옮긴다.** 빔을 옆으로 휘어 시료 위를 한 줄씩 훑는다. 같은 신호가 모니터의 점도 옮기므로, 배율은 모니터 폭을 훑은 폭으로 나눈 값이다.
5. **검출기: 나온 신호를 센다.** 빔이 닿은 점에서 이차전자(SE), 후방산란전자(BSE), X선이 나오고, 각자의 검출기가 그 양을 센다.

광학현미경은 렌즈가 시료 전체의 상을 한 번에 맺는다. SEM의 렌즈는 빔을 한 점에 모으기만 하고, 영상은 점마다 센 값을 이어 붙여 만든다. 그래서 얼마나 작은 것까지 보이느냐는 신호가 나오는 영역의 크기가 정한다.

## 숫자로 보기

전자의 파장은 de Broglie 관계 λ = h/p에 상대론 보정을 더해 구한다.

**λ ≈ 1.226 / <math><msqrt><mrow><mi>V</mi><mo>(</mo><mn>1</mn><mo>+</mo><mn>0.978</mn><mo>×</mo><msup><mn>10</mn><mrow><mo>−</mo><mn>6</mn></mrow></msup><mi>V</mi><mo>)</mo></mrow></msqrt></math> nm** (V는 볼트)

빔 전자가 시료 안에서 에너지를 다 잃을 때까지 가는 깊이(electron range)는 Kanaya-Okayama 식으로 어림한다. 가속 전압이 높을수록 깊고, 무겁고 빽빽한 원소일수록 얕다.

| 가속 전압 | 전자 파장 | Si 안 electron range | Cu 안 electron range |
|---|---|---|---|
| 1 kV | 0.039 nm | 약 0.03 μm | 약 0.01 μm |
| 5 kV | 0.017 nm | 약 0.5 μm | 약 0.14 μm |
| 10 kV | 0.012 nm | 약 1.5 μm | 약 0.5 μm |
| 20 kV | 0.009 nm | 약 4.7 μm | 약 1.5 μm |

파장은 분해능 1 nm보다 백 배 작고, range는 천 배 이상 크다. 분해능은 이 사이 어딘가에서 정해지고, 어디서 정해지느냐는 어떤 신호를 보느냐에 달려 있다.

<figure class="fig">
<svg viewBox="0 0 600 240" style="width:min(600px,100%)" role="img" aria-label="로그 눈금 위에 길이를 비교. 전자 파장 0.012 nm, probe 지름 약 1 nm, SE가 빠져나오는 깊이 1 nm에서 수십 nm, 광학현미경 한계 200 nm, Si 10 kV에서 BSE가 나오는 깊이 수백 nm, Si 안 electron range 10 kV 1.5 μm, 20 kV 4.7 μm">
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
<text x="60" y="64">전자 파장 (10 kV)</text>
<text x="220" y="64" text-anchor="middle">probe 지름 (FEG)</text>
<text x="404" y="64" text-anchor="middle">광학현미경 한계</text>
<text x="279" y="97" text-anchor="middle" fill="var(--accent)">SE가 빠져나오는 깊이</text>
<text x="374" y="132" text-anchor="end">BSE가 나오는 깊이 (Si, 10 kV)</text>
<text x="468" y="202" text-anchor="end">Si 안 electron range, 10 kV</text>
<text x="508" y="222" text-anchor="end">20 kV</text>
</g>
</svg>
<figcaption>한 칸이 10배인 로그 눈금. 파장은 probe 지름보다 두 자리 작아서 분해능에 거의 걸리지 않는다. 영상의 해상도를 실제로 정하는 크기는 1 nm(probe)에서 수 μm(electron range) 사이에 몰려 있다. 어떤 신호를 고르느냐에 따라 이 중 어느 크기를 보게 되는지가 달라진다.</figcaption>
</figure>

## 분해능

두 단계다. 빔을 얼마나 가는 점으로 모으느냐(probe 지름), 그리고 들어간 전자가 시료 안에서 얼마나 퍼진 뒤 신호를 내보내느냐.

### Probe 지름

<span class="lv">재료분석</span>

| 기여 | 근사식 | α를 키우면 |
|---|---|---|
| 회절 | d_d ≈ 0.61 λ/α | 작아짐 |
| 구면수차 | d_s ≈ ½ C_s α³ | 빠르게 커짐 |
| 색수차 | d_c ≈ C_c α · ΔE/E₀ | 커짐 |
| 전자원 크기 | 빔 전류와 전자원 밝기가 정함 | 같은 전류면 작아짐 |

전자석 렌즈는 수차를 상쇄할 수 없다(Scherzer 정리). α를 줄이면 회절이 커지고 키우면 구면수차가 α³으로 커지니, 둘이 비슷해지는 곳에 최적 α가 있다. C_s = 1 mm, 10 kV에서 최적 α는 약 9 mrad, 지름은 약 1 nm다. 파장이 0.01 nm인데 분해능이 1 nm에 머무는 이유다.

<figure class="fig">
<svg viewBox="0 0 520 270" style="width:min(520px,100%)" role="img" aria-label="가로축 수렴 반각 알파, 세로축 probe 지름, 둘 다 로그. 회절 항은 알파가 커질수록 줄고, 구면수차 항은 알파의 세제곱으로 커진다. 둘을 합친 곡선은 가운데에서 가장 낮고, 그 지점이 최적 알파다">
<g fill="none" stroke="currentColor" stroke-width="1.2">
<path d="M70 26V230H476"/>
<path d="M80 52L440 192" stroke-dasharray="5 4" opacity="0.7"/>
<path d="M230 230L420 20" stroke-dasharray="5 4" opacity="0.7"/>
<path d="M305 116V230" stroke-dasharray="2 3" opacity="0.6"/>
</g>
<path d="M90 47C200 88 270 112 305 116C340 120 375 85 404 30" fill="none" stroke="var(--accent)" stroke-width="2.2"/>
<circle cx="305" cy="116" r="4.5" fill="var(--accent)"/>
<g font-size="12" fill="currentColor">
<text x="150" y="66">회절 ∝ 1/α</text>
<text x="428" y="46" text-anchor="end">구면수차 ∝ α³</text>
<text x="312" y="214" fill="var(--accent)">↑ 지름 최소</text>
<text x="305" y="248" text-anchor="middle">최적 α (수~십 mrad)</text>
<text x="476" y="248" text-anchor="end" font-size="11" opacity="0.8">수렴 반각 α (로그) →</text>
<text x="76" y="20" font-size="11" opacity="0.8">probe 지름 (로그)</text>
<text x="80" y="160" font-size="11" opacity="0.8">α가 작으면 회절로 번지고 전류도 적다</text>
</g>
</svg>
<figcaption>probe 지름과 수렴 반각 α. 점선은 회절과 구면수차 각각의 기여, 빨간 곡선은 둘을 합친 지름이다. 렌즈 수차를 없앨 수 없으니 α를 키워 회절을 줄이는 데 한계가 있고, 그 균형점이 수 mrad 근처다. 색수차와 전자원 크기 항은 빼고 그렸다.</figcaption>
</figure>

전압을 낮추면 색수차 항(ΔE/E₀)이 커져 probe가 굵어진다. 전류를 늘려도 점이 굵어진다. 에너지 퍼짐이 작고 밝기가 천 배쯤 높은 전계방출 전자총(FEG)이 고분해능에 쓰이는 이유다.

### 시료 안에서 퍼지는 범위

빔 전자는 시료 안에서 부딪히며 방향을 바꾸고 에너지를 잃는다. 이 영역이 interaction volume이다. 신호는 이 안에서 생기지만, 밖으로 빠져나올 수 있는 깊이는 신호의 에너지가 정한다.

<figure class="fig">
<svg viewBox="0 0 620 290" style="width:min(620px,100%)" role="img" aria-label="시료 표면에 위에서 전자빔이 들어오고, 표면 아래로 배 모양의 interaction volume이 퍼진다. 표면 바로 아래 얇은 층에서 이차전자, 그 아래 더 넓은 영역에서 후방산란전자, 가장 넓고 깊은 영역 전체에서 특성 X선이 나온다">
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
<text x="322" y="30">전자빔 (지름 약 1 nm)</text>
<text x="70" y="52">시료 표면</text>
<text x="446" y="60" fill="var(--accent)">이차전자(SE)</text><text x="446" y="76" font-size="11" opacity="0.8">표면에서 수 nm 안쪽만 빠져나옴</text>
<text x="446" y="115">후방산란전자(BSE)</text><text x="446" y="131" font-size="11" opacity="0.8">range의 수십 % 깊이까지</text>
<text x="446" y="197">특성 X선</text><text x="446" y="213" font-size="11" opacity="0.8">μm 단위, 선마다 다름</text>
<text x="70" y="270" font-size="11" opacity="0.8">원자번호가 낮고 가속 전압이 높을수록 부피가 크고 깊어진다</text>
</g>
</svg>
<figcaption>위에서 들어온 빔 전자가 시료 안에서 퍼지는 interaction volume. 크기 비율은 실제와 다르다. 20 kV, Si에서 바깥 경계는 수 μm인데 빨간 SE 층은 수 nm라서, 같은 비율로 그리면 SE 층은 보이지 않는다.</figcaption>
</figure>

- **이차전자(SE)**: 빔이 시료 원자에서 떼어 낸 50 eV 이하의 전자. 금방 흡수되어 표면 수 nm(절연체는 수십 nm) 안에서 생긴 것만 나온다. 그래서 SE는 표면을 본다.
- **후방산란전자(BSE)**: 빔 전자 자신이 원자핵에 크게 꺾여 되돌아 나온 것. 에너지가 높아 더 깊은 곳에서도 나온다.
- **특성 X선**: 안쪽 껍질의 빈자리를 바깥 전자가 채우며 내는 빛. μm 깊이까지 나온다.

SE 중에서도 빔이 들어간 자리에서 바로 생긴 것(SE1)이 nm 분해능을 만든다. BSE가 표면으로 나오며 넓게 만드는 SE(SE2)는 바탕을 흐리게 깔 뿐 SE1의 날카로운 경계를 지우지 못한다. 전압을 낮추면 부피가 작아져 SE2도 빔 근처에서만 나오므로, probe가 조금 굵어져도 표면이 더 또렷해질 수 있다.

<figure class="fig">
<svg viewBox="0 0 600 270" style="width:min(600px,100%)" role="img" aria-label="왼쪽 20 kV: interaction volume이 크고, 빔이 들어간 자리의 SE1은 좁지만 BSE가 넓은 영역에서 표면으로 나오며 SE2를 넓게 만든다. 오른쪽 2 kV: interaction volume이 작아 SE1과 SE2가 거의 같은 자리에서 나온다">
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
<text x="162" y="22" fill="var(--accent)">SE1: 빔이 들어간 자리</text>
<text x="20" y="84" font-size="11">SE2: BSE가</text><text x="20" y="98" font-size="11">나오는 넓은 영역</text>
<text x="236" y="200" font-size="11" opacity="0.8">Si에서 깊이 수 μm</text>
<text x="482" y="92" font-size="11" opacity="0.8">약 0.1 μm</text>
<text x="450" y="130" text-anchor="middle" font-size="11">SE1과 SE2가</text><text x="450" y="144" text-anchor="middle" font-size="11">거의 같은 자리</text>
</g>
</svg>
<figcaption>빨간 진한 칸이 SE1, 연한 띠가 SE2가 나오는 폭이다. 20 kV에서는 BSE가 μm 폭으로 표면에 돌아 나오며 SE2를 만들고, 이 SE2가 바탕을 흐리게 깐다. 2 kV에서는 부피 자체가 작아 SE2도 빔 근처에서만 나온다. probe가 조금 굵어져도 영상이 또렷해질 수 있는 이유다. 크기 비율은 실제와 다르다.</figcaption>
</figure>

## 대비(contrast)의 원인

영상의 밝기는 그 점에서 검출기로 들어온 신호의 양이다.

**SE: 표면의 기울기와 모서리.** 기운 면에서는 빔이 SE가 빠져나올 수 있는 얇은 층을 더 길게 지나가므로 SE가 많다(대략 1/cosθ). 모서리는 SE가 나갈 면이 둘이라 더 밝고, 구멍 바닥은 SE가 벽에 막혀 어둡다.

<figure class="fig">
<svg viewBox="0 0 640 220" style="width:min(640px,100%)" role="img" aria-label="네 경우의 SE 신호. 평평한 면은 기준, 기운 면은 더 많고, 모서리는 가장 많고, 구멍 바닥은 벽에 막혀 가장 적다. 아래 사각형의 진하기로 영상 밝기를 표시">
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
<text x="80" y="204">평평한 면</text><text x="240" y="204">기운 면</text><text x="400" y="204">모서리</text><text x="560" y="204">구멍 바닥</text>
<text x="80" y="218" font-size="11" opacity="0.8">기준</text><text x="240" y="218" font-size="11" opacity="0.8">1/cos θ로 늘어남</text><text x="400" y="218" font-size="11" opacity="0.8">빠져나갈 면이 둘</text><text x="560" y="218" font-size="11" opacity="0.8">벽에 막힘</text>
</g>
</svg>
<figcaption>빨간 선은 빔, 점선은 빠져나오는 SE다. 아래 빨간 사각형이 진할수록 그 점이 영상에서 밝다. SE가 빠져나올 수 있는 층은 표면 아래 수 nm뿐이라, 빔이 그 층을 얼마나 길게 지나가느냐와 SE가 나갈 표면이 얼마나 가까우냐가 밝기를 정한다.</figcaption>
</figure>

**BSE: 원자번호.** Z가 클수록 원자핵이 빔 전자를 크게 꺾어 되돌려 보내는 비율(η)이 커진다. 관통 전극 단면에서 Cu가 Si보다 밝은 이유다. 다만 Z가 커질수록 곡선이 눕고, BSE 밝기는 평균 원자번호만 알려 준다. 어떤 원소인지는 X선을 재는 EDS로 확인한다.

<figure class="fig">
<svg viewBox="0 0 520 270" style="width:min(520px,100%)" role="img" aria-label="가로축 원자번호 Z, 세로축 후방산란 계수 η. C 0.06, Al 0.15, Si 0.16, Cu 0.30, Sn 0.4, Au 0.50. Z가 커질수록 곡선이 완만해진다. Al과 Si는 거의 같고, Cu는 Si의 약 두 배">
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
<text x="212" y="166" font-size="11" fill="var(--accent)">Cu는 Si의 약 2배</text>
<text x="300" y="200" font-size="11" opacity="0.8">Z가 클수록 기울기가 줄어</text><text x="300" y="214" font-size="11" opacity="0.8">Z 차이 1당 대비가 작아진다</text>
<text x="52" y="174" text-anchor="end" font-size="11" opacity="0.75">0.2</text><text x="52" y="114" text-anchor="end" font-size="11" opacity="0.75">0.4</text><text x="52" y="54" text-anchor="end" font-size="11" opacity="0.75">0.6</text>
<text x="160" y="248" text-anchor="middle" font-size="11" opacity="0.75">20</text><text x="260" y="248" text-anchor="middle" font-size="11" opacity="0.75">40</text><text x="360" y="248" text-anchor="middle" font-size="11" opacity="0.75">60</text><text x="460" y="248" text-anchor="middle" font-size="11" opacity="0.75">80</text>
<text x="470" y="264" text-anchor="end" font-size="11" opacity="0.8">원자번호 Z →</text>
<text x="66" y="34" font-size="11" opacity="0.8">후방산란 계수 η</text>
</g>
</svg>
<figcaption>들어온 전자 중 다시 튀어나오는 비율 η. 값은 수직 입사 기준의 대략값이다. 가벼운 원소 쪽에서는 Z가 조금만 달라도 η가 크게 바뀌지만, 무거운 쪽으로 갈수록 곡선이 눕는다.</figcaption>
</figure>

<span class="lv">재료분석</span> **EDS의 조건.** 원소의 X선을 효율 있게 내려면 빔 에너지가 흡수단 에너지의 2배쯤은 돼야 한다. Cu Kα(흡수단 8.98 keV)는 약 20 kV가 필요하고, 그 전압에서 X선은 μm 깊이에서 나오므로 EDS의 공간 분해능도 μm 단위다.

## 측정 조건과 한계

**진공.** 공기 중에서는 전자가 기체에 부딪혀 흩어진다. 시료실에 기체를 조금 넣어 대전을 중화하는 저진공 SEM도 있지만, 영상은 덜 선명하다.

**대전.** 들어온 전자 하나당 나가는 전자 수를 σ라 하면, σ < 1일 때 음전하가, σ > 1일 때 양전하가 쌓인다. 절연체는 쌓인 전하가 빔을 휘게 해 영상이 번진다. σ가 다시 1이 되는 전압 E2(레지스트 1~2 kV, SiO₂ 약 4 kV) 근처로 전압을 낮추거나, 금·탄소를 얇게 입혀 전하를 뺀다.

<figure class="fig">
<svg viewBox="0 0 540 270" style="width:min(540px,100%)" role="img" aria-label="가로축 빔 에너지 로그, 세로축 total yield 시그마. 아주 낮은 에너지에서 1보다 작다가 E1에서 1을 넘고, 수백 eV에서 최대가 된 뒤 E2에서 다시 1 아래로 떨어진다. E1과 E2 사이는 양으로 대전되고 스스로 멈추며, E2보다 높으면 음으로 대전되어 계속 쌓인다">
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
<text x="242" y="84" text-anchor="middle" fill="var(--accent)">σ &gt; 1: 양으로 대전, 스스로 멈춤</text>
<text x="370" y="128">σ &lt; 1: 음으로 대전,</text><text x="370" y="142">전위가 크게 쌓임</text>
<text x="190" y="264" text-anchor="middle" font-size="11" opacity="0.75">100 eV</text><text x="310" y="264" text-anchor="middle" font-size="11" opacity="0.75">1 keV</text><text x="430" y="264" text-anchor="middle" font-size="11" opacity="0.75">10 keV</text>
<text x="496" y="248" text-anchor="end" font-size="11" opacity="0.8">빔 에너지 (로그) →</text>
<text x="76" y="64" font-size="11" opacity="0.8">들어온 전자 1개당 나가는 전자 σ</text>
</g>
</svg>
<figcaption>절연체의 total yield σ를 빔 에너지에 따라 그린 모식도. σ가 1보다 크면 전자가 더 많이 나가 표면이 양으로 대전되는데, 양전하가 나가려는 SE를 끌어당겨 σ를 1 쪽으로 되돌리니 대전이 스스로 멈춘다. E2보다 높으면 전자가 남아 음전하가 쌓인다. 음전위는 들어오는 전자를 감속시켜 착지 에너지를 E2 쪽으로 끌어내리므로 이쪽도 결국 멈추지만, 그때까지 표면 전위가 수백 V에서 kV까지 커져 빔이 휘고 영상이 번진다. 양대전은 수 V에서 멈춘다. E1, E2와 최댓값은 물질마다 다르다.</figcaption>
</figure>

**표면만 본다.** 빔이 시료를 통과하지 않으니 속은 잘라서 본다. 얇은 시료를 통과시켜 속을 보는 장비는 TEM이다.

**초점 깊이가 깊다.** α가 수 mrad로 작아서 초점이 어긋나도 점이 덜 번진다. 울퉁불퉁한 파단면이 전부 초점이 맞아 보이는 이유다.

## 고르는 순서

| 보려는 것 | 신호 | 가속 전압 | 근거 |
|---|---|---|---|
| 표면 모양, 얇은 층 | SE | 낮게 (1~5 kV) | 부피가 작아 SE2와 대전이 줄어듦 |
| 단면의 금속과 Si 경계 | BSE | 10~20 kV | η 차이가 Z 대비를 만듦 |
| 어떤 원소인지 | EDS | 흡수단의 2배 이상 | 공간 분해능 μm 단위 |
| 레지스트, 산화막 | SE | E2 근처 | 들어오고 나가는 전자 수를 맞춤 |

## 흔한 오해

**"분해능은 전자 파장이 정한다."** 렌즈 수차가 α를 작게 묶어 probe가 1 nm 안팎으로 굵어지고, 그 위에 시료 안 퍼짐이 더해진다. 파장은 광학현미경의 200 nm 한계를 넘는 이유까지만 설명한다.

**"가속 전압이 높을수록 선명하다."** probe는 가늘어지지만 시료 안에서 더 넓게 퍼진다. 얇은 표면 구조는 저전압에서 더 또렷할 수 있다.

**"BSE에서 밝은 곳은 무거운 원소 X다."** BSE는 평균 원자번호만 알려 주고, 표면 기울기나 결정 방위(channeling contrast)로도 밝기가 바뀐다. 원소는 EDS로 확인한다.

**"EDS로 수십 nm 박막의 조성을 잰다."** 20 kV에서 X선은 수 μm 깊이에서 나와 기판 신호가 섞인다.

## 반도체에서는

<span class="lv">반도체공정</span> **CD-SEM.** 패턴 선폭(CD)을 위에서 잰다. 레지스트가 전자에 줄어들고 대전되므로 300~800 V로 낮춰 재고, 선폭은 모서리의 SE 신호(edge effect)로 정한다.

<span class="lv">전자패키징</span> **단면 SEM.** 관통 전극이 빈틈 없이 찼는지, 범프 계면에 void가 있는지 잘라서 본다. BSE에서 Cu는 밝고 void는 검다. 기계 연마는 연한 Cu가 번져 void를 덮을 수 있어, 이온빔(CP, FIB)으로 깎은 단면을 쓴다.

## 스스로 확인

자주 헷갈리는 질문들이다. 답을 먼저 떠올린 뒤 펼쳐 본다.

<details>
<summary>1. 10 kV 전자의 파장은 0.012 nm다. 그런데 왜 SEM 분해능은 1 nm 정도에 머무는가?</summary>
<p>전자석 렌즈는 구면수차와 색수차가 커서 수렴각 α를 수 mrad로 작게 써야 한다. 그러면 회절 항 0.61λ/α만 해도 nm 단위가 되고, 수차와 전자원 크기가 더해진다. 영상에서는 그 위에 시료 안에서 퍼지는 신호가 더해진다.</p>
</details>

<details>
<summary>2. SE와 BSE는 같은 interaction volume에서 나온다. 왜 SE만 표면을 보는가?</summary>
<p>SE는 50 eV 이하의 낮은 에너지라 고체 안에서 금방 흡수된다. 표면 수 nm 안에서 생긴 것만 밖으로 나온다. BSE는 빔 에너지의 상당 부분을 가진 채 나오므로 더 깊은 곳에서도 빠져나온다.</p>
</details>

<details>
<summary>3. 관통 전극 단면 BSE 영상에서 Cu가 Si보다 밝은 이유는?</summary>
<p>후방산란 계수 η가 원자번호와 함께 커진다. Cu(Z = 29)는 약 0.30, Si(Z = 14)는 약 0.16이라 Cu가 빔 전자를 두 배쯤 많이 돌려보낸다.</p>
</details>

<details>
<summary>4. 절연체 시료를 볼 때 가속 전압을 낮추면 왜 대전이 줄어드는가?</summary>
<p>들어온 전자 하나당 나가는 전자 수 σ가 1이 되는 전압(E2)이 레지스트는 1~2 kV, 산화물은 수 kV 이상에 있다. 그 근처로 맞추면 들어오는 전자와 나가는 전자가 균형을 이뤄 전하가 거의 쌓이지 않는다. 높은 전압에서는 σ < 1이라 음전하가 쌓이고, 표면 전위가 수백 V 이상 커져 빔을 휘게 한다.</p>
</details>

<details>
<summary>5. 100 nm 두께 박막의 조성을 20 kV EDS로 재면 무엇이 문제인가?</summary>
<p>20 kV에서 X선은 Si 기준 수 μm 깊이까지 나온다. 박막 아래 기판의 X선이 함께 잡혀 조성이 틀리게 나온다. 가속 전압을 낮추되 E₀/E_c가 2 정도는 되게 맞추거나, 얇게 깎은 시료를 TEM-EDS로 잰다.</p>
</details>

<details>
<summary>6. SEM과 TEM의 가장 큰 차이는?</summary>
<p>SEM은 빔을 한 점에 모아 표면에서 나오는 신호를 점마다 센다. TEM은 수백 kV 전자를 얇은 시료에 통과시키고, 통과한 전자로 렌즈가 상을 맺는다. 시료가 얇으면 퍼짐이 줄어드는 것은 조건일 뿐이고, 원자 배열이 보이는 것은 투과한 전자파의 위상 차이를 렌즈가 상으로 바꾸기 때문이다. TEM에도 빔을 점으로 모아 훑는 STEM 모드가 있다.</p>
</details>
