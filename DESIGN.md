---
name: 전고 탐지기
description: 한문 원문을 한 칸 한 글자 원고지에 앉혀, 원전과 같은 글자 칸을 맞대어 보여 주는 도구
colors:
  wongoji-cover: "#1d4a34"
  wongoji-cover-deep: "#173c2a"
  cover-ink: "#eef6f0"
  cover-mute: "#b3d1bf"
  cover-line: "#3f6d55"
  sage-ground: "#e9f0eb"
  sheet-white: "#ffffff"
  ink: "#14201a"
  mute: "#52615a"
  line: "#c9dacd"
  rule-green: "#3f9a5f"
  cell-line: "#cfe5d6"
  vermilion: "#c4321e"
  vermilion-tint: "#fbdcd4"
  vermilion-press: "#ad2a18"
  blue: "#2356a3"
  blue-tint: "#dae5f7"
  violet: "#7a3c97"
  violet-tint: "#efe0f5"
  pencil-grey: "#6f7a73"
  pencil-tint: "#eef1ef"
typography:
  title:
    fontFamily: "Gothic A1, Apple SD Gothic Neo, Malgun Gothic, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 800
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
  cell-number:
    fontFamily: "Gothic A1, Apple SD Gothic Neo, Malgun Gothic, system-ui, sans-serif"
    fontSize: "10px"
    fontWeight: 800
    lineHeight: 1
  han-cell:
    fontFamily: "Noto Serif TC, Noto Serif CJK TC, Songti TC, MingLiU, PMingLiU, Batang, serif"
    fontSize: "22px"
    fontWeight: 400
    lineHeight: 1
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
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "18px"
  xl: "20px"
  cell: "40px"
  compare-cell: "44px"
components:
  button-primary:
    backgroundColor: "{colors.vermilion}"
    textColor: "{colors.sheet-white}"
    rounded: "{rounded.sm}"
    padding: "8px 18px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.vermilion-press}"
    textColor: "{colors.sheet-white}"
  button-cover-ghost:
    backgroundColor: "{colors.wongoji-cover}"
    textColor: "{colors.cover-ink}"
    rounded: "{rounded.sm}"
    padding: "8px 18px"
    height: "44px"
  button-small:
    backgroundColor: "{colors.sheet-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "4px 12px"
    height: "36px"
  tab-selected:
    backgroundColor: "{colors.cover-ink}"
    textColor: "{colors.wongoji-cover}"
    rounded: "{rounded.sm}"
    padding: "6px 13px"
    height: "40px"
  filter-chip:
    backgroundColor: "{colors.wongoji-cover-deep}"
    textColor: "{colors.cover-ink}"
    rounded: "{rounded.sm}"
    padding: "4px 12px"
    height: "36px"
  panel:
    backgroundColor: "{colors.sheet-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
  sheet-cell:
    backgroundColor: "{colors.sheet-white}"
    textColor: "{colors.ink}"
    typography: "{typography.han-cell}"
    width: "40px"
    height: "46px"
  sheet-cell-quote:
    backgroundColor: "{colors.vermilion-tint}"
    textColor: "{colors.ink}"
    width: "40px"
    height: "46px"
  compare-cell:
    backgroundColor: "{colors.sheet-white}"
    textColor: "{colors.ink}"
    typography: "{typography.han-compare}"
    width: "44px"
    height: "46px"
  book-chip:
    backgroundColor: "{colors.sheet-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "3px 10px"
    height: "34px"
  book-chip-pressed:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.sheet-white}"
---

# Design System: 전고 탐지기

## Overview

**Creative North Star: "The Shared Cell"**

한국 학교 원고지에서 빌린 세계다. 한 칸에 한 글자가 앉으므로, 인용은 두 장의 원고지에서 같은 글자가 같은 칸 줄로 이어지는 것이 된다. 원문은 원고지 위에 펼쳐지고, 찾은 구절은 칸이 통째로 칠해진다. 고른 구절은 원문 줄과 원전 줄로 위아래에 칸을 맞춰 다시 쓴다. 일치율 퍼센트가 늘어선 표절 검사 표나, 밑줄만 그은 문단을 거부한다.

배치는 작업 도구의 문법을 따른다. 위에 초록 표지 띠(제목, 예시 탭, 동작), 그 아래 건수와 종류 필터, 왼쪽에 원문 원고지, 오른쪽에 칸 맞춤과 찾은 구절 목록. 원고지는 글꼴·색·밀도와 칸 맞춤이라는 대표 장치 하나로만 들어온다. 강의실 프로젝터가 기준이라 한문은 크게, 칸은 또렷하게, 바탕은 밝게 둔다.

