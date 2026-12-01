const fs=require('fs'), path=require('path'); const R=(f)=>path.join(__dirname,'..',f);
const A=require(R('detector.js'));
global.window={}; eval(fs.readFileSync(R('variants.js'),'utf8'));
A.setVariants(window.VARIANTS);
let t=Date.now(); const C=(eval(fs.readFileSync(R('corpus.js'),'utf8')), A.prepareCorpus(window.CORPUS)); console.log('prep ms',Date.now()-t, C.s.length);
eval(fs.readFileSync(R('samples.js'),'utf8'));
for(const S of window.SAMPLES){ t=Date.now(); const r=A.detect(C,S.text); console.log('\n=====',S.label,'ms',Date.now()-t,'quotes',r.quotes.length,'lex',r.lex.length);
 for(const g of r.quotes){ const b=g.best, sc=C.secs[b.sec]; const cx=A.sourceContext(C,b,8);
   console.log((g.strong?"S ":"w ")+g.kind.padEnd(7), r.input.s.slice(g.i0,g.i1).padEnd(14,'　'), 'len',b.len,'rare',b.rare,'n',g.cands.length,'|',sc.book,sc.title,'|',sc.text.slice(cx.o0,cx.o1)); }
 for(const l of r.lex) console.log('LEX', r.input.s.slice(l.i0,l.i1), l.entry.src);
}
