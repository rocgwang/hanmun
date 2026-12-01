/* 전고 탐지기: 원전 코퍼스와 입력문 사이의 텍스트 재사용(직접·변형 인용)과 전고어를 찾는다.
   브라우저와 node 양쪽에서 쓴다. */
(function (root) {
  'use strict';

  // ---------- 전고어 사전 ----------
  // 데이터는 lexicon.js에 있다. 브라우저는 window.LEXICON을, node는 require로 읽는다.
  let LEXICON = [];
  if (typeof module !== 'undefined' && module.exports) { try { LEXICON = require('./lexicon.js'); } catch (e) { LEXICON = []; } }
  else if (root.LEXICON) LEXICON = root.LEXICON;
  function setLexicon(l) { LEXICON = l || []; api.LEXICON = LEXICON; }

  // ---------- 정규화 ----------
  let VAR = {};
  function setVariants(v) { VAR = v || {}; }
  const HOLE = '〓'; // 코퍼스·입력에서 비교할 수 없는 글자(확장 B, 사용자 정의 영역)

  function isHan(cp) {
    return (cp >= 0x3400 && cp <= 0x9FFF) || (cp >= 0xF900 && cp <= 0xFAFF) || (cp >= 0x20000 && cp <= 0x2FFFF) || (cp >= 0xE000 && cp <= 0xF8FF);
  }

  // 원문 → {s: 정규화 문자열(한 글자 = 한 UTF-16 단위), map: 원문 위치 배열}
  function normalize(text) {
    const out = [], map = [];
    for (let i = 0; i < text.length; i++) {
      let cp = text.codePointAt(i);
      const w = cp > 0xFFFF ? 2 : 1;
      if (isHan(cp)) {
        let ch = String.fromCodePoint(cp);
        if (cp > 0xFFFF || (cp >= 0xE000 && cp <= 0xF8FF)) ch = HOLE;
        else ch = VAR[ch] || ch;
        out.push(ch); map.push(i);
      }
      i += w - 1;
    }
    return { s: out.join(''), map };
  }

  // ---------- 코퍼스 준비 ----------
  // docs: [{b, g, sec:[{s, t}]}]
  function prepareCorpus(docs) {
    const parts = [], secs = [];
    let total = 0;
    for (const d of docs) for (const sc of d.sec) total += sc.t.length + 1;
    const map = new Int32Array(total);
    const secOf = new Int32Array(total);
    let pos = 0;
    docs.forEach((d, bi) => d.sec.forEach((sc) => {
      const n = normalize(sc.t);
      const si = secs.length;
      secs.push({ book: d.b, group: d.g, title: sc.s, text: sc.t, start: pos, len: n.s.length });
      for (let k = 0; k < n.s.length; k++) { map[pos + k] = n.map[k]; secOf[pos + k] = si; }
      parts.push(n.s, '|');
      secOf[pos + n.s.length] = si; map[pos + n.s.length] = -1;
      pos += n.s.length + 1;
    }));
    return { s: parts.join(''), map, secOf, secs, books: docs.map((d) => d.b) };
  }

  // ---------- 탐지 ----------
  const K = 4;          // 씨앗 길이
  const MAXF = 80;      // 이보다 자주 나오는 4글자는 씨앗으로 쓰지 않음(관용구)
  const GAP = 6;        // 변형 인용에서 허용하는 빈틈(글자 수)
  const MAXR = 12;      // 어순 바뀐 4글자가 원전에 이보다 자주 나오면 흔한 말로 보고 뺀다

  function detect(corpus, inputText, opt) {
    opt = opt || {};
    const inp = normalize(inputText);
    const I = inp.s, C = corpus.s, N = C.length;
    const res = { input: inp, quotes: [], lex: [], reorder: [] };
    if (I.length < K) return res;

    // 1) 입력 4-gram 목록
    const grams = new Map();
    for (let i = 0; i + K <= I.length; i++) {
      const g = I.substr(i, K);
      if (g.indexOf(HOLE) >= 0) continue;
      let a = grams.get(g); if (!a) grams.set(g, a = []); a.push(i);
    }
    // 1-1) 어순 바뀜 후보: 입력 ABCD의 두 글자 덩이를 맞바꾼 CDAB (文物禮樂 ↔ 禮樂文物)
    const swaps = new Map();
    if (opt.reorder !== false) for (const [g, ips] of grams) {
      const w = g.slice(2) + g.slice(0, 2);
      if (w === g || grams.has(w) || contentCount(g) < K || CAL.test(g)) continue;
      swaps.set(w, ips);
    }
    const swapHits = new Map();
    // 2) 코퍼스 훑기: 빈도 세고 위치 모으기
    const freq = new Map(), hitsBy = new Map();
    for (let c = 0; c + K <= N; c++) {
      const g = C.substr(c, K);
      if (swaps.has(g)) { let h = swapHits.get(g); if (!h) swapHits.set(g, h = []); h.push(c); }
      if (!grams.has(g)) continue;
      const f = (freq.get(g) || 0) + 1; freq.set(g, f);
      if (f <= MAXF) { let h = hitsBy.get(g); if (!h) hitsBy.set(g, h = []); h.push(c); }
      else hitsBy.delete(g);
    }
    // 3) 씨앗을 양쪽으로 늘려 정확 일치 구간 만들기
    const segs = [], seen = new Set();
    for (const [g, cs] of hitsBy) {
      if ((freq.get(g) || 0) > MAXF) continue;
      for (const ip of grams.get(g)) for (const cp of cs) {
        const key = (cp - ip) + ':' + ip;
        if (seen.has(key)) continue;
        let a = ip, b = cp;
        while (a > 0 && b > 0 && I[a - 1] === C[b - 1] && I[a - 1] !== HOLE && C[b - 1] !== '|') { a--; b--; }
        let e = ip + K, f = cp + K;
        while (e < I.length && f < N && I[e] === C[f] && I[e] !== HOLE && C[f] !== '|') { e++; f++; }
        for (let x = a; x < e; x++) seen.add((cp - ip) + ':' + x);
        segs.push({ i0: a, i1: e, c0: b, c1: f, sec: corpus.secOf[b] });
      }
    }
    // 각 구간의 희소도: 그 구간 안 4-gram 중 가장 드문 것의 코퍼스 빈도
    for (const s of segs) {
      let m = Infinity;
      for (let x = s.i0; x + K <= s.i1; x++) { const f = freq.get(I.substr(x, K)); if (f !== undefined && f < m) m = f; }
      s.rare = m;
    }
    // 4) 같은 편 안에서 가까운 구간끼리 이어 변형 인용 만들기
    segs.sort((p, q) => p.sec - q.sec || p.c0 - q.c0);
    const chains = [];
    let open = [];
    for (const s of segs) {
      open = open.filter((ch) => ch.sec === s.sec && s.c0 - ch.c1 <= GAP);
      let best = null;
      for (const ch of open) {
        const di = s.i0 - ch.i1, dc = s.c0 - ch.c1;
        if (di >= -1 && di <= GAP && dc >= -1 && dc <= GAP && s.i0 > ch.i0) { if (!best || ch.len > best.len) best = ch; }
      }
      if (best) {
        best.parts.push(s); best.i1 = Math.max(best.i1, s.i1); best.c1 = Math.max(best.c1, s.c1);
        best.len += s.i1 - Math.max(s.i0, best.lastI1); best.lastI1 = s.i1; best.rare = Math.min(best.rare, s.rare);
      } else {
        const ch = { sec: s.sec, i0: s.i0, i1: s.i1, c0: s.c0, c1: s.c1, len: s.i1 - s.i0, lastI1: s.i1, rare: s.rare, parts: [s] };
        chains.push(ch); open.push(ch);
      }
    }
    // 5) 거르기: 6자 이상 일치, 5자이면서 드묾(≤20), 4자이면서 아주 드묾(≤3)
    const kept = chains.filter((ch) => ch.len >= 6 || (ch.len === 5 && ch.rare <= 20) || (ch.len === 4 && ch.rare <= 3));
    // 6) 입력 위치로 묶기
    kept.sort((p, q) => p.i0 - q.i0 || q.len - p.len);
    const groups = [];
    for (const ch of kept) {
      const g = groups.length && groups[groups.length - 1];
      if (g && ch.i0 < g.i1 - 1) { g.cands.push(ch); g.i1 = Math.max(g.i1, ch.i1); }
      else groups.push({ i0: ch.i0, i1: ch.i1, cands: [ch] });
    }
    for (const g of groups) {
      // 같은 편에서 겹치는 후보는 긴 것 하나만
      g.cands.sort((p, q) => q.len - p.len || p.rare - q.rare);
      const bySec = new Map();
      for (const ch of g.cands) if (!bySec.has(ch.sec)) bySec.set(ch.sec, ch);
      g.cands = [...bySec.values()].sort((p, q) => q.len - p.len || bookRank(corpus, p) - bookRank(corpus, q));
      g.best = g.cands[0];
      const b = g.best;
      g.kind = b.parts.length === 1 && (b.c1 - b.c0) === (b.i1 - b.i0) ? 'exact' : 'variant';
      g.common = g.cands.length >= 6; // 여러 곳에 흔히 나오는 구절
      const matched = b.parts.map((p) => I.slice(p.i0, p.i1)).join('');
      g.strong = b.len >= 6 || contentCount(matched) >= 3;
    }
    res.quotes = groups;

    // 7) 전고어 사전
    for (const L of LEXICON) {
      const re = new RegExp(L.pat, 'g');
      let m;
      while ((m = re.exec(I))) {
        res.lex.push({ i0: m.index, i1: m.index + m[0].length, entry: L });
        if (m[0].length === 0) re.lastIndex++;
      }
    }
    res.lex.sort((p, q) => p.i0 - q.i0);

    // 8) 어순 바뀐 인용: 원전에 CDAB가 드물게(≤ MAXR) 나오고, 그 자리가 이미 인용으로 잡히지 않았을 때
    const covered = (i0, i1) => groups.some((g) => g.i0 <= i0 && g.i1 >= i1);
    for (const [w, cs] of swapHits) {
      if (cs.length > MAXR) continue;
      for (const ip of swaps.get(w)) {
        if (covered(ip, ip + K)) continue;
        const cands = cs.map((c) => ({ sec: corpus.secOf[c], c0: c, c1: c + K, i0: ip, i1: ip + K, len: K, rare: cs.length, parts: [{ i0: ip, i1: ip + K, c0: c, c1: c + K }] }))
          .sort((p, q) => bookRank(corpus, p) - bookRank(corpus, q) || p.c0 - q.c0);
        res.reorder.push({ i0: ip, i1: ip + K, src: w, freq: cs.length, cands, best: cands[0] });
      }
    }
    res.reorder.sort((p, q) => p.i0 - q.i0);
    return res;
  }

  // 허사·대명사·흔한 동사: 4~5자 일치가 이 글자들로만 되어 있으면 '약한 후보'로 내린다
  const FUNC = new Set('之乎者也而以於于其所不無有為曰則亦皆可得故夫此是矣焉哉與自若非未必將然已又且乃即雖因如兮爾吾我余子彼諸莫乃斯或惟唯蓋凡及今乎邪耶歟也見謂云之一'.split(''));
  // 날짜(干支·숫자+年月日)는 어순을 바꿔도 뜻이 같아 전고가 아니다
  const CAL = /[甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥]|[一二三四五六七八九十廿百正閏][年月日]|[年月日][一二三四五六七八九十]/;
  function contentCount(str) { let n = 0; for (const ch of str) if (!FUNC.has(ch)) n++; return n; }
  const ORDER = ['經', '史', '子', '集'];
  function bookRank(corpus, ch) { return ORDER.indexOf(corpus.secs[ch.sec].group); }

  // ---------- 입력문 대 입력문: 두 원문이 함께 쓴 말 ----------
  // 두 글이 같은 어휘로 주고받는지 본다(최만리 상소의 風土·文物禮樂 ↔ 정인지 서의 風土·禮樂文物).
  // 원전 대조와 달리 2글자 겹침도 센다. 흔한 2글자는 opt.corpus가 있으면 원전 빈도로 거른다.
  // 반환: { a, b, shared: [{ai0, ai1, bs:[b 시작 위치들], len, kind:'same'|'reorder', text, alt}], jaccard }
  const MAX2 = 400; // 2글자 겹침이 원전에 이보다 자주 나오면 흔한 말로 보고 뺀다
  function compareTexts(textA, textB, opt) {
    opt = opt || {};
    const na = normalize(textA), nb = normalize(textB), A = na.s, B = nb.s;
    const res = { a: na, b: nb, shared: [], jaccard: 0 };
    if (A.length < 2 || B.length < 2) return res;
    const posB = new Map();
    for (let j = 0; j + 2 <= B.length; j++) { const g = B.substr(j, 2); if (g.indexOf(HOLE) >= 0) continue; let a = posB.get(g); if (!a) posB.set(g, a = []); a.push(j); }
    // 씨앗(2글자) → 양쪽으로 늘린 최장 일치
    const segs = [], seen = new Set();
    for (let i = 0; i + 2 <= A.length; i++) {
      const js = posB.get(A.substr(i, 2)); if (!js) continue;
      for (const j of js) {
        if (seen.has((j - i) + ':' + i)) continue;
        let a = i, b = j; while (a > 0 && b > 0 && A[a - 1] === B[b - 1] && A[a - 1] !== HOLE) { a--; b--; }
        let e = i + 2, f = j + 2; while (e < A.length && f < B.length && A[e] === B[f] && A[e] !== HOLE) { e++; f++; }
        for (let x = a; x < e; x++) seen.add((j - i) + ':' + x);
        segs.push({ ai0: a, ai1: e, bi0: b, len: e - a });
      }
    }
    const freq2 = opt.corpus ? countIn(opt.corpus.s, segs.filter((g) => g.len === 2).map((g) => A.substr(g.ai0, 2)), 2) : null;
    const keep = (g) => {
      const t = A.substr(g.ai0, g.len);
      if (g.len >= 3) return contentCount(t) >= 2;
      return contentCount(t) === 2 && !CAL.test(t) && (!freq2 || (freq2.get(t) || 0) <= MAX2);
    };
    const byA = new Map();
    for (const g of segs) {
      if (!keep(g)) continue;
      const k = g.ai0 + ':' + g.ai1; let x = byA.get(k);
      if (!x) byA.set(k, x = { ai0: g.ai0, ai1: g.ai1, bs: [], len: g.len, kind: 'same', text: A.substr(g.ai0, g.len) });
      x.bs.push(g.bi0);
    }
    // 더 긴 일치 안에 들어간 짧은 일치는 뺀다
    let list = [...byA.values()].sort((p, q) => q.len - p.len);
    const out = [];
    for (const x of list) if (!out.some((y) => y.ai0 <= x.ai0 && y.ai1 >= x.ai1 && x.bs.every((b) => y.bs.some((c) => c <= b && c + y.len >= b + x.len)))) out.push(x);
    // 어순 바뀜: A의 ABCD가 B에 CDAB로
    const posB4 = new Map();
    for (let j = 0; j + 4 <= B.length; j++) { const g = B.substr(j, 4); let a = posB4.get(g); if (!a) posB4.set(g, a = []); a.push(j); }
    for (let i = 0; i + 4 <= A.length; i++) {
      const g = A.substr(i, 4), w = g.slice(2) + g.slice(0, 2);
      if (w === g || contentCount(g) < 4 || CAL.test(g) || g.indexOf(HOLE) >= 0) continue;
      const js = posB4.get(w); if (!js) continue;
      out.push({ ai0: i, ai1: i + 4, bs: js, len: 4, kind: 'reorder', text: g, alt: w });
    }
    // 어순 바뀜 안에 든 2글자 일치(文物, 禮樂)는 따로 세지 않는다
    const ro = out.filter((x) => x.kind === 'reorder');
    for (let k = out.length - 1; k >= 0; k--) {
      const x = out[k];
      if (x.kind === 'same' && ro.some((y) => y.ai0 <= x.ai0 && y.ai1 >= x.ai1 && x.bs.every((b) => y.bs.some((c) => c <= b && c + 4 >= b + x.len)))) out.splice(k, 1);
    }
    out.sort((p, q) => p.ai0 - q.ai0 || q.len - p.len);
    res.shared = out;
    // 내용어 2글자 집합의 자카드 유사도: 두 글이 어휘를 얼마나 함께 쓰는지
    const bg = (S) => { const t = new Set(); for (let i = 0; i + 2 <= S.length; i++) { const g = S.substr(i, 2); if (contentCount(g) === 2 && g.indexOf(HOLE) < 0) t.add(g); } return t; };
    const sa = bg(A), sb = bg(B); let inter = 0; for (const g of sa) if (sb.has(g)) inter++;
    res.jaccard = sa.size + sb.size ? inter / (sa.size + sb.size - inter) : 0;
    return res;
  }
  // 문자열 s 안에서 길이 k인 말들이 몇 번 나오는지
  function countIn(s, words, k) {
    const want = new Set(words), m = new Map();
    if (!want.size) return m;
    for (let c = 0; c + k <= s.length; c++) { const g = s.substr(c, k); if (want.has(g)) m.set(g, (m.get(g) || 0) + 1); }
    return m;
  }

  // 원전 쪽 맥락: 원문 문자열 조각과 강조 구간
  function sourceContext(corpus, ch, pad) {
    pad = pad || 28;
    const sec = corpus.secs[ch.sec];
    const o0 = corpus.map[ch.c0], o1 = corpus.map[ch.c1 - 1] + 1;
    const marks = ch.parts.map((p) => [corpus.map[p.c0], corpus.map[p.c1 - 1] + 1]);
    const a = Math.max(0, o0 - pad), b = Math.min(sec.text.length, o1 + pad);
    return { sec, a, b, o0, o1, marks };
  }

  const api = { LEXICON, setVariants, setLexicon, normalize, prepareCorpus, detect, compareTexts, sourceContext, contentCount };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Allusion = api;
})(typeof self !== 'undefined' ? self : this);
