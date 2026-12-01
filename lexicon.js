/* 전고어 사전: 글자 그대로 일치하지 않아 4글자 n-gram으로는 잡기 어려운 짧은 전고.
   detector.js와 따로 둔 데이터 파일이다. 브라우저에서는 window.LEXICON, node에서는 module.exports.

   항목 필드
   id        고유 이름
   book      출전 책(코퍼스 책 이름과 같게 쓰면 출전 칩이 그 책으로 묶인다)
   pat       정규화된 입력문에 거는 정규식 (이체자는 대표자로: 為 虛 真 既 遊 …)
   label     화면에 보일 이름
   src       출전 편명
   quote     출전 원문
   note      풀이
   inCorpus  출전 원문이 원전 코퍼스에 있어 직접 확인할 수 있는지
   madeFrom  이 항목을 만들 때 본 예시 원문(samples.js의 id). 비어 있으면 기록이 없다.

   주의(순환): 이 사전은 수업 작품을 읽으며 만들었다. madeFrom에 든 작품에서 이 항목이 잡히는 것은
   탐지기의 성능이 아니라 사전을 그렇게 만들었기 때문이다. 다른 작품에 쓸 때 비로소 검증이 된다. */
(function (root) {
  "use strict";
  const LEXICON = [
    {"id":"xuzhou","book":"莊子","pat":"虛[舟船]","label":"虛舟 (빈 배)","src":"莊子 · 山木 / 列御寇","quote":"方舟而濟於河，有虛船來觸舟，雖有惼心之人不怒。(山木) ／ 汎若不繫之舟，虛而遨遊者也。(列御寇)","note":"빈 배는 부딪쳐도 아무도 화내지 않는다는 비유. 마음을 비워 세상과 다투지 않는 삶을 뜻한다.","inCorpus":true,"madeFrom":["juong"]},
    {"id":"zaozao","book":"禮記","pat":"慥慥","label":"慥慥 (착실함)","src":"禮記 · 中庸","quote":"言顧行，行顧言，君子胡不慥慥爾。","note":"말은 행동을 돌아보고 행동은 말을 돌아보는 군자의 착실한 모습.","inCorpus":true,"madeFrom":[]},
    {"id":"chongzhao","book":"詩經(毛詩)","pat":"崇朝","label":"崇朝 (아침나절)","src":"詩經 · 衛風 · 河廣","quote":"誰謂宋遠？曾不崇朝。","note":"아침이 다 가기 전, 아주 짧은 시간. 정인지 서의 「智者不崇朝而會」가 이 말을 쓴다.","inCorpus":true,"madeFrom":["jeong"]},
    {"id":"juyu","book":"楚辭","pat":"鉏鋙|[枘柄][鑿]|鑿[枘柄]","label":"鉏鋙·枘鑿 (어긋남)","src":"楚辭 · 宋玉 九辯","quote":"圜鑿而方枘兮，吾固知其鉏鋙而難入。","note":"둥근 구멍에 네모난 자루를 끼우듯 서로 맞지 않음. 정인지 서는 우리말을 한자로 적는 어려움에 빗댔다.","inCorpus":true,"madeFrom":["jeong"]},
    {"id":"tianzong","book":"論語","pat":"天縱","label":"天縱 (하늘이 내림)","src":"論語 · 子罕","quote":"固天縱之將聖，又多能也。","note":"하늘이 마음껏 내려 준 성인. 임금을 성인으로 기리는 데 쓴다.","inCorpus":true,"madeFrom":["jeong"]},
    {"id":"tongwen","book":"禮記","pat":"同文同軌|車同軌|書同文|同軌","label":"同文同軌 (문물 통일)","src":"禮記 · 中庸","quote":"今天下車同軌，書同文，行同倫。","note":"천하가 같은 수레바퀴 폭과 같은 문자를 쓴다. 최만리 상소는 중화의 문물을 따라야 할 근거로 끌어왔다.","inCorpus":true,"madeFrom":["choi"]},
    {"id":"bazhen","book":"周禮","pat":"八珍","label":"八珍 (여덟 진미)","src":"周禮 · 天官 · 食醫","quote":"食醫掌和王之六食、六飲、六膳、百羞、百醬、八珍之齊。","note":"임금에게 올리는 여덟 가지 진귀한 음식. 조리법은 『예기』 「내칙」에 나온다고 본다(정현 주).","inCorpus":true,"madeFrom":["domun"]},
    {"id":"tumen","book":"文選","pat":"屠門","label":"屠門大嚼 (푸줏간 앞에서 씹기)","src":"文選 · 曹植 〈與吳季重書〉","quote":"過屠門而大嚼，雖不得肉，貴且快意。","note":"고기를 못 먹어도 푸줏간 앞에서 씹는 시늉으로 만족한다. 허균 『도문대작』의 제목이 여기서 왔다.","inCorpus":true,"madeFrom":["domun"]},
    {"id":"fengsheng","book":"晉書","pat":"風聲鶴唳","label":"風聲鶴唳 (바람 소리, 학 울음)","src":"晉書 · 謝玄傳","quote":"聞風聲鶴唳，皆以為王師已至。","note":"패잔병이 바람 소리와 학 울음에도 적군인 줄 알고 놀랐다는 고사. 정인지 서는 겁먹음이라는 원뜻을 버리고 \"세상의 온갖 소리\"라는 뜻으로 바꿔 썼다.","inCorpus":false,"madeFrom":["jeong"]},
    {"id":"zulong","book":"史記","pat":"祖龍","label":"祖龍 (진시황)","src":"史記 · 秦始皇本紀","quote":"今年祖龍死。","note":"진시황을 가리키는 말. 조의제문에서 천하를 피로 물들인 폭군으로 나온다.","inCorpus":true,"madeFrom":["joui"]},
    {"id":"sida","book":"老子(道德真經)","pat":"四大","label":"四大 (도·하늘·땅·임금)","src":"老子 · 25장","quote":"故道大，天大，地大，王亦大。域中有四大，而王居其一焉。","note":"도·하늘·땅·임금 네 가지 큰 것. 조의제문의 「尊四大與五常」에서 임금의 존엄을 뜻한다.","inCorpus":true,"madeFrom":["joui"]},
    {"id":"wanglou","book":"史記","pat":"網漏","label":"網漏 (법망이 샘)","src":"史記 · 酷吏列傳","quote":"網漏於吞舟之魚，而吏治烝烝，不至於姦。","note":"그물이 배를 삼킬 만한 큰 고기도 빠뜨릴 만큼 성김. 법망을 빠져나가는 것.","inCorpus":true,"madeFrom":["joui"]},
    {"id":"jizi","book":"史記","pat":"箕子","label":"箕子 (기자)","src":"史記 · 宋微子世家","quote":"武王乃封箕子於朝鮮而不臣也。","note":"주 무왕이 기자를 조선에 봉했다는 기록. 조선이 중화의 문물을 이었다는 근거로 자주 쓰였다.","inCorpus":true,"madeFrom":["choi"]},
    {"id":"pianzhou","book":"史記","pat":"扁舟","label":"扁舟 (작은 배)","src":"史記 · 貨殖列傳","quote":"乃乘扁舟浮於江湖，變名易姓。","note":"범려가 공을 이룬 뒤 작은 배를 타고 강호로 떠났다는 고사. 벼슬을 떠난 은일의 상징.","inCorpus":true,"madeFrom":["juong"]},
    {"id":"zuisui","book":"春秋左傳","pat":"聊.{0,2}卒歲|卒歲.{0,2}優[遊游]|優[遊游].{0,3}卒歲","label":"優游卒歲 (한가로이 한 해를 마침)","src":"春秋左傳 · 襄公 21년 (逸詩 인용)","quote":"詩曰：優哉遊哉，聊以卒歲。","note":"『좌전』이 인용한 시구. 『문선』의 반악 〈추흥부〉 등에도 그대로 다시 쓰였다. 글자 순서를 바꿔 쓰면 n-gram 일치로는 잡히지 않는다.","inCorpus":true,"madeFrom":["juong"]},
    {"id":"changhen","book":"白居易","pat":"天長地久.{0,2}恨|恨.{0,4}天長地久","label":"天長地久 + 恨","src":"白居易 〈長恨歌〉","quote":"天長地久有時盡，此恨綿綿無絕期。","note":"\"하늘과 땅은 길고 오래도 다할 때가 있지만 이 한은 끝이 없다.\" 「天長地久」만이면 『노자』 7장이지만, 恨과 함께 쓰이면 〈장한가〉 쪽이다.","inCorpus":false,"madeFrom":["joui"]},
    {"id":"ziyang","book":"주희(인물)","pat":"紫陽","label":"紫陽 (주희)","src":"인물 별칭","quote":"朱熹의 호. 『資治通鑑綱目』의 엄정한 필법(春秋筆法)을 함께 떠올리게 한다.","note":"조의제문의 「循紫陽之老筆」은 주희의 강목 필법을 따른다는 뜻.","inCorpus":false,"madeFrom":["joui"]}
  ];
  if (typeof module !== "undefined" && module.exports) module.exports = LEXICON; else root.LEXICON = LEXICON;
})(typeof self !== "undefined" ? self : this);
