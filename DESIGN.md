---
name: 전고 탐지기
description: 한문 원문의 인용과 전고를 원전과 대조해 족보처럼 이어 보여 주는 도구
colors:
  gamcheong-shell: "#1c2846"
  shell-ink: "#eef1f8"
  shell-mute: "#aab4cd"
  shell-line: "#33416a"
  cool-ground: "#eff1f5"
  panel-white: "#ffffff"
  ink: "#141a27"
  mute: "#566076"
  line: "#d6dae4"
  band-alt: "#e6e9f0"
  stamp-red: "#c8371b"
  stamp-red-tint: "#fbe3dc"
  stamp-red-button: "#bf3519"
  celadon-teal: "#0c766f"
  celadon-teal-tint: "#d6efec"
  plum: "#7a3590"
  plum-tint: "#f1e2f6"
  weak-grey: "#848b9c"
typography:
  title:
    fontFamily: "Gothic A1, Apple SD Gothic Neo, Malgun Gothic, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 800
    lineHeight: 1.1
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
  han-text:
    fontFamily: "Noto Serif TC, Noto Serif CJK TC, Songti TC, MingLiU, PMingLiU, Batang, serif"
    fontSize: "21px"
    fontWeight: 400
    lineHeight: 2.2
  han-source:
    fontFamily: "Noto Serif TC, Noto Serif CJK TC, Songti TC, MingLiU, PMingLiU, Batang, serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.95
  han-node:
    fontFamily: "Noto Serif TC, Noto Serif CJK TC, Songti TC, MingLiU, PMingLiU, Batang, serif"
    fontSize: "20px"
    fontWeight: 400
    lineHeight: 1
rounded:
  hair: "2px"
  sm: "6px"
  md: "8px"
  lg: "10px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "20px"
components:
  button-primary:
    backgroundColor: "{colors.stamp-red-button}"
    textColor: "{colors.panel-white}"
    rounded: "{rounded.md}"
    padding: "8px 18px"
    height: "44px"
  button-shell-ghost:
    backgroundColor: "{colors.gamcheong-shell}"
    textColor: "{colors.shell-ink}"
    rounded: "{rounded.md}"
    padding: "8px 18px"
    height: "44px"
  tab-selected:
    backgroundColor: "{colors.shell-ink}"
    textColor: "{colors.gamcheong-shell}"
    rounded: "{rounded.sm}"
    padding: "6px 12px"
    height: "40px"
  filter-chip:
    backgroundColor: "{colors.gamcheong-shell}"
    textColor: "{colors.shell-ink}"
    rounded: "{rounded.pill}"
    padding: "4px 12px"
    height: "36px"
  panel:
    backgroundColor: "{colors.panel-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
  lineage-node:
    backgroundColor: "{colors.panel-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.hair}"
    height: "40px"
  lineage-stub:
    backgroundColor: "{colors.panel-white}"
    textColor: "{colors.stamp-red}"
    rounded: "{rounded.hair}"
    size: "32px"
---

# Design System: 전고 탐지기

## Overview

**Creative North Star: "The Printed Register"**

족보(族譜)의 인쇄 계보도에서 빌린 세계다. 출전이 되는 책은 조상, 원문에 들어온 구절은 후손으로 보고, 그 사이를 먹선의 직각 계단으로 잇는다. 작업 도구로서의 배치(위 띠, 왼쪽 원문, 오른쪽 계보와 쪽지)는 익숙한 도구의 문법을 따르고, 세계는 글꼴·색·밀도와 계보도라는 대표 장치 하나로만 들어온다.

감청 표지색 띠가 화면을 묶고, 작업 면은 차가운 흰 바탕이다. 한문은 명조 계열 세리프로 크고 넉넉하게, 설명과 조작은 고딕으로 작게 둔다. 강의실 프로젝터에서 뒷자리까지 읽히는 크기가 기준이다.

**Key Characteristics:**
- 감청 표지 띠 + 차가운 흰 작업 면, 밝은 테마가 기본
- 經·史·子·集 世 띠 위에 책이 놓이고 먹선 계단이 구절 번호로 내려오는 계보도
- 네 가지 표시색: 주홍(직접 인용), 청록(변형 인용), 자주(전고어), 회색 점선(약한 후보)
- 한문은 큰 세리프, 조작은 고딕
- 자동 대조 결과는 늘 "후보"로 표시

