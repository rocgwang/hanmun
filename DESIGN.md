---
name: 전고 탐지기
description: 한문 원문을 한 문장씩 번역과 번갈아 펼치고, 찾은 인용을 원전과 칸으로 맞대어 보여 주는 도구
colors:
  stone: "#ffffff"
  stone-surface: "#f4f4f2"
  ink: "#26251e"
  muted: "#5a5850"
  line: "#dcdcd8"
  cell-line: "#e8e8e5"
  blueprint: "#2456d6"
  blueprint-press: "#244fbc"
  vermilion: "#a8291a"
  vermilion-tint: "#f0dbd8"
  teal: "#0e6b63"
  teal-tint: "#d6e6e4"
  rose: "#a3245a"
  rose-tint: "#efdae3"
  ochre: "#7a5000"
  ochre-tint: "#e8e1d4"
  pencil-grey: "#555c55"
  pencil-tint: "#e2e3e2"
  focus-tint: "#eef2fa"
  hover-tint: "#f4f4f2"
  selection: "#d3dcf3"
  context-ink: "#83827d"
typography:
  title:
    fontFamily: "Gothic A1, Apple SD Gothic Neo, Malgun Gothic, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Gothic A1, Apple SD Gothic Neo, Malgun Gothic, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 800
    lineHeight: 1.4
  body:
    fontFamily: "Gothic A1, Apple SD Gothic Neo, Malgun Gothic, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Gothic A1, Apple SD Gothic Neo, Malgun Gothic, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 700
    lineHeight: 1.4
  control:
    fontFamily: "Gothic A1, Apple SD Gothic Neo, Malgun Gothic, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.4
  caption:
    fontFamily: "Gothic A1, Apple SD Gothic Neo, Malgun Gothic, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.5
  mark-number:
    fontFamily: "Gothic A1, Apple SD Gothic Neo, Malgun Gothic, system-ui, sans-serif"
    fontSize: "11px"
    fontWeight: 800
    lineHeight: 1
  han-sentence:
    fontFamily: "Noto Serif TC, Noto Serif CJK TC, Songti TC, MingLiU, PMingLiU, Batang, serif"
    fontSize: "22px"
    fontWeight: 400
    lineHeight: 1.95
  han-sentence-phone:
    fontFamily: "Noto Serif TC, Noto Serif CJK TC, Songti TC, MingLiU, PMingLiU, Batang, serif"
    fontSize: "20px"
    fontWeight: 400
    lineHeight: 1.95
  han-compare:
    fontFamily: "Noto Serif TC, Noto Serif CJK TC, Songti TC, MingLiU, PMingLiU, Batang, serif"
    fontSize: "23px"
    fontWeight: 400
    lineHeight: 1
  han-source:
    fontFamily: "Noto Serif TC, Noto Serif CJK TC, Songti TC, MingLiU, PMingLiU, Batang, serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.95
  han-list:
    fontFamily: "Noto Serif TC, Noto Serif CJK TC, Songti TC, MingLiU, PMingLiU, Batang, serif"
    fontSize: "19px"
    fontWeight: 600
    lineHeight: 1.4
rounded:
  none: "0px"
  sm: "4px"
  md: "6px"
  lg: "8px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  xxl: "32px"
  compare-cell: "44px"
components:
  button-primary:
    backgroundColor: "{colors.blueprint}"
    textColor: "#ffffff"
    rounded: "{rounded.sm}"
    padding: "8px 24px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.blueprint-press}"
    textColor: "#ffffff"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "8px 24px"
    height: "44px"
  button-small:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "4px 16px"
    height: "44px"
  tab-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.stone}"
    rounded: "{rounded.pill}"
    padding: "8px 12px"
    height: "44px"
  filter-chip:
    backgroundColor: "{colors.stone}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "4px 12px"
    height: "44px"
  panel:
    backgroundColor: "{colors.stone}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
  reading-sentence:
    backgroundColor: "{colors.stone}"
    textColor: "{colors.ink}"
    typography: "{typography.han-sentence}"
    padding: "12px 12px 14px"
  reading-mark-quote:
    backgroundColor: "{colors.vermilion-tint}"
    textColor: "{colors.ink}"
  compare-cell:
    backgroundColor: "{colors.stone}"
    textColor: "{colors.ink}"
    typography: "{typography.han-compare}"
    width: "44px"
    height: "46px"
  book-chip:
    backgroundColor: "{colors.stone}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "3px 10px"
    height: "34px"
  book-chip-pressed:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.stone}"
