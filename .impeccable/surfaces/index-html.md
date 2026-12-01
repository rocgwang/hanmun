---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: []
---

# Surface: 전고 탐지기 (index.html)

Scope: single-page tool. Mode: Operate (presented live in a 한문학강독 class on a projector; also used by typing new text).
Audience/job: presenter loads a course text, runs detection, points at which phrases came from which source; classmates read the original against the source.
Constraints: static files, file:// must work, corpus.js ~5MB loads with progress; results are candidates, never verdicts; source text side by side is the core.
Memorable moment: picking a phrase and seeing the input row and the source row line up cell by cell on 원고지, matched cells filled.

## Direction contract

THESIS: Allusion as shared cells. Every character sits in its own 원고지 cell, so a quotation is literally the same run of cells in two sheets. Refuses the plagiarism-report table of percentages and the flat highlighted paragraph.

OWN-WORLD: Korean school 원고지. Deep green cover shell (#1d4a34 family), pale green-grey ground, white sheets ruled in green with a heavier top rule; Han in Noto Serif TC one per cell, UI in Gothic A1. Marks fill whole cells: 주홍 = 직접 인용, 청 = 변형 인용, 자주 = 전고어, 연필 회색 점선 = 약한 후보. Numbers tabular.

STORY: The visitor sees the text laid on the sheet with filled cells and counts in the strip, clicks a filled run or a list item, and reads input and source rows aligned cell by cell; the caveat that results are candidates sits under the sheet.

FIRST VIEWPORT: Green top bar: title left, sample tabs, 직접 입력 and 탐지하기 right. Count strip with kind filters below. Work area: left 원고지 sheet of the text (~57%); right top the 칸 맞춤 comparison of the selected phrase (input row over source row, source name and location), right below the numbered phrase list.

FORM: candidate 1 of 7 (원고지 대조, IMPECCABLE’S PICK); seed:99b566f08a4d75da. Signature interaction: selecting a phrase outlines its cells on the sheet and aligns input and source rows cell by cell, matched cells filling left to right.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