## Colors

한 가지 깊은 표지색이 틀을 잡고, 네 가지 표시색이 각각 한 가지 뜻만 맡는다.

### Primary
- **Gamcheong Cover Blue** (gamcheong-shell): 족보 표지의 감청. 맨 위 띠 전체, 탭 선택의 글자색.

### Secondary
- **Seal Stamp Red** (stamp-red / stamp-red-tint): 직접 인용. 원문 밑줄과 옅은 바탕, 계보도 번호 칸, 쪽지 표시.
- **Seal Stamp Red Button** (stamp-red-button): 주된 동작(탐지하기) 버튼. 흰 글자와의 대비를 위해 한 단계 깊다.

### Tertiary
- **Celadon Teal** (celadon-teal / celadon-teal-tint): 변형 인용.
- **Plum** (plum / plum-tint): 전고어(사전 항목). 원문에서는 이중 밑줄.
- **Weak Grey** (weak-grey): 약한 후보. 점선 밑줄.

### Neutral
- **Cool Ground** (cool-ground): 작업 면 바탕, 世 띠의 홀수 줄.
- **Band Alt** (band-alt): 世 띠의 짝수 줄.
- **Panel White** (panel-white): 원문·계보·쪽지 판.
- **Ink** (ink): 본문 글자와 계보 먹선.
- **Mute** (mute): 보조 글자, 世 띠 글자.
- **Line** (line): 판 테두리와 구분선.
- **Shell Ink / Shell Mute / Shell Line**: 감청 띠 위의 글자·보조 글자·테두리.

### Named Rules
**The One Meaning Rule.** 주홍·청록·자주·회색은 탐지 종류 하나씩만 뜻한다. 장식이나 강조에 빌려 쓰지 않는다. 주홍의 예외는 주된 동작 버튼 하나뿐이다.

**The Light Projector Rule.** 기본은 밝은 테마다. 어두운 테마는 `data-theme="dark"`로 명시할 때만 켠다. 발표자 노트북이 다크 모드여도 화면이 남색으로 바뀌지 않게 한다.

## Typography

**Han Font:** Noto Serif TC (Noto Serif CJK TC, Songti TC, MingLiU, PMingLiU, Batang 순서로 대체)
**UI Font:** Gothic A1 (400·700 자체 호스팅, 800은 700 파일로 대신)

**Character:** 한문은 판본의 명조처럼 크고 차분하게, 한국어 조작 글자는 단단한 고딕으로 짧게.

### Hierarchy
- **Title** (800, 24px, 1.1): 맨 위 띠의 도구 이름.
- **Headline** (800, 16px): 판 머리 제목(원문 제목, 인용 계보).
- **Body** (400, 16px, 1.6): 설명, 쪽지 메모. 바닥글은 78ch 안쪽.
- **Label** (700, 14px): 쪽지의 종류 표시, 필터 칩, 출전 책 이름.
- **Han Text** (400, 21px, 2.2): 원문 본문. 600px 아래에서 19px.
- **Han Source** (400, 17px, 1.95): 쪽지의 원전 원문. 일치한 글자는 700에 같은 색 밑줄.
- **Han Node** (20px): 계보도의 책 이름. 칸이 좁으면 칸 너비에 맞춰 줄이되 13px 아래로 내리지 않는다.

### Named Rules
**The Back Row Rule.** 계보도의 책 이름은 1440px 화면에서 20px, 번호는 15px 아래로 내려가지 않는다. 강의실 뒷자리 기준이다.

## Layout

최대 너비 1320px, 좌우 여백 max(3vw, 16px). 981px 이상에서는 두 단(원문 1.05fr : 출전 1fr, 간격 20px)이다. 원문 판은 화면 높이에 맞춰 붙어 있고(sticky, top 16px) 안에서 스크롤한다. 오른쪽 단은 계보 판이 위에 붙어 있고 쪽지가 그 아래로 지나간다. 계보 판 위 16px 틈은 바탕색으로 가린다.

980px 이하에서는 한 단으로 쌓고 순서는 계보 → 원문 → 쪽지다. 600px 이하에서는 예시 탭이 가로로 스크롤되고 동작 버튼이 너비를 나눠 갖는다. 계보도는 판보다 넓어지면 가로 스크롤한다. 간격 리듬은 4·8·12·20px.

