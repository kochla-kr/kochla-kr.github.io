{
const N='https://namuege.tistory.com/', E=N+'entry/', $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const put=(k,f)=>all(`[data-${k}]`).forEach(el=>el.innerHTML=f(el.getAttribute('data-'+k)));

/* 차례: 묶음 이름, [제목, 주소, 덧말, 오른쪽 숫자] */
const jan=[
 ['권두',[['겨울비, 교문 처마가 정자',313]]],
 ['계절의 원림',[['영동 강선대 원림',314,'고요와 음이온으로 이끄는 정원의 생기'],['옥천 청풍정 호수원림',315,'상처와 연민이 홀연히 사라지는 맑은 결을 깁다'],['예천 초간정 원림',316,'학문과 수양의 장소']]],
 ['이달의 기사',[['새롭다는 건',323],['수선화에게 바친다',324],['얼음과 흰눈의 중층에 대하여',318]]],
 ['시경詩境',[['의림지 소나무숲 걷기',320],['산꼭대기의 눈꽃과 비탈짐',325]]],
 ['정원수목도감',[['생동을 꿈꾸는 겨울 나무',319],['겨울 바람 앞에서도 바스러지지 않을 백합나무',321]]],
 ['연구소 노트',[['조경문화콘텐츠, 온숨 창간사',326],['삼성각과 느티나무가 있어서 눈발을 받아주는',322,'종남산 송광사']]],
 ['조경미학탐구',[['추위가 뼈에 사무치지 않으면',327],['하나의 세계를 열었다가 닫는다는 게',328]]]];
const L='https://www.lafent.co.kr/Lafe/inews/news/news_view?news_seq=';
const tocs={jan,'jan-short':jan.slice(0,3),
dec:[
 ['권두',[['신명으로 바라보는 풍광인 ‘어와’의 발견',185,'']]],
 ['이달의 기사',[['영동 월류봉 원림을 바라보는 방법',283,''],['월류봉에 대한 사유',284,''],['신명에 대한 일 고찰',151,'']]],
 ['시경詩境',[['호안정에서',292,''],['매화는 향을 팔지 않는다',293,'']]],
 ['정원수목도감',[['귀룽나무 겨울 풍경',294,''],['야산의 풍경',295,'']]],
 ['연구소 노트',[['달무늬주 거르다',296,''],['통과의례',297,'']]],
 ['조경미학탐구',[['단순한 숨의 가치',298,''],['洗盡陰邪',299,'못된 기운 다 말끔히 씻겨']]],
 ['계절의 원림',[['강릉 선교장',300,'세한삼우 솟아오르는 인류학적 장소'],['장흥 동백정 원림',302,'호계천 물가의 고요와 시의 향연'],['봉화 청암정',301,'사시가경의 변화와 왕버들 묵상']]]],
nov:[
 ['권두',[['흙의 물성, 몸의 스승',E+encodeURI('일과-몸')]]],
 ['이달의 기사',[['단양 사인암 명승',268,'판상절리와 수직절리가 만든 인격'],['철원 고석정',269,'신인합일의 조화로운 원림 미학'],['와룡매 복원 시도',E+encodeURI('와룡매-복원-시도')]]],
 ['시경詩境',[['온형근 조경헤리티지 평론 아카이브',E+encodeURI('온형근-조경헤리티지-평론-아카이브')]]],
 ['정원수목도감',[['올괴불나무 탐방기',E+encodeURI('올괴불나무-탐방기')]]],
 ['연구소 노트',[['새로운 장을 열며',E+encodeURI('새로운-장을-열며')],['황차 제다 01-05',E+encodeURI('황차-제다01')]]],
 ['라펜트 연재 「조경헤리티지」',[['074 한산도 수루 원림',L+62049,'그저 걷고 바라보고 노닐고 머무는 진영원림','2026.07.21'],['073 제천 탁사정 원림',L+61939,'씻을 수 있는 것과 씻어낼 수 없는 것들의 서사','2026.07.01'],['072 안동 임청각 군자정',L+61605,'낙동강 맑은 흐름에 띄운 선유 정원','2026.04.30'],['071 밀양 서고정사 원림',L+61195,'발길과 시선의 정원 시퀀스로 설정한 원림의 풍취','2026.02.13'],['070 영동 강선대 원림',L+61035,'고요와 음이온으로 이끄는 정원의 생기','2026.01.15']]]]};
put('toc',k=>tocs[k].map(([h,r])=>`<section><h3>${h}</h3><ul>${r.map(([t,u,s,n])=>`<li><a href="${typeof u==='number'?N+u:u}"><span>${t}${s?`<span>${s}</span>`:''}</span>${n?`<i></i><em>${n}</em>`:''}</a></li>`).join('')}</ul></section>`).join(''));

/* 답사한 원림 */
const walk=[
 ['seongyo','강릉 선교장','세한삼우 솟아오르는 인류학적 장소',300,'4/3'],
 ['songseok','화순 송석정','동복호 물결 일렁일 때 노 저어 송석정에 이르다',257,'4/5'],
 ['yeongbo','보령 영보정','『한중명승도첩』에 소개된 동아시아 최고의 풍광',259,'4/3'],
 ['jeongbang','제주 정방폭포','제주 사람 이한우가 헤아려 세운 영주십경',287,'4/5'],
 ['unam','단양 운암','서애 유성룡이 반한 운암의 풍광',260,'3/2'],
 ['jerim','영천 옥간정','느티나무 제림이 둘러싼 원림',332,'4/3'],
 ['wolryu','영동 월류봉','영동 월류봉 원림을 바라보는 방법',283,'4/3'],
 ['sainam','단양 사인암','판상절리와 수직절리가 만든 인격',268,'3/2'],
 ['goseok','철원 고석정','신인합일의 조화로운 원림 미학',269,'3/2']];
const wk=$('#walk');
wk.innerHTML=walk.map(w=>`<li><a href="${N+w[3]}"><div class="ph" style="--r:${w[4]}"><img src="img/${w[0]}.jpg" alt="${w[1]}" loading="lazy"></div><h3>${w[1]}</h3><p>${w[2]}</p></a></li>`).join('');
const go=d=>wk.scrollBy({left:d*(wk.children[0].offsetWidth+12),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
$('#prev').onclick=()=>go(-1);$('#next').onclick=()=>go(1);
wk.onkeydown=e=>{if(e.target===wk&&/Arrow(Left|Right)/.test(e.key)){e.preventDefault();go(e.key==='ArrowLeft'?-1:1)}};

/* 책장: [제목, 연도, 출판] */
const pub=[['보이는 혹은 보이지 않는','2002','도서출판 다층, 2002년 10월'],['화전(火田)','2004','도서출판 우리글, 2004년 1월'],['슬픔이라는 이름의 성역','2004','시와사상, 2004년 3월'],['풍경의 분별','2006','도서출판 우리글, 2006년 3월'],['고라니 고속도로','2007','문학의전당, 2007년 1월'],['천년의 숲에 서 있었네','2013','문학의전당, 2013년 11월']];
const books={pub,web:['조원동 원림 미학','산중 안부','온전한 숨, 나무','시의 풍경을 거닐다','부끄러움의 연대','당신의 격조'].map(t=>[t]),prose:['나무 단상','조경 교육','길 위의 풍경','신인묘합(神人妙合)','시와 그림 읽기','일상의 사유','서재 休林山房','月白藝術','丹心茶社'].map(t=>[t])};
const bookUrl={"보이는 혹은 보이지 않는": "https://ohnsan.tistory.com/category/%EC%8B%9C%EC%A7%91/%EB%B3%B4%EC%9D%B4%EB%8A%94%ED%98%B9%EC%9D%80%EB%B3%B4%EC%9D%B4%EC%A7%80%EC%95%8A%EB%8A%94", "화전(火田)": "https://ohnsan.tistory.com/category/%EC%8B%9C%EC%A7%91/%EC%97%B0%EC%9E%91%EC%8B%9C%20%ED%99%94%EC%A0%84", "슬픔이라는 이름의 성역": "https://ohnsan.tistory.com/category/%EC%8B%9C%EC%A7%91/%EC%8A%AC%ED%94%94%EC%9D%B4%EB%9D%BC%EB%8A%94%EC%9D%B4%EB%A6%84%EC%9D%98%EC%84%B1%EC%97%AD", "풍경의 분별": "https://ohnsan.tistory.com/category/%EC%8B%9C%EC%A7%91/%ED%92%8D%EA%B2%BD%EC%9D%98%EB%B6%84%EB%B3%84", "고라니 고속도로": "https://ohnsan.tistory.com/category/%EC%8B%9C%EC%A7%91/%EA%B3%A0%EB%9D%BC%EB%8B%88%EA%B3%A0%EC%86%8D%EB%8F%84%EB%A1%9C", "천년의 숲에 서 있었네": "https://ohnsan.tistory.com/category/%EC%8B%9C%EC%A7%91/%EC%B2%9C%EB%85%84%EC%9D%98%EC%88%B2%EC%97%90%EC%84%9C%EC%9E%88%EC%97%88%EB%84%A4", "조원동 원림 미학": "https://ohnsan.tistory.com/category/%EC%9B%B9%20%EC%8B%9C%EC%A7%91%20%EC%95%84%EC%B9%B4%EC%9D%B4%EB%B8%8C/%EC%A1%B0%EC%9B%90%EB%8F%99%20%EC%9B%90%EB%A6%BC%20%EB%AF%B8%ED%95%99", "산중 안부": "https://ohnsan.tistory.com/category/%EC%9B%B9%20%EC%8B%9C%EC%A7%91%20%EC%95%84%EC%B9%B4%EC%9D%B4%EB%B8%8C/%EC%82%B0%EC%A4%91%20%EC%95%88%EB%B6%80", "온전한 숨, 나무": "https://ohnsan.tistory.com/category/%EC%9B%B9%20%EC%8B%9C%EC%A7%91%20%EC%95%84%EC%B9%B4%EC%9D%B4%EB%B8%8C/%EC%98%A8%EC%A0%84%ED%95%9C%20%EC%88%A8%2C%20%EB%82%98%EB%AC%B4", "시의 풍경을 거닐다": "https://ohnsan.tistory.com/category/%EC%9B%B9%20%EC%8B%9C%EC%A7%91%20%EC%95%84%EC%B9%B4%EC%9D%B4%EB%B8%8C/%EC%8B%9C%EC%9D%98%20%ED%92%8D%EA%B2%BD%EC%9D%84%20%EA%B1%B0%EB%8B%90%EB%8B%A4", "부끄러움의 연대": "https://ohnsan.tistory.com/category/%EC%9B%B9%20%EC%8B%9C%EC%A7%91%20%EC%95%84%EC%B9%B4%EC%9D%B4%EB%B8%8C/%EB%B6%80%EB%81%84%EB%9F%AC%EC%9B%80%EC%9D%98%20%EC%97%B0%EB%8C%80", "당신의 격조": "https://ohnsan.tistory.com/category/%EC%9B%B9%20%EC%8B%9C%EC%A7%91%20%EC%95%84%EC%B9%B4%EC%9D%B4%EB%B8%8C/%EB%8B%B9%EC%8B%A0%EC%9D%98%20%EA%B2%A9%EC%A1%B0", "나무 단상": "https://ohnsan.tistory.com/category/%EC%9B%B9%20%EC%82%B0%EB%AC%B8%EC%A7%91%20%EC%95%84%EC%B9%B4%EC%9D%B4%EB%B8%8C/%EB%82%98%EB%AC%B4%20%EB%8B%A8%EC%83%81", "조경 교육": "https://ohnsan.tistory.com/category/%EC%9B%B9%20%EC%82%B0%EB%AC%B8%EC%A7%91%20%EC%95%84%EC%B9%B4%EC%9D%B4%EB%B8%8C/%EC%A1%B0%EA%B2%BD%20%EA%B5%90%EC%9C%A1", "길 위의 풍경": "https://ohnsan.tistory.com/category/%EC%9B%B9%20%EC%82%B0%EB%AC%B8%EC%A7%91%20%EC%95%84%EC%B9%B4%EC%9D%B4%EB%B8%8C/%EA%B8%B8%20%EC%9C%84%EC%9D%98%20%ED%92%8D%EA%B2%BD", "신인묘합(神人妙合)": "https://ohnsan.tistory.com/category/%EC%9B%B9%20%EC%82%B0%EB%AC%B8%EC%A7%91%20%EC%95%84%EC%B9%B4%EC%9D%B4%EB%B8%8C/%EC%8B%A0%EC%9D%B8%EB%AC%98%ED%95%A9", "시와 그림 읽기": "https://ohnsan.tistory.com/category/%EC%9B%B9%20%EC%82%B0%EB%AC%B8%EC%A7%91%20%EC%95%84%EC%B9%B4%EC%9D%B4%EB%B8%8C/%EC%8B%9C%EC%99%80%20%EA%B7%B8%EB%A6%BC%20%EC%9D%BD%EA%B8%B0", "일상의 사유": "https://ohnsan.tistory.com/category/%EC%9B%B9%20%EC%82%B0%EB%AC%B8%EC%A7%91%20%EC%95%84%EC%B9%B4%EC%9D%B4%EB%B8%8C/%EC%9D%BC%EC%83%81%EC%9D%98%20%EC%82%AC%EC%9C%A0", "서재 休林山房": "https://ohnsan.tistory.com/category/%EC%9B%B9%20%EC%82%B0%EB%AC%B8%EC%A7%91%20%EC%95%84%EC%B9%B4%EC%9D%B4%EB%B8%8C/%EC%84%9C%EC%9E%AC%20%E4%BC%91%E6%9E%97%E5%B1%B1%E6%88%BF", "月白藝術": "https://ohnsan.tistory.com/category/%EC%9B%B9%20%EC%82%B0%EB%AC%B8%EC%A7%91%20%EC%95%84%EC%B9%B4%EC%9D%B4%EB%B8%8C/%E6%9C%88%E7%99%BD%E8%97%9D%E8%A1%93", "丹心茶社": "https://ohnsan.tistory.com/category/%EC%9B%B9%20%EC%82%B0%EB%AC%B8%EC%A7%91%20%EC%95%84%EC%B9%B4%EC%9D%B4%EB%B8%8C/%E4%B8%B9%E5%BF%83%EF%A7%BE%E7%A4%BE"};
/* 책장: 실제 표지를 입체로 세움. [파일, 가로/세로, 책등 색, 책등 글자색] */
const face={"보이는 혹은 보이지 않는":["p1",0.55,"#949161","#fff"],"화전(火田)":["p2",0.5906,"#91877d","#fff"],"슬픔이라는 이름의 성역":["p3",0.6281,"#c8cacf","#111"],"풍경의 분별":["p4",0.5984,"#fefefe","#111"],"고라니 고속도로":["p5",0.6844,"#789f56","#fff"],"천년의 숲에 서 있었네":["p6",0.6219,"#5ecfc2","#111"],"조원동 원림 미학":["w1",0.6813,"#454b54","#fff"],"산중 안부":["w2",0.6813,"#ebece4","#111"],"온전한 숨, 나무":["w3",0.6813,"#eee7d6","#111"],"시의 풍경을 거닐다":["w4",0.6813,"#f3f1eb","#111"],"부끄러움의 연대":["w5",0.6813,"#e9ddda","#111"],"당신의 격조":["w6",0.6828,"#605e5d","#fff"],"나무 단상":["e1",0.6813,"#c6d794","#111"],"조경 교육":["e2",0.6813,"#5e7f9f","#fff"],"길 위의 풍경":["e3",0.6813,"#d0935d","#111"],"신인묘합(神人妙合)":["e4",0.6813,"#7b6394","#fff"],"시와 그림 읽기":["e5",0.6813,"#e29179","#111"],"일상의 사유":["e6",0.6813,"#e6bd60","#111"],"서재 休林山房":["e7",0.6813,"#4c6e66","#fff"],"月白藝術":["e8",0.6813,"#cfd2d9","#111"],"丹心茶社":["e9",0.6813,"#c05f53","#fff"]};
put('shelf',k=>books[k].map((b,i)=>{const [f,ar,c,t]=face[b[0]];return `<a href="${bookUrl[b[0]]}" class="vol"><div class="stand3"><div class="b3" style="--ar:${ar};--c:${c};--t:${t};--k:${[.13,.17,.11,.15,.12,.16][i%6]}"><div class="bk"><img class="fc" src="img/book/${f}.jpg" alt="" loading="lazy"><span class="sn" aria-hidden="true"><i>${b[0]}</i></span><span class="tp" aria-hidden="true"></span></div></div></div><span class="nm"><b>${b[0]}</b>${b[1]?`<small>${b[1]}</small>`:''}</span></a>`}).join(''));

/* 연구저술·교과서 입체 표지 */
const cv={
 sigyeong:['시경으로 본 한국정원문화',306/429,'sigyeong-spine'],susu:['조경수목 문화콘텐츠',520/714,'susu-spine'],
 jeju:['조경',520/735,'','#2f7d33'],gyeonggi:['조경',520/664,'gyeonggi-spine'],design:['조경 설계',0.7844,'','#e9e6df'],
 tech:['조경 기술 Ⅰ·Ⅱ',520/735,'','#e9e6df'],hwa2:['화훼 장식 기술 Ⅱ',520/735,'','#e9e6df'],hwa1:['화훼 장식 기술 Ⅰ',520/735,'','#e9e6df'],sik:['조경 식물 관리',0.775,'','#e5cbba'],wonye:['원예조경 영어',0.7016,'','#ffffff'],jowon:['조원 실습',0.7,'','#faf9fa'],gamseong:['나무, 감성에 물들다',0.7016,'','#e8ddd6'],forest:['임업 경영',520/736,'','#e9e6df']};
const book3=id=>{const [t,ar,img,c]=cv[id];
 return `<div class="b3" style="--ar:${ar};--c:${c||'#e9e6df'};--t:${c&&c!=='#e9e6df'?'#fff':'#111'}"><div class="bk">`+
 `<img class="fc" src="img/book/${id}.jpg" alt="『${t}』 표지" loading="lazy">`+
 `<span class="sn" aria-hidden="true"${img?` style="background-image:url(img/book/${img}.jpg)"`:''}>${img?'':`<i>${t}</i>`}</span><span class="tp" aria-hidden="true"></span></div></div>`};
put('covers',()=>[['sigyeong','2023'],['susu','2019'],['jeju','2018'],['gyeonggi','2014']].map(([id,y])=>`<li><a href="#research">${book3(id)}<h3>『${cv[id][0]}』</h3><p>${y}</p></a></li>`).join(''));
put('research',()=>[['sigyeong','2023 저서','한국전통문화대학교 미래문화유산대학원 한국정원문화콘텐츠학과 「한국정원답사」 주교재.'],['susu','2019 저서','한국전통문화대학교 전통조경학과 「수목학」 부교재.'],['gamseong','2015 산문집','도서출판 하늘기획. 수원문화재단 문화예술발전기금 지원.']].map(([id,y,d])=>`<article>${book3(id)}<div><h2>${cv[id][0]}</h2><p class="mute">${y}</p><p>${d}</p></div></article>`).join(''));
put('pubs',()=>pub.map(b=>`<li>${b[0]}<span>${b[2]}</span></li>`).join(''));

put('nums',()=>[['113','조경 비평 연재<br>조경신문 70, 라펜트 34, 세중 9'],['3','月刊 조경헤리티지<br>발간 호'],['15','웹 시집 6권<br>웹 산문집 9권'],['10','고등학교<br>교과서 집필'],['33','교직에 있은 해<br>1986-2018']].map(n=>`<div><dt>${n[1]}</dt><dd>${n[0]}</dd></div>`).join(''));

put('staff',()=>[['온형근','총괄대표·편집주간','원고 집필과 최종 결정, 연구소 방향 총괄. 게시와 대외 공개를 결정합니다.','ohn'],['최개발','연구실장','연구소 운영 총괄, 원고 심사, 일정과 기술·도구 관리.','choi'],['노수석','상임기자','『月刊 조경헤리티지』 원고 수집·목차 편성, 지면·웹 디자인과 月刊 PDF판.','no'],['주세중','홍보부장','대외 협력과 매체 홍보, 세중일보 송고, 인스타그램·스레드·엑스 홍보.','ju'],['현준비','자료답사기자','현장 답사 자료 조사, 「계절의 원림」 사진·캡션, 한시·고전 원문 고증.','hyun'],['다온 茶溫','AI 비서실장','총괄대표 직속. 일정·메일을 챙기고 결과를 보고합니다.']].map(s=>`<li>${s[3]?`<img src="img/st_${s[3]}.jpg" alt="${s[0]}${s[3]==='ohn'?'':' (AI 생성 이미지)'}" width="128" height="128" loading="lazy">${s[3]==='ohn'?'':'<small class="ai">AI 생성 이미지</small>'}`:'<div class="tea" aria-hidden="true">茶</div>'}<h3>${s[0]}</h3><p class="role">${s[1]}</p><p>${s[2]}</p></li>`).join(''));

const C='category/';
put('corners',()=>[['시경詩境','원림·누정·명승을 시의 경지로 읽다','정원탐구/시경詩境-한국정원문화',1],['국가유산조경','명승과 국가유산조경','국가유산조경',2],['조경미학탐구','몸과 일, 흙과 정원','프로젝트/조경미학탐구',0],['정원수목도감','한 그루 나무의 문화사','프로젝트/정원수목도감',2],['연구소 노트','KOCHLA 작업 일지','연구소KOCHLA',3]].map(c=>`<a href="${N+C+encodeURI(c[2])}" ><h3>${c[0]}</h3><p>${c[1]}</p></a>`).join(''));

put('texts',()=>[["jeju","2018","조경","제주특별자치도교육청 인정. 집필진 책임자, Ⅲ단원(조경 재료) 집필"],["sik","2018","조경 식물 관리","경기도교육청 인정. Ⅱ단원 공동 집필"],["gyeonggi","2014","조경","경기도교육청 인정. 집필 책임자"],["design","2014","조경 설계","강원도교육청. 연구위원"],["wonye","2012","원예조경 영어","경상북도교육청 인정. 집필 대표"],["tech","2011","조경 기술 Ⅰ·Ⅱ","경기도교육청 인정. 집필 대표, 지학사"],["hwa2","2005","화훼 장식 기술 Ⅱ","경기도교육청 인정. 집필 위원"],["hwa1","2004","화훼 장식 기술 Ⅰ","경기도교육청 인정. 집필 위원"],["forest","1996","임업 경영","고등학교(전문). 교육부 1종 도서, 집필"],["jowon","1991","조원 실습","경기도교육청 편찬·발행. 편집위원(여주자영농업고등학교)"]].map(([id,y,n,d])=>`<li>${book3(id)}<h3>『${n}』</h3><p><time>${y}</time> ${d}</p></li>`).join(''));

/* 조경기능사 수험서: 해마다 바뀐 표지. [파일, 연도, 가로/세로, 책등 색, 글자색] */
put('exam',()=>[["gn-1994","1994",0.6861,"#817a5e","#fff"],["gn-20030410","2003",0.6806,"#97c1a3","#111"],["gn-20030515","2003",0.6806,"#71503d","#fff"],["gn-20050815","2005",0.6944,"#854953","#fff"],["gn-20061130","2006",0.7222,"#846048","#fff"],["gn-20070210","2007",0.725,"#e6f4eb","#111"],["gn-20091025","2009",0.7194,"#5d6461","#fff"],["gn-20091030","2009",0.7111,"#7c2325","#fff"],["gn-20110125","2011",0.7167,"#393939","#fff"],["gn-20110405","2011",0.7278,"#1a1f2a","#fff"],["gn-20110630","2011",0.7028,"#3c3c33","#fff"],["gn-20120115","2012",0.7222,"#313135","#fff"],["gn-20120525","2012",0.7083,"#424757","#fff"],["gn-20120920","2012",0.7222,"#5e5b59","#fff"],["gn-20130610","2013",0.7222,"#3b3f48","#fff"],["gn-20130620","2013",0.7306,"#25252b","#fff"],["gn-20140820","2014",0.725,"#3d3d44","#fff"],["gn-20141105","2014",0.7111,"#36444c","#fff"],["gn-20160620","2016",0.7139,"#393939","#fff"],["gn-20170915","2017",0.725,"#383838","#fff"],["gn-20180615","2018",0.7139,"#35424a","#fff"],["gn-20200405","2020",0.725,"#293c2b","#fff"]].map(([f,y,ar,c,t])=>`<li><div class="b3" style="--ar:${ar};--c:${c};--t:${t}"><div class="bk"><img class="fc" src="img/book/${f}.jpg" alt="『조경기능사 문제해설』 ${y}년판 표지" loading="lazy"><span class="sn" aria-hidden="true"></span><span class="tp" aria-hidden="true"></span></div></div><span>${y}</span></li>`).join(''));

put('tl',()=>[['1986','교직 시작','조경 교사의 길'],['1997','시인 등단','『오늘의 문학』. 이후 시집 6권(2002-2013)'],['2014','고등학교 『조경』 집필 책임자','경기도교육청 인정'],['2018','수원농생명과학고등학교 퇴임','조경 교사 33년. 고등학교 『조경』(제주) 집필진 책임자'],['2019','옥조근정훈장, 『조경수목 문화콘텐츠』','한국전통문화대학교 「수목학」 부교재'],['2021','조경학박사','한국전통문화대학교 문화유산전문대학원. 학위논문 「고산 윤선도의 원림조영에 나타난 심미의식」'],['2022','조경 비평 연재 시작','한국조경신문 70편, 이어 라펜트 34편'],['2023','『시경으로 본 한국정원문화』','한국전통문화대학교 「한국정원답사」 주교재'],['2026','『月刊 조경헤리티지』 창간','11월 웹버전 제1호 발간. 세중일보 「조경헤리티지」 연재']].map(t=>`<li><time>${t[0]}</time><h3>${t[1]}</h3><p>${t[2]}</p></li>`).join(''));

/* 화면 전환: 기존 사이트의 주소 이름(#intro, #issues …)을 그대로 씁니다 */
const inside={profile:'intro',office:'intro',issues:'heritage'}, views=all('[data-view]'), top=$('#top');
let now='home', moved=false;
const SITE=document.title;
const show=()=>{
 const h=decodeURIComponent(location.hash.slice(1)), id=inside[h]||(views.some(v=>v.dataset.view===h)?h:'home');
 const swap=()=>{views.forEach(v=>v.hidden=v.dataset.view!==id);all('#nav a').forEach(a=>a.hash==='#'+id?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  inside[h]?document.getElementById(h).scrollIntoView():scrollTo(0,0);
  const v=views.find(v=>v.dataset.view===id), t=v.querySelector('h1');
  document.title=id==='home'?SITE:`${t.getAttribute('aria-label')||t.innerText.replace(/\s+/g,' ')} · ${SITE}`;
  if(moved){t.tabIndex=-1;t.focus({preventScroll:true})}moved=true};
 menu(false);
 if(id!==now&&document.startViewTransition&&!matchMedia('(prefers-reduced-motion:reduce)').matches)document.startViewTransition(swap);else swap();
 now=id};
const menu=o=>{top.classList.toggle('open',o);$('#burger').setAttribute('aria-expanded',o);$('#burger').textContent=o?'닫기':'메뉴';document.body.style.overflow=o?'hidden':''};
$('#burger').onclick=()=>menu(!top.classList.contains('open'));
addEventListener('keydown',e=>e.key==='Escape'&&menu(false));
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a&&a.hash===location.hash)show()});
addEventListener('hashchange',show);show();

$('#copy').onclick=e=>navigator.clipboard.writeText('landscapeheritage.kr@gmail.com').then(()=>e.target.textContent='복사했습니다',()=>{const r=document.createRange();r.selectNodeContents($('#mail'));getSelection().removeAllRanges();getSelection().addRange(r);e.target.textContent='주소를 선택했습니다'});
}
