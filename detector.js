/* 전고 탐지기: 원전 코퍼스와 입력문 사이의 텍스트 재사용(직접·변형 인용)과 전고어를 찾는다.
   브라우저와 node 양쪽에서 쓴다. */
(function (root) {
  'use strict';

  // ---------- 전고어 사전: 글자 그대로 일치하지 않아 n-gram으로는 잡기 어려운 짧은 전고 ----------
  // pat: 정규화된 입력문에 거는 정규식 (이체자는 대표자로: 為 虛 真 既 遊 …)
  // inCorpus: 출전 원문이 코퍼스에 있어 직접 확인 가능한지
  const LEXICON = [
    { id: 'xuzhou', book: '莊子', pat: '虛[舟船]', label: '虛舟 (빈 배)', src: '莊子 · 山木 / 列御寇',
      quote: '方舟而濟於河，有虛船來觸舟，雖有惼心之人不怒。(山木) ／ 汎若不繫之舟，虛而遨遊者也。(列御寇)',
      note: '빈 배는 부딪쳐도 아무도 화내지 않는다는 비유. 마음을 비워 세상과 다투지 않는 삶을 뜻한다.', inCorpus: true },
    { id: 'zaozao', book: '禮記', pat: '慥慥', label: '慥慥 (착실함)', src: '禮記 · 中庸',
      quote: '言顧行，行顧言，君子胡不慥慥爾。',
      note: '말은 행동을 돌아보고 행동은 말을 돌아보는 군자의 착실한 모습.', inCorpus: true },
    { id: 'chongzhao', book: '詩經(毛詩)', pat: '崇朝', label: '崇朝 (아침나절)', src: '詩經 · 衛風 · 河廣',
      quote: '誰謂宋遠？曾不崇朝。',
      note: '아침이 다 가기 전, 아주 짧은 시간. 정인지 서의 「智者不崇朝而會」가 이 말을 쓴다.', inCorpus: true },
    { id: 'juyu', book: '楚辭', pat: '鉏鋙|[枘柄][鑿]|鑿[枘柄]', label: '鉏鋙·枘鑿 (어긋남)', src: '楚辭 · 宋玉 九辯',
      quote: '圜鑿而方枘兮，吾固知其鉏鋙而難入。',
      note: '둥근 구멍에 네모난 자루를 끼우듯 서로 맞지 않음. 정인지 서는 우리말을 한자로 적는 어려움에 빗댔다.', inCorpus: true },
    { id: 'tianzong', book: '論語', pat: '天縱', label: '天縱 (하늘이 내림)', src: '論語 · 子罕',
      quote: '固天縱之將聖，又多能也。',
      note: '하늘이 마음껏 내려 준 성인. 임금을 성인으로 기리는 데 쓴다.', inCorpus: true },
    { id: 'tongwen', book: '禮記', pat: '同文同軌|車同軌|書同文|同軌', label: '同文同軌 (문물 통일)', src: '禮記 · 中庸',
      quote: '今天下車同軌，書同文，行同倫。',
      note: '천하가 같은 수레바퀴 폭과 같은 문자를 쓴다. 최만리 상소는 중화의 문물을 따라야 할 근거로 끌어왔다.', inCorpus: true },
    { id: 'bazhen', book: '周禮', pat: '八珍', label: '八珍 (여덟 진미)', src: '周禮 · 天官 · 食醫',
      quote: '食醫掌和王之六食、六飲、六膳、百羞、百醬、八珍之齊。',
      note: '임금에게 올리는 여덟 가지 진귀한 음식. 조리법은 『예기』 「내칙」에 나온다고 본다(정현 주).', inCorpus: true },
    { id: 'tumen', book: '文選', pat: '屠門', label: '屠門大嚼 (푸줏간 앞에서 씹기)', src: '文選 · 曹植 〈與吳季重書〉',
      quote: '過屠門而大嚼，雖不得肉，貴且快意。',
      note: '고기를 못 먹어도 푸줏간 앞에서 씹는 시늉으로 만족한다. 허균 『도문대작』의 제목이 여기서 왔다.', inCorpus: true },
    { id: 'fengsheng', book: '晉書', pat: '風聲鶴唳', label: '風聲鶴唳 (바람 소리, 학 울음)', src: '晉書 · 謝玄傳',
      quote: '聞風聲鶴唳，皆以為王師已至。',
      note: '패잔병이 바람 소리와 학 울음에도 적군인 줄 알고 놀랐다는 고사. 정인지 서는 겁먹음이라는 원뜻을 버리고 "세상의 온갖 소리"라는 뜻으로 바꿔 썼다.', inCorpus: false },
    { id: 'zulong', book: '史記', pat: '祖龍', label: '祖龍 (진시황)', src: '史記 · 秦始皇本紀',
      quote: '今年祖龍死。',
      note: '진시황을 가리키는 말. 조의제문에서 천하를 피로 물들인 폭군으로 나온다.', inCorpus: true },
    { id: 'sida', book: '老子(道德真經)', pat: '四大', label: '四大 (도·하늘·땅·임금)', src: '老子 · 25장',
      quote: '故道大，天大，地大，王亦大。域中有四大，而王居其一焉。',
      note: '도·하늘·땅·임금 네 가지 큰 것. 조의제문의 「尊四大與五常」에서 임금의 존엄을 뜻한다.', inCorpus: true },
    { id: 'wanglou', book: '史記', pat: '網漏', label: '網漏 (법망이 샘)', src: '史記 · 酷吏列傳',
      quote: '網漏於吞舟之魚，而吏治烝烝，不至於姦。',
      note: '그물이 배를 삼킬 만한 큰 고기도 빠뜨릴 만큼 성김. 법망을 빠져나가는 것.', inCorpus: true },
    { id: 'jizi', book: '史記', pat: '箕子', label: '箕子 (기자)', src: '史記 · 宋微子世家',
      quote: '武王乃封箕子於朝鮮而不臣也。',
      note: '주 무왕이 기자를 조선에 봉했다는 기록. 조선이 중화의 문물을 이었다는 근거로 자주 쓰였다.', inCorpus: true },
    { id: 'pianzhou', book: '史記', pat: '扁舟', label: '扁舟 (작은 배)', src: '史記 · 貨殖列傳',
      quote: '乃乘扁舟浮於江湖，變名易姓。',
      note: '범려가 공을 이룬 뒤 작은 배를 타고 강호로 떠났다는 고사. 벼슬을 떠난 은일의 상징.', inCorpus: true },
    { id: 'zuisui', book: '春秋左傳', pat: '聊.{0,2}卒歲|卒歲.{0,2}優[遊游]|優[遊游].{0,3}卒歲', label: '優游卒歲 (한가로이 한 해를 마침)', src: '春秋左傳 · 襄公 21년 (逸詩 인용)',
      quote: '詩曰：優哉遊哉，聊以卒歲。',
      note: '『좌전』이 인용한 시구. 『문선』의 반악 〈추흥부〉 등에도 그대로 다시 쓰였다. 글자 순서를 바꿔 쓰면 n-gram 일치로는 잡히지 않는다.', inCorpus: true },
    { id: 'changhen', book: '白居易', pat: '天長地久.{0,2}恨|恨.{0,4}天長地久', label: '天長地久 + 恨', src: '白居易 〈長恨歌〉',
      quote: '天長地久有時盡，此恨綿綿無絕期。',
      note: '"하늘과 땅은 길고 오래도 다할 때가 있지만 이 한은 끝이 없다." 「天長地久」만이면 『노자』 7장이지만, 恨과 함께 쓰이면 〈장한가〉 쪽이다.', inCorpus: false },
    { id: 'ziyang', book: '주희(인물)', pat: '紫陽', label: '紫陽 (주희)', src: '인물 별칭',
      quote: '朱熹의 호. 『資治通鑑綱目』의 엄정한 필법(春秋筆法)을 함께 떠올리게 한다.',
      note: '조의제문의 「循紫陽之老筆」은 주희의 강목 필법을 따른다는 뜻.', inCorpus: false },
  ];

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

  function detect(corpus, inputText, opt) {
    opt = opt || {};
    const inp = normalize(inputText);
    const I = inp.s, C = corpus.s, N = C.length;
    const res = { input: inp, quotes: [], lex: [] };
    if (I.length < K) return res;

    // 1) 입력 4-gram 목록
    const grams = new Map();
    for (let i = 0; i + K <= I.length; i++) {
      const g = I.substr(i, K);
      if (g.indexOf(HOLE) >= 0) continue;
      let a = grams.get(g); if (!a) grams.set(g, a = []); a.push(i);
    }
    // 2) 코퍼스 훑기: 빈도 세고 위치 모으기
    const freq = new Map(), hitsBy = new Map();
    for (let c = 0; c + K <= N; c++) {
      const g = C.substr(c, K);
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
    return res;
  }

  // 허사·대명사·흔한 동사: 4~5자 일치가 이 글자들로만 되어 있으면 '약한 후보'로 내린다
  const FUNC = new Set('之乎者也而以於于其所不無有為曰則亦皆可得故夫此是矣焉哉與自若非未必將然已又且乃即雖因如兮爾吾我余子彼諸莫乃斯或惟唯蓋凡及今乎邪耶歟也見謂云之一'.split(''));
  function contentCount(str) { let n = 0; for (const ch of str) if (!FUNC.has(ch)) n++; return n; }
  const ORDER = ['經', '史', '子', '集'];
  function bookRank(corpus, ch) { return ORDER.indexOf(corpus.secs[ch.sec].group); }

  // 원전 쪽 맥락: 원문 문자열 조각과 강조 구간
  function sourceContext(corpus, ch, pad) {
    pad = pad || 28;
    const sec = corpus.secs[ch.sec];
    const o0 = corpus.map[ch.c0], o1 = corpus.map[ch.c1 - 1] + 1;
    const marks = ch.parts.map((p) => [corpus.map[p.c0], corpus.map[p.c1 - 1] + 1]);
    const a = Math.max(0, o0 - pad), b = Math.min(sec.text.length, o1 + pad);
    return { sec, a, b, o0, o1, marks };
  }

  const api = { LEXICON, setVariants, normalize, prepareCorpus, detect, sourceContext };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Allusion = api;
})(typeof self !== 'undefined' ? self : this);
