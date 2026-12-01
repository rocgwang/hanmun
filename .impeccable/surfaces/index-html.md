---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

# Surface: 전고 탐지기 (index.html)

Scope: single-page tool. Mode: Operate (presented live in a 한문학강독 class on a projector; also used by typing new text).
Audience/job: presenter loads a course text, runs detection, points at which source books feed which phrases; classmates read the original against the source.
Constraints: static files, file:// must work, corpus.js ~5MB loads with progress; results are candidates, never verdicts; source text side by side is the core.
Memorable moment: the lineage panel lighting up the line from a source book down to the phrase.

## Direction contract

THESIS: Allusion as descent. Sources are ancestors, quoted phrases are descendants, and the page draws the 족보 lineage between them. Refuses the plagiarism-report split view where matches are a flat list of percentages.

OWN-WORLD: 족보 printed lineage chart. 감청 cover blue shell header (#1d2a48 family), cool white work ground, black hairline lineage lines with right-angle steps, 世-row bands labelled 經·史·子·集. Han in Noto Serif TC, UI in Gothic A1. Marks: 주홍 stamp red = 직접 인용, 청록 = 변형 인용, 자주 = 전고어, grey dotted = 약한 후보.

STORY: The visitor sees which books a text draws on before reading any card, clicks a book or phrase to trace its line, reads phrase and source text side by side, and remembers every result is a candidate.

FIRST VIEWPORT: 감청 top bar: title left, sample-text tabs and 탐지 button right. Below, two work areas: left the annotated text (largest, ~55%); right the lineage panel (top: four 世 rows of source-book nodes with counts, stepped lines descending to numbered phrase stubs) above the source cards list. Counts strip under the bar.

FORM: candidate 7 of 7 (족보 계보도); seed:0e41f821154a8bd8. Signature interaction: hovering or selecting a book node highlights its lines, phrases and cards; selecting a phrase highlights its ancestor.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
