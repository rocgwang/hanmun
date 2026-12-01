/* 단정문 테스트: node --test tools/  (또는 node tools/test.js)
   보고서에서 원문 대조로 확인한 사례가 탐지 결과에 그대로 나오는지, 경계 조건에서 깨지지 않는지 본다. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const R = (f) => path.join(__dirname, '..', f);
const A = require(R('detector.js'));
const LEXICON = require(R('lexicon.js'));

const load = (f) => { const w = {}; new Function('window', fs.readFileSync(R(f), 'utf8'))(w); return w; };
A.setVariants(load('variants.js').VARIANTS);
const SAMPLES = load('samples.js').SAMPLES;
const S = Object.fromEntries(SAMPLES.map((s) => [s.id, s]));
let C = null;
const corpus = () => C || (C = A.prepareCorpus(load('corpus.js').CORPUS));
const phrase = (r, x) => r.input.s.slice(x.i0, x.i1);
const kindOf = (g) => (!g.strong ? 'weak' : g.kind);

test('이체자를 대표자로 맞춘다', () => {
  assert.equal(A.normalize('爲眞虗, 旣而').s, '為真虛既而');
});

test('씨앗(4자)보다 짧은 입력과 빈 입력', () => {
  for (const t of ['', '學而', '學而時', 'abc 가나다']) {
    const r = A.detect(corpus(), t);
    assert.deepEqual([r.quotes.length, r.reorder.length], [0, 0], t);
  }
});

test('비교할 수 없는 글자(〓)를 건너 일치를 늘리지 않는다', () => {
  const t = '學而時習之不亦說乎', hole = '學而時習\u{20000}之不亦說乎';
  assert.equal(A.normalize(hole).s, '學而時習〓之不亦說乎');
  const r = A.detect(corpus(), hole), at = r.input.s.indexOf('〓');
  // 정확 일치 조각은 〓를 넘지 않는다. 앞뒤 조각을 변형 인용으로 잇는 것은 괜찮다.
  for (const g of r.quotes) for (const p of g.best.parts) assert.ok(p.i1 <= at || p.i0 > at, `조각이 〓를 넘음: ${phrase(r, p)}`);
  assert.ok(A.detect(corpus(), t).quotes.some((g) => g.i1 - g.i0 >= 9), '〓 없이는 9자 전체가 이어져야 함');
});

test('최만리 상소: 「用夏變夷」 변형 인용이 『맹자』 滕文公上으로 이어진다', () => {
  const r = A.detect(corpus(), S.choi.text);
  const g = r.quotes.find((x) => phrase(r, x).includes('用夏變夷'));
  assert.ok(g, '用夏變夷 구절을 못 찾음');
  const sec = corpus().secs[g.best.sec];
  assert.equal(kindOf(g), 'variant');
  assert.equal(sec.book, '孟子');
  assert.equal(sec.title, '滕文公上');
  assert.ok(g.best.len >= 11, `일치 ${g.best.len}자`);
});

test('최만리 상소: 「同文同軌」·「箕子」는 전고어 사전으로 잡힌다', () => {
  const ids = A.detect(corpus(), S.choi.text).lex.map((l) => l.entry.id);
  assert.ok(ids.includes('tongwen'));
  assert.ok(ids.includes('jizi'));
});

test('허사뿐인 짧은 일치는 약한 후보로 내린다', () => {
  const r = A.detect(corpus(), S.choi.text);
  const g = r.quotes.find((x) => phrase(r, x) === '而自同於');
  assert.ok(g, '而自同於 후보가 없음');
  assert.equal(kindOf(g), 'weak');
  for (const x of r.quotes.filter((q) => !q.strong)) assert.ok(x.best.len < 6);
});

test('조의제문: 「因忽不見」은 약한 후보에 섞여 있다(보고서 5장)', () => {
  const r = A.detect(corpus(), S.joui.text);
  const g = r.quotes.find((x) => phrase(r, x).includes('因忽不見') || '因忽不見'.includes(phrase(r, x)));
  assert.ok(g, '因忽不見 후보가 없음');
  assert.equal(kindOf(g), 'weak');
});

test('어순 바뀐 인용: 刑政禮樂 → 『禮記』 樂記의 禮樂刑政', () => {
  const r = A.detect(corpus(), '故先王以刑政禮樂治天下');
  assert.equal(r.reorder.length, 1);
  const o = r.reorder[0];
  assert.equal(o.src, '禮樂刑政');
  assert.equal(corpus().secs[o.best.sec].book, '禮記');
  assert.equal(corpus().secs[o.best.sec].title, '樂記');
});

test('어순 바뀜은 날짜·허사 섞인 말을 잡지 않는다', () => {
  for (const t of ['丁酉十月', '辛亥四月', '之道小人', '遂行不顧'])
    assert.equal(A.detect(corpus(), t).reorder.length, 0, t);
  for (const s of SAMPLES) assert.equal(A.detect(corpus(), s.text).reorder.length, 0, s.label);
});

test('두 원문 맞대기: 정인지 서가 최만리 상소의 어휘로 받아친다(보고서 6.3)', () => {
  const r = A.compareTexts(S.choi.text, S.jeong.text, { corpus: corpus() });
  const same = new Set(r.shared.filter((x) => x.kind === 'same').map((x) => x.text));
  for (const w of ['風土', '方言', '倣古']) assert.ok(same.has(w), w);
  const ro = r.shared.filter((x) => x.kind === 'reorder');
  assert.deepEqual(ro.map((x) => [x.text, x.alt]), [['文物禮樂', '禮樂文物']]);
  assert.ok(!same.has('文物') && !same.has('禮樂'), '어순 바뀜 안의 두 글자를 따로 세면 안 됨');
  assert.ok(r.jaccard > 0 && r.jaccard < 1);
  assert.equal(A.compareTexts(S.choi.text, '').shared.length, 0);
});

test('판본 이문: 不崇朝 → 不終朝로 바꾸면 「崇朝」 전고어가 사라진다', () => {
  const t = S.jeong.text, alt = S.jeong.readings.reduce((x, r) => x.split(r.at).join(r.alt), t);
  const ids = (x) => A.detect(corpus(), x).lex.map((l) => l.entry.id);
  assert.ok(ids(t).includes('chongzhao'));
  assert.ok(!ids(alt).includes('chongzhao'));
});

test('전고어 사전 형식과 madeFrom', () => {
  assert.equal(LEXICON.length, 17);
  const keys = ['id', 'book', 'pat', 'label', 'src', 'quote', 'note', 'inCorpus', 'madeFrom'];
  for (const L of LEXICON) {
    for (const k of keys) assert.ok(k in L, `${L.id}: ${k} 없음`);
    assert.doesNotThrow(() => new RegExp(L.pat));
    for (const id of L.madeFrom) {
      assert.ok(S[id], `${L.id}: 없는 예시 ${id}`);
      assert.match(A.normalize(S[id].text).s, new RegExp(L.pat), `${L.id}가 ${id}에서 안 잡힘`);
    }
  }
});

test('예시 원문: 저본 필드와 이문 위치', () => {
  for (const s of SAMPLES) {
    assert.ok(s.base, `${s.id}: base 없음`);
    for (const r of s.readings || []) assert.ok(s.text.includes(r.at), `${s.id}: ${r.at}가 원문에 없음`);
  }
});

test('corpus.js가 원천 기록의 체크섬과 같다', () => {
  const man = JSON.parse(fs.readFileSync(R('tools/corpus_sources.json'), 'utf8'));
  const sha = crypto.createHash('sha256').update(fs.readFileSync(R('corpus.js'))).digest('hex');
  assert.equal(sha, man.sha256);
  assert.ok(man.sources.every((x) => /^[0-9a-f]{40}$/.test(x.commit)));
});