**Key Characteristics:**
- 짙은 원고지 표지 초록 띠 + 옅은 회녹 바탕 + 흰 원고지 판
- 한 칸 한 글자: 굵은 초록 윗줄과 줄 밑 선, 옅은 초록 칸막이
- 찾은 구절은 칸 전체를 종류 색으로 칠하고 아래 3px 줄을 긋는다
- 칸 맞춤: 원문 줄 위, 원전 줄 아래, 같은 글자 칸만 칠함
- 모서리는 4px 이하, 그림자 없음
- 자동 대조 결과는 늘 "후보"로 표시

## Colors

표지 초록이 틀을 잡고, 원고지의 초록 괘선이 작업 면을 나누며, 네 가지 표시색이 탐지 종류 하나씩만 맡는다.

### Primary
- **Wongoji Cover Green** (#1d4a34): 원고지 묶음 표지색. 맨 위 띠 전체, 선택된 탭의 글자색.
- **Wongoji Cover Deep** (#173c2a): 건수와 필터가 있는 둘째 띠.
- **Rule Green** (#3f9a5f): 원고지의 굵은 괘선(윗줄, 줄 밑 선), 칸 맞춤 원문 줄의 윗줄, 포커스 윤곽선.
- **Cell Line** (#cfe5d6): 칸 사이 옅은 칸막이, 입력창의 줄.

### Secondary
- **Vermilion** (#c4321e / 바탕 #fbdcd4): 직접 인용. 그리고 주된 동작(탐지하기) 버튼 하나. 누를 때 #ad2a18.

### Tertiary
- **Blue** (#2356a3 / 바탕 #dae5f7): 변형 인용.
- **Violet** (#7a3c97 / 바탕 #efe0f5): 전고어(사전 항목). 인용 칸과 겹치면 칸 아래에 자주 줄을 한 겹 더 긋는다.
- **Pencil Grey** (#6f7a73 / 바탕 #eef1ef): 약한 후보. 칸 안쪽 점선 테두리.

### Neutral
- **Sage Ground** (#e9f0eb): 작업 면 바탕.
- **Sheet White** (#ffffff): 원고지 판, 칸 맞춤 판, 목록 판.
- **Ink** (#14201a): 본문 글자, 선택 윤곽선.
- **Mute** (#52615a): 보조 글자, 문장부호 칸, 줄 이름(원문/원전).
- **Line** (#c9dacd): 판 테두리와 구분선.
- **Cover Ink / Cover Mute / Cover Line** (#eef6f0 / #b3d1bf / #3f6d55): 초록 띠 위의 글자·보조 글자·테두리.

### Named Rules
**The One Meaning Rule.** 주홍·파랑·자주·연필 회색은 탐지 종류 하나씩만 뜻한다. 장식에 빌려 쓰지 않는다. 주홍의 예외는 탐지하기 버튼 하나뿐이다.

**The Light Projector Rule.** 밝은 테마 하나만 있다. 밝은 강의실에서 영사하므로 OS 다크 모드를 따라가지 않는다.

## Typography

**Han Font:** Noto Serif TC (Noto Serif CJK TC, Songti TC, MingLiU, PMingLiU, Batang 순서로 대체)
**UI Font:** Gothic A1 (400·700 자체 호스팅, 800은 700 파일로 대신)

**Character:** 한문은 원고지 칸 한가운데 앉는 명조, 한국어 조작 글자는 단단한 고딕. 숫자는 모두 고정폭 숫자(tabular-nums).

### Hierarchy
- **Title** (800, 24px, 1.15): 맨 위 띠의 도구 이름.
- **Headline** (800, 16px): 판 머리 제목(원문 제목, 칸 맞춤, 찾은 구절).
- **Body** (400, 16px, 1.6): 설명, 바닥글(78ch 안쪽).
- **Label** (700, 14px): 종류 표시, 필터, 판 머리 보조 글자.
- **Control** (400~700, 15px): 탭과 버튼 글자.
- **Caption** (400, 13px): 경고 문장, 칸 맞춤 줄 이름, 목록 오른쪽 종류, 출전 칩 건수.
- **Cell Number** (800, 10px): 구절 첫 칸 왼쪽 위 귀퉁이 번호. 종류 색.
- **Han Cell** (칸 너비의 55%, 40px 칸에서 22px): 원문 원고지 글자. 문장부호는 42%로 칸 왼쪽 아래(따옴표는 왼쪽 위)에 둔다.
- **Han Compare** (칸 너비의 52%, 44px 칸에서 23px): 칸 맞춤 글자. 일치 칸은 700.
- **Han Source** (17px, 1.95): 원전 앞뒤 문맥. 일치 글자는 700, 종류 색, 2px 밑줄.
- **Han List** (600, 19px): 찾은 구절 목록.

### Named Rules
**The One Cell One Glyph Rule.** 원문과 원전의 한자는 언제나 한 칸에 한 글자다. 칸 크기는 600px 아래에서만 줄인다(원고지 34px, 칸 맞춤 36px).

## Layout

최대 너비 1360px, 좌우 여백 max(3vw, 16px). 981px 이상에서는 두 단(원문 57 : 오른쪽 43, 간격 20px)이다. 두 단 모두 화면에 붙어 있고(sticky, top 16px, 높이 100vh − 32px) 안에서 스크롤한다. 오른쪽 단은 칸 맞춤 판(최대 64%)이 위, 찾은 구절 목록이 아래로 남은 높이를 채운다. 발표 중 한 화면 안에서 원문·대조·목록을 다 짚을 수 있게 하기 위해서다.

원고지는 `repeat(auto-fill, 40px)` 격자로 판 너비에 맞춰 칸 수가 정해지고, 줄바꿈은 다음 칸을 첫 열로 보낸다. 칸 맞춤의 열 수는 판 너비에서 계산하되(5~14칸), 맥락 칸 때문에 한두 칸만 넘어가면 맥락을 덜고 줄 길이를 고르게 나눈다.

980px 이하에서는 한 단으로 쌓고 원고지 → 칸 맞춤 → 목록 순서다. 원고지는 70vh 안에서 스크롤하고, 칸을 누르면 칸 맞춤으로 스크롤한다. 600px 이하에서는 예시 탭이 가로로 스크롤되고 동작 버튼이 너비를 나눠 갖는다. 간격 리듬은 4·8·12·18·20px.

## Elevation & Depth

그림자가 없다. 깊이는 바탕 단계(회녹 바탕 → 흰 판)와 1px 테두리, 원고지의 굵은 초록 괘선으로만 만든다. 선택 상태는 그림자가 아니라 2.5px ink 윤곽선이다.

### Named Rules
**The Flat Paper Rule.** 원고지는 종이다. 판을 띄우는 그림자, 유리, 그라데이션을 쓰지 않는다. 빗금은 "한쪽에만 있는 칸"이라는 뜻으로만 쓴다.

## Shapes

판과 원고지 칸은 각진 모서리(0px)다. 버튼, 탭, 필터, 출전 칩만 4px. 원전 데이터 밖의 출전 칩은 점선 테두리. 번호 표시는 1.5px 테두리의 각진 정사각형. 알약형은 쓰지 않는다.

## Components

### Buttons
- **Shape:** 4px, 높이 44px.
- **Primary (탐지하기):** vermilion 바탕, 흰 글자 700. 마우스를 올리면 #ad2a18.
- **Cover Ghost (직접 입력):** 투명 바탕, cover-line 테두리, 마우스를 올리면 테두리가 cover-ink.
- **Small (결과 복사):** 판 머리 36px, line 테두리, 마우스를 올리면 ink 테두리.

### Navigation (예시 탭)
- 초록 띠 위 탭 줄. 선택된 탭은 cover-ink 바탕에 초록 글자 700, 4px. 좌우 화살표 키로 이동.

### Chips
- **종류 필터:** 둘째 띠 위, cover-line 테두리 4px. 14px 견본 칸(종류 바탕색 + 밝은 종류 테두리, 약한 후보는 점선)과 건수(800, 고정폭). 꺼지면 테두리가 점선, 글자와 견본이 흐려진다.
- **출전 칩:** 찾은 구절 판 머리. 책 이름(세리프 600)과 부·건수(經 2). 누르면 ink 바탕으로 눌린 상태, 그 책의 구절만 남고 나머지는 흐려진다.

### Cards / Containers
- 흰 판, 1px line 테두리, 각진 모서리. 머리는 12px 18px 안쪽 여백에 아래 구분선. 한쪽 막대 표시는 쓰지 않는다.

### Inputs / Fields
- **원문 입력:** 원문 판 안 테두리 없는 큰 세리프(20px, 줄 간격 40px)에 cell-line 가로줄을 그은 원고지 줄 공책.
- **Focus:** 판 안쪽 2.5px rule-green 윤곽선.

### Wongoji Sheet (원문 원고지)
굵은 초록 윗줄(2px)과 줄 밑 선, 옅은 칸막이로 된 원고지. 찾은 구절은 칸 바탕을 종류 바탕색으로 칠하고 칸 아래에 종류 색 3px 줄을 긋는다. 첫 칸 귀퉁이에 번호. 첫 칸은 키보드로 갈 수 있는 버튼이다. 구절을 고르면 그 칸들에 ink 윤곽선, 다른 표시 칸은 30%로 흐려진다. Esc로 풀린다.

### Cell Compare (칸 맞춤, 대표 장치)
고른 구절을 "원문" 줄과 "원전" 줄로 위아래에 칸을 맞춰 쓴다. 같은 글자 칸만 종류 바탕색과 3px 줄로 칠한다. 한쪽에만 있는 글자의 맞은편은 빗금 칸, 바뀐 글자는 종류 색 굵은 글자, 원전 앞뒤 3칸은 흐린 맥락 글자다. 전고어는 원문 구절과 사전 원문을 두 띠로 쓰고 겹치는 글자만 칠한다. 아래에 같은 글자 칸 수, 원전 앞뒤 문맥, 관용구·약한 후보·원전 데이터 밖 경고, "같은 구절이 나오는 다른 곳"이 붙는다. 구절이 바뀌면 일치 칸이 왼쪽부터 28ms 간격으로 채워진다(0.5s, ease-out). 이것이 화면의 유일한 연출이며, 움직임 줄이기 설정에서는 생략한다.

### Notes Sections (풀이·해석·해설)
칸 맞춤 아래에 같은 모양의 구획이 차례로 붙는다: 원전 풀이 → 원문 해석 → 원문에서의 쓰임 → 출전 해설. 구획마다 위에 1px line 구분선, 굵은 14px 제목, 그 옆에 출처 꼬리표(13px, line 테두리 4px: "참고용 풀이", "강의자료 번역", "참고용 해설")를 단다. 본문은 16px, 줄 간격 1.75. 자료가 없으면 mute 색 한 문장으로 없다고 밝힌다. 새로 쓴 풀이와 강의자료 번역을 꼬리표로 늘 구분한다.

### Full Translation (전체 해석)
예시 작품에서만 원문 판 머리의 "전체 해석" 버튼이 보인다. 누르면 원고지 대신 한 대목씩 한문(세리프 19px)과 강의자료 번역(16px, 68ch 안쪽)을 위아래로 쌓는다. 대목마다 그 안에서 찾은 구절의 번호 칸을 달고, 번호를 누르면 칸 맞춤이 열린다. 고른 구절이 든 대목은 옅은 초록 바탕.

### File Open (파일 열기)
초록 띠의 보조 버튼과 화면 전체 끌어다 놓기. 끌어 오는 동안 표지 초록 반투명 막 위에 점선 테두리 상자 하나. 결과와 오류는 원문 판 머리 아래 한 줄 알림(성공은 옅은 초록, 오류는 주홍 바탕)으로 알리고, 오류 문장은 무엇이 문제인지와 어떻게 하면 되는지를 함께 말한다.

### Phrase List (찾은 구절)
번호 칸, 구절(세리프), 오른쪽 끝에 책 이름과 종류. 지금 칸 맞춤에 보이는 줄은 옅은 초록 바탕에 ink 2px 안쪽 윤곽선. 위아래 화살표로 구절을 넘긴다.

## Do's and Don'ts

### Do:
- **Do** 한자는 한 칸에 한 글자로 쓴다. 원문, 칸 맞춤, 원전 사전 띠 모두.
- **Do** 탐지 종류마다 정해진 색 하나를 원고지 칸, 번호, 목록, 칸 맞춤, 원전 문맥에 똑같이 쓴다.
- **Do** 자동 대조 결과가 "후보"라는 문장을 원문 판 아래에 늘 둔다.
- **Do** 원전 데이터 밖의 출전은 점선 테두리와 경고 문장으로 구분한다.
- **Do** 건수와 칸 수는 고정폭 숫자로 쓴다.

### Don't:
- **Don't** 일치율 퍼센트를 결과의 대표 숫자로 내세운다. 같은 글자 칸 수와 칸 맞춤이 근거다.
- **Don't** 판이나 목록 줄에 한쪽 막대 테두리를 쓴다.
- **Don't** OS 다크 모드를 따라 자동으로 어두운 테마로 바꾼다.
- **Don't** 표시색이나 빗금을 장식에 쓴다.
- **Don't** 판에 그림자나 4px보다 둥근 모서리를 쓴다.