---

# Design System: 전고 탐지기

## Overview

> **2026-12-01 개편: taste-skill 적용.** `.claude/skills/design-taste-frontend`(Leonxlnx/taste-skill 2.5.1)의 시스템 규칙을 작업 화면에 맞는 만큼 들였다. 팔레트는 스킬의 `start.mjs deal`이 고른 **stone-blueprint**(돌 바탕, 먹 글자, 청사진 파랑 강조 하나), 반경 sharp(4/6/8), 간격 4·8·12·16·24·32·48, 44px 누를 자리, 버튼의 hover(1px 오름)·press(1px 내려감, .985) 반응과 150/120/90ms 시간, 보라 금지. 랜딩페이지용 규칙(한 화면 한 섹션, 히어로·사진·연출, 고정 머리띠, 글자 뒤 색칠 금지)은 두 판 대조 화면과 맞지 않아 들이지 않았다. 스킬의 글꼴 조합은 한글·한자가 없어 Gothic A1 + Noto Serif TC를 그대로 쓴다. 원고지 초록 표지 띠는 없어졌고, 원고지는 칸 맞춤과 문장 사이 괘선으로만 남는다.


**Creative North Star: "The Shared Cell"**

한국 학교 원고지에서 빌린 세계다. 한 칸에 한 글자가 앉으므로, 인용은 원문과 원전에서 같은 글자가 같은 칸 줄로 이어지는 것이 된다. 원문 판은 읽기가 먼저라 한문 한 문장 아래에 그 번역 한 문장을 두는 대역(對譯)으로 펼치고, 찾은 구절은 글자 바탕을 종류 색으로 칠한다. 고른 구절은 칸 맞춤에서 원문 줄과 원전 줄로 위아래에 칸을 맞춰 다시 쓴다. 일치율 퍼센트가 늘어선 표절 검사 표나, 밑줄만 그은 문단을 거부한다.

배치는 작업 도구의 문법을 따른다. 위에 초록 표지 띠(제목, 예시 탭, 동작), 그 아래 건수와 종류 필터, 왼쪽에 한문·번역 대역 원문, 오른쪽에 칸 맞춤과 찾은 구절 목록. 원고지는 글꼴·색·밀도와 칸 맞춤이라는 대표 장치 하나로만 들어온다. 강의실 프로젝터가 기준이라 한문은 크게, 칸은 또렷하게, 바탕은 밝게 둔다.

**Key Characteristics:**
- 돌색 무채 바탕(화면의 90% 이상) + 1px 먹 괘선, 강조색은 청사진 파랑 하나(탐지하기·포커스)
- 원문 판: 한문 한 문장(세리프 22px) 아래 번역 한 문장(16px), 문장 사이 옅은 초록 선
- 찾은 구절은 글자 바탕을 종류 색으로 칠하고 아래 3px 줄을 긋는다
- 칸 맞춤: 원문 줄 위, 원전 줄 아래, 같은 글자 칸만 칠함
- 모서리 sharp: 판 8px, 칸·입력 4px, 탭·출전 칩은 알약형. 그림자 없음
- 자동 대조 결과는 늘 "후보"로 표시

## Colors

화면은 돌색 무채색이 거의 전부이고, 색은 두 가지 일만 한다: 청사진 파랑은 동작(탐지하기 하나, 포커스 고리, 입력칸 포커스), 다섯 표시색은 탐지 종류 하나씩.