## Elevation & Depth

평평한 판이 기본이다. 깊이는 테두리(1px line)와 바탕 단계(cool-ground → panel-white)로 만든다. 그림자는 붙어 있는 계보 판에 하나만 쓴다. 쪽지가 그 아래로 지나간다는 것을 알리는 용도다.

### Shadow Vocabulary
- **Sticky Lift** (`0 8px 16px -10px rgb(20 26 39 / .35)`): 붙어 있는 계보 판 아래쪽. 위쪽 틈을 가리는 바탕색 그림자와 함께 쓴다.

## Shapes

판은 10px 둥근 모서리, 버튼은 8px, 탭은 6px, 칩은 알약형이다. 계보도 안의 책 칸과 번호 칸만 2px로 거의 각지게 두어 인쇄된 족보의 이름 칸처럼 보이게 한다. 원전 데이터 밖의 책은 점선 테두리다. 쪽지 번호도 각진 테두리 칸이다.

## Components

### Buttons
- **Shape:** 8px, 높이 44px.
- **Primary (탐지하기):** stamp-red-button 바탕, 흰 글자 700. 마우스를 올리면 조금 밝아진다.
- **Shell Ghost (직접 입력):** 투명 바탕, shell-line 테두리, 마우스를 올리면 테두리가 shell-ink.
- **Small (결과 복사):** 판 위 36px, line 테두리.

### Chips (종류 필터)
- **Style:** 알약형, shell-line 테두리, 색 견본 10px과 개수(숫자 700, 고정폭 숫자).
- **State:** 꺼지면 테두리가 점선이 되고 글자와 견본이 흐려진다.

### Cards / Containers (출전 쪽지)
- **Corner Style:** 10px.
- **Border:** 1px line 전체 테두리. 한쪽 막대 표시는 쓰지 않는다.
- **Internal Padding:** 14px 16px.
- **Anatomy:** 각진 번호 칸 + 종류 표시 + 원문 구절(세리프 20px), 그 아래 "출전 / 원전" 두 줄 대조.
- **State:** 선택되면 ink 테두리 2겹, 계보 초점 중 관계없는 쪽지는 흐려진다.

### Inputs / Fields
- **Style:** 원문 판 안의 테두리 없는 큰 세리프 입력창(19px, 2.0).
- **Focus:** 판 안쪽 2px 주홍 윤곽선.

### Navigation (예시 탭)
- **Style:** shell-line 테두리 안의 탭 묶음. 선택된 탭은 shell-ink 바탕에 감청 글자 700. 좌우 화살표 키로 이동한다.

### Lineage Chart (인용 계보도)
經·史·子·集 世 띠를 줄마다 번갈아 칠하고, 각 책은 제 줄에 놓인다. 책 칸에서 먹선(1.75px)이 내려와 책마다 12px씩 다른 높이의 가로선으로 펼쳐지고, 구절 번호 칸(32px, 종류 색 테두리)으로 떨어진다. 책이나 번호를 누르면 이어진 선(3px), 원문 표시, 쪽지만 남고 나머지는 18%로 흐려진다. Esc로 풀린다. 처음 그릴 때 선이 한 번 그어지는 움직임(0.9s, ease-out)이 유일한 연출이며, 움직임 줄이기 설정에서는 생략한다.

## Do's and Don'ts

### Do:
- **Do** 탐지 종류마다 정해진 한 가지 색과 밑줄 모양(실선 바탕, 이중 밑줄, 점선)을 원문·계보·쪽지에 똑같이 쓴다.
- **Do** 원전 원문에서 일치한 글자를 굵게 하고 같은 색 밑줄을 긋는다.
- **Do** 자동 대조 결과가 "후보"라는 문장을 원문 판 아래에 늘 둔다.
- **Do** 원전 데이터 밖의 출전은 점선 테두리와 경고 문장으로 구분한다.

### Don't:
- **Don't** 쪽지나 판에 한쪽 막대 테두리를 쓴다.
- **Don't** OS 다크 모드를 따라 자동으로 어두운 테마로 바꾼다.
- **Don't** 1440px 화면에서 계보도의 책 이름을 20px 아래로 줄인다. 이름이 길면 짧은 표기(左傳, 詩經)를 쓴다.
- **Don't** 표시색을 장식에 쓴다.