### Primary
- **Blueprint** (#2456d6, 누를 때 #244fbc, 글자 흰색 6.2:1): 채운 버튼은 탐지하기 하나. 포커스 고리 2px, 입력칸 포커스 테두리와 3px 옅은 고리.

### 표시색 (탐지 종류)
돌 바탕 위 글자 대비 4.5:1 이상으로 맞췄다. 바탕 칠은 흰색에 17%를 섞은 옅은 색.
- **Vermilion** (#a8291a / 바탕 #f0dbd8): 직접 인용.
- **Teal** (#0e6b63 / 바탕 #d6e6e4): 변형 인용. (파랑은 동작 색이라 옮겼다)
- **Rose** (#a3245a / 바탕 #efdae3): 전고어. 스킬의 보라 금지 규칙에 따라 자주에서 장밋빛으로 옮겼다. 인용 표시와 겹치면 그 아래에 줄을 한 겹 더 긋는다.
- **Ochre** (#7a5000 / 바탕 #e8e1d4): 어순 바뀜(원전 대조와 두 원문 맞대기 모두). 분포 띠 막대 높이 62%.
- **Pencil Grey** (#555c55 / 바탕 #e2e3e2): 약한 후보. 점선 밑줄.

### Neutral
- **Stone Surface** (#f4f4f2): 작업 면 바탕, 판정 줄 바탕.
- **Stone** (#ffffff): 머리띠, 판, 칸 맞춤 칸. 스킬이 준 #dfdedb는 화면·프로젝터에서 어두워 흰색까지 밝혔다(2026-12-02).
- **Ink** (#26251e, 판 위 15.4:1): 본문 글자, 선택된 탭·출전 칩 바탕, 버튼 테두리, 원문 판 첫 괘선.
- **Muted** (#5a5850, 판 위 7.1:1): 번역 문장, 줄 이름, 건수 설명. 라벨과 보조 글에만.
- **Line / Cell Line** (#dcdcd8 / #e8e8e5): 판 테두리, 구분선, 칸막이.
- **Focus Tint / Hover Tint** (#eef2fa / #f4f4f2): 칸 맞춤에 보이는 문장, 목록 줄 hover.

### Named Rules
**The One Meaning Rule.** 다섯 표시색은 탐지 종류 하나씩만 뜻한다. 장식에 빌려 쓰지 않는다. 파랑은 동작만 뜻한다.

**The Data Colour Exception.** taste-skill은 글자 뒤 색칠을 금하지만, 이 도구에서 종류 색칠은 장식이 아니라 대조 결과 그 자체라서 남긴다. 그 밖의 글자에는 색을 쓰지 않는다.

**The Light Projector Rule.** 밝은 테마 하나만 있다. 밝은 강의실에서 영사하므로 OS 다크 모드를 따라가지 않는다.

## Typography

**Han Font:** Noto Serif TC (Noto Serif CJK TC, Songti TC, MingLiU, PMingLiU, Batang 순서로 대체)
**UI Font:** Gothic A1 (400·700 자체 호스팅, 800은 700 파일로 대신)

**Character:** 한문은 판본처럼 크고 넉넉한 명조, 번역은 그 아래 한 단계 작은 고딕, 한국어 조작 글자는 단단한 고딕. 숫자는 모두 고정폭 숫자(tabular-nums).

### Hierarchy
- **Title** (800, 24px, 1.15): 맨 위 띠의 도구 이름.
- **Headline** (800, 16px): 판 머리 제목(원문 제목, 칸 맞춤, 찾은 구절).
- **Body** (400, 16px, 1.6): 설명, 바닥글(78ch 안쪽).
- **Label** (700, 14px): 종류 표시, 필터, 판 머리 보조 글자.
- **Control** (400~700, 15px): 탭과 버튼 글자.
- **Caption** (400, 13px): 경고 문장, 칸 맞춤 줄 이름, 목록 오른쪽 종류, 출전 칩 건수.
- **Mark Number** (800, 11px): 찾은 구절 앞에 위첨자로 붙는 번호. 종류 색.
- **Han Sentence** (400, 22px, 1.95. 600px 아래 20px): 원문 판의 한문 문장.
- **Translation Sentence** (400, 16px, 1.7, mute 색, 68ch 안쪽): 한문 문장 아래 강의자료 번역. 고른 문장에서는 ink 색.
- **Han Compare** (칸 너비의 52%, 44px 칸에서 23px): 칸 맞춤 글자. 일치 칸은 700.
- **Han Source** (17px, 1.95): 원전 앞뒤 문맥. 일치 글자는 700, 종류 색, 2px 밑줄.
- **Han List** (600, 19px): 찾은 구절 목록.

### Named Rules
**The Sentence Pair Rule.** 원문 판에서는 한문 한 문장 바로 아래에 그 번역 한 문장을 둔다. 강의자료 대목의 한문과 번역 문장 수가 같을 때만 한 문장씩 짝짓고, 다르면 대목째로 둔다. 번역이 없는 글은 한문 한 문장씩 줄을 나눈다. 칸 맞춤에서는 한자가 언제나 한 칸에 한 글자다.

## Layout

최대 너비 1360px, 좌우 여백 max(3vw, 16px). 981px 이상에서는 두 단(원문 57 : 오른쪽 43, 간격 20px)이다. 두 단 모두 화면에 붙어 있고(sticky, top 16px, 높이 100vh − 32px) 안에서 스크롤한다. 오른쪽 단은 칸 맞춤 판(최대 64%)이 위, 찾은 구절 목록이 아래로 남은 높이를 채운다. 발표 중 한 화면 안에서 원문·대조·목록을 다 짚을 수 있게 하기 위해서다.

원문 판은 가운데 780px 안쪽에 문장을 쌓는다. 칸 맞춤의 열 수는 판 너비에서 계산하되(5~14칸), 맥락 칸 때문에 한두 칸만 넘어가면 맥락을 덜고 줄 길이를 고르게 나눈다.

980px 이하에서는 한 단으로 쌓고 원문 → 칸 맞춤 → 목록 순서다. 원문 판은 70vh 안에서 스크롤하고, 구절을 누르면 칸 맞춤으로 스크롤한다. 600px 이하에서는 예시 탭이 가로로 스크롤되고 동작 버튼이 너비를 나눠 갖는다. 간격 리듬은 4·8·12·18·20px.

## Elevation & Depth

그림자가 없다. 깊이는 바탕 단계(회녹 바탕 → 흰 판)와 1px 테두리, 초록 괘선으로만 만든다. 선택 상태는 그림자가 아니라 2.5px ink 윤곽선이다.

### Named Rules
**The Flat Paper Rule.** 원고지는 종이다. 판을 띄우는 그림자, 유리, 그라데이션을 쓰지 않는다. 점선 칸은 "한쪽에만 있는 글자"라는 뜻으로만 쓴다.

## Shapes

taste-skill `data-radius="sharp"`: 판 8px(`--r-lg`), 판정 줄 6px(`--r-md`), 입력·필터·버튼 4px(`--r-sm`, `--r-btn`). 예시 탭과 출전 칩은 알약형(999px). 칸 맞춤 칸은 각진 모서리. 원전 데이터 밖의 출전 칩은 점선 테두리. 번호 표시는 1.5px 테두리의 각진 정사각형.

## Components

### Buttons
- **Shape:** 4px, 높이 44px, 글자 16px 500, 좌우 24px. 줄바꿈하지 않는다.
- **Primary (탐지하기):** 청사진 파랑 바탕, 흰 글자 700. 마우스를 올리면 #244fbc로 짙어지고 1px 오른다.
- **Secondary (직접 입력, 파일 열기, 두 원문 맞대기, 결과 복사, 보고서 표):** 투명 바탕, 1px 먹 테두리. 마우스를 올리면 6% 먹을 깔고 1px 오른다.
- **누름:** 모든 버튼·칩·판정 단추가 1px 내려가고 .985로 줄어든다(90ms). hover는 150ms 들어가고 120ms 나온다, cubic-bezier(.2,.8,.2,1). 움직임은 transform만.
- **휴대폰:** 머리 버튼은 두 칸 격자, 탐지하기가 맨 위에 꽉 찬 너비.

### Navigation (예시 탭)
- 머리띠 안 탭 줄(44px). 쉬는 탭은 muted 글자 500, hover에 옅은 바탕. 선택된 탭은 먹 알약 위에 돌색 글자 700(taste-skill의 탭 표시). 좌우 화살표 키로 이동.

### Chips
- **종류 필터:** 머리띠 둘째 줄, line 테두리 4px, 44px. 14px 견본 칸(종류 바탕색 + 종류 색 테두리, 약한 후보는 점선)과 건수(800, 고정폭). hover에 먹 테두리. 꺼지면 테두리가 점선, 글자와 견본이 흐려진다.
- **출전 칩:** 찾은 구절 판 머리, 알약형 44px. 책 이름(세리프 600)과 부·건수(經 2, 13px). 누르면 ink 바탕으로 눌린 상태, 그 책의 구절만 남고 나머지는 흐려진다.

### Cards / Containers
- 흰 판, 1px line 테두리, 각진 모서리. 머리는 12px 18px 안쪽 여백에 아래 구분선. 한쪽 막대 표시는 쓰지 않는다.

### Inputs / Fields
- **원문 입력:** 원문 판 안 테두리 없는 큰 세리프(20px, 줄 간격 40px)에 cell-line 가로줄을 그은 원고지 줄 공책.
- **Focus:** 판 안쪽 2.5px rule-green 윤곽선.

### Reading View (원문 판: 한문·번역 대역)
한문 한 문장(Han Sentence)과 그 아래 번역 한 문장(Translation Sentence)이 한 묶음이고, 묶음 사이는 1px cell-line 선, 같은 대목 안에서 이어지는 문장은 선 없이 붙인다. 찾은 구절은 글자 바탕을 종류 바탕색으로 칠하고 아래에 종류 색 3px 줄을 긋는다(줄이 넘어가도 끊기지 않게 box-decoration-break: clone). 구절 앞에 위첨자 번호, 구절 첫 조각은 키보드로 갈 수 있는 버튼이다. 구절을 고르면 그 글자에 ink 윤곽선, 다른 표시는 30%로 흐려지고, 그 구절이 든 문장 묶음 전체가 옅은 초록(#e6f1ea)으로 칠해진다. Esc로 풀린다. 판 머리의 "번역" 토글(눌린 상태는 ink 바탕)로 번역을 숨기면 한문 문장만 남는다.

### Distribution Strip (인용 분포 띠)
원문 판 머리 바로 아래에 작품 전체를 가로 한 줄로 놓는다(높이 44px, 아래 2px rule-green 기준선, 가운데 1px cell-line 눈금). 찾은 구절마다 막대를 세우는데, 막대의 왼쪽 위치와 너비는 작품 안에서 구절이 차지하는 한자 위치에 비례한다(최소 5px). 높이와 색은 종류를 나타낸다: 직접 인용 100% 주홍, 변형 인용 74% 파랑, 전고어 50% 자주, 약한 후보 28% 연필 회색(pencil-edge). 띠 아래 양 끝에는 "처음"과 "끝 · N자"를 단다. 막대는 버튼이다. 누르면 그 구절을 골라 칸 맞춤 카드를 맨 위로 열고(휴대폰에서는 카드까지 스크롤), 원문 판과 목록도 그 구절로 옮긴다. 같은 막대를 다시 누르면 풀린다. 고른 막대에는 ink 윤곽선을 두르고, 나머지는 30%로 흐려진다.

### Cell Compare (칸 맞춤, 대표 장치)
고른 구절을 "원문" 줄과 "원전" 줄로 위아래에 칸을 맞춰 쓴다. 같은 글자 칸만 종류 바탕색과 3px 줄로 칠한다. 한쪽에만 있는 글자의 맞은편은 점선 칸(빈 칸 안쪽 1.5px pencil 점선), 바뀐 글자는 종류 색 굵은 글자, 원전 앞뒤 3칸은 흐린 맥락 글자다. 전고어는 원문 구절과 사전 원문을 두 띠로 쓰고 겹치는 글자만 칠한다. 아래에 같은 글자 칸 수, 원전 앞뒤 문맥, 관용구·약한 후보·원전 데이터 밖 경고, "같은 구절이 나오는 다른 곳"이 붙는다. 변형 인용 카드에는 같은 글자·빠진 글자·바뀐 글자 칸 수와 세 표시의 범례를 붙인다. 구절이 바뀌면 일치 칸이 왼쪽부터 28ms 간격으로 채워진다(0.5s, ease-out). 이것이 화면의 유일한 연출이며, 움직임 줄이기 설정에서는 생략한다.

### Notes Sections (원전·원문 대역과 해설)
칸 맞춤 아래에 같은 모양의 구획이 차례로 붙는다: 원전 → 원문 → 원문에서의 쓰임 → 출전. 구획마다 위에 1px line 구분선, 굵은 14px 제목, 그 옆에 출처 꼬리표(13px, line 테두리 4px: "참고용 풀이", "강의자료 번역", "참고용 해설")를 단다. 원전과 원문은 원문 판과 같은 대역 문법이다: 한문 한 문장(세리프 19px, 1.9) 바로 아래 풀이·번역 한 문장(15px, mute). 한문과 풀이의 문장 수가 같을 때만 한 문장씩 짝짓고, 다르면 한문 전체 아래 풀이 전체. 한문 안에서 원문과 같은 글자는 종류 바탕색에 2px 밑줄과 700 굵기로 칠한다. 원문 구획의 한문 줄은 원문 판에서 칠한 문장과 같은 옅은 초록(focus-tint) 띠라서 두 판이 같은 문장을 가리킨다. 원전 앞뒤 문맥은 "원전 앞뒤 더 보기"로 접어 둔다. 풀이가 없는 구절은 원전 문맥을 대역 자리에 두고 없다는 문장을 단다. 출전 구획은 편 해설을 먼저, 책 해설을 14px mute로 그 아래에 둔다. 새로 쓴 풀이와 강의자료 번역을 꼬리표로 늘 구분한다.


### File Open (파일 열기)
머리띠의 보조 버튼과 화면 전체 끌어다 놓기. 끌어 오는 동안 먹 반투명 막 위에 점선 테두리 상자 하나. 결과와 오류는 원문 판 머리 아래 한 줄 알림(성공은 옅은 파랑 회색, 오류는 주홍 바탕)으로 알리고, 오류 문장은 무엇이 문제인지와 어떻게 하면 되는지를 함께 말한다.

### Verdict Row (판정 기록)
칸 맞춤 카드 맨 위, hover-tint 바탕에 line 테두리 한 줄. 굵은 "판정" 뒤에 인정·기각·보류 세 버튼(누르면 ink로 채움, 다시 누르면 풀림)과 근거 입력칸. 기계가 찾은 후보를 사람이 판정한다는 두 단계 방법을 화면에 드러내는 장치다. 목록에는 작은 꼬리표로 판정을 단다: 인정은 ink 테두리, 기각은 mute 취소선, 보류는 mute 점선 테두리.

### Pair View (두 원문 맞대기)
원전 대조 대신 두 원문을 맞대는 화면. 맨 위 판에 가·나 고르기와 자카드 유사도, 그 아래 두 원문 판을 좌우로(980px 이하에서는 위아래로), 맨 아래 "함께 쓴 말" 표. 같은 말은 파랑, 어순 바뀜은 황토색으로 칠하고, 같은 말이 같은 번호를 양쪽에 단다. 표의 줄이나 칠한 말을 누르면 양쪽 원문에서 그 말만 남기고 흐려진다. 이 화면에서는 종류 필터를 숨긴다.

### Phrase List (찾은 구절)
번호 칸, 구절(세리프), 오른쪽 끝에 책 이름과 종류(판정했으면 판정 꼬리표). 지금 칸 맞춤에 보이는 줄은 옅은 초록 바탕에 ink 2px 안쪽 윤곽선. 위아래 화살표로 구절을 넘긴다.

## Do's and Don'ts

### Do:
- **Do** 한자는 한 칸에 한 글자로 쓴다. 원문, 칸 맞춤, 원전 사전 띠 모두.
- **Do** 탐지 종류마다 정해진 색 하나를 원문 표시, 번호, 목록, 칸 맞춤, 원전 문맥에 똑같이 쓴다.
- **Do** 자동 대조 결과가 "후보"라는 문장을 원문 판 아래에 늘 둔다.
- **Do** 원전 데이터 밖의 출전은 점선 테두리와 경고 문장으로 구분한다.
- **Do** 건수와 칸 수는 고정폭 숫자로 쓴다.

### Don't:
- **Don't** 일치율 퍼센트를 결과의 대표 숫자로 내세운다. 같은 글자 칸 수와 칸 맞춤이 근거다.
- **Don't** 판이나 목록 줄에 한쪽 막대 테두리를 쓴다.
- **Don't** OS 다크 모드를 따라 자동으로 어두운 테마로 바꾼다.
- **Don't** 표시색이나 빗금을 장식에 쓴다.
- **Don't** 판에 그림자를 쓰거나 8px보다 둥근 모서리를 쓴다(탭·칩의 알약형은 예외).
- **Don't** 보라·라벤더를 쓴다(taste-skill 규칙).
- **Don't** 스크롤에 맞춰 판이나 줄이 나타나게 한다. 움직이는 것은 hover·press 반응과 칸 맞춤의 채움 하나뿐이다.
