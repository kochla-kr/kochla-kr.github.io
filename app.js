{
const N='https://namuege.tistory.com/', E=N+'entry/', $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const put=(k,f)=>all(`[data-${k}]`).forEach(el=>el.innerHTML=f(el.getAttribute('data-'+k)));

/* 첫 화면의 다섯 칸: [사진, 이름, 글 제목, 글 번호, 닫혔을 때 가로 이동, 세로 위치] */
const bays=[
 ['wolryu','영동 월류봉','영동 월류봉 원림을 바라보는 방법',283,'16vw','20%'],
 ['sainam','단양 사인암','판상절리와 수직절리가 만든 인격',268,'-5vw','50%'],
 ['chogan','예천 초간정','학문과 수양의 장소',316,'2vw','22%'],
 ['goseok','철원 고석정','신인합일의 조화로운 원림 미학',269,'-28vw','48%'],
 ['okgan','영천 옥간정','이끼 경관의 고독',332,'-30vw','40%']];
$('#bays').innerHTML=bays.map((b,i)=>`<button class="bay" style="--i:${Math.abs(i-2)};--fx:${b[4]};--fy:${b[5]}" aria-pressed="false" aria-label="${b[1]} 보기"><img src="img/${b[0]}.jpg" alt="${b[1]}"><span>${b[1]}</span></button>`).join('');
const open=i=>{all('.bay').forEach((e,k)=>e.setAttribute('aria-pressed',k===i));const b=bays[i];$('#cap').href=N+b[3];$('#cap').innerHTML=`<b>${b[1]}</b><span class="ul">${b[2]}</span>`};
let wait;
all('.bay').forEach((e,i)=>{e.onclick=()=>open(i);e.onpointerenter=v=>{if(v.pointerType==='mouse'){clearTimeout(wait);wait=setTimeout(()=>open(i),160)}};e.onpointerleave=()=>clearTimeout(wait)});
open(2);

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
 ['권두',[['신명으로 바라보는 풍광인 ‘어와’의 발견',185,'','003']]],
 ['이달의 기사',[['영동 월류봉 원림을 바라보는 방법',283,'','005'],['월류봉에 대한 사유',284,'','005'],['신명에 대한 일 고찰',151,'','006']]],
 ['시경詩境',[['호안정에서',292,'','007'],['매화는 향을 팔지 않는다',293,'','008']]],
 ['정원수목도감',[['귀룽나무 겨울 풍경',294,'','008'],['야산의 풍경',295,'','009']]],
 ['연구소 노트',[['달무늬주 거르다',296,'','009'],['통과의례',297,'','010']]],
 ['조경미학탐구',[['단순한 숨의 가치',298,'','011'],['洗盡陰邪',299,'못된 기운 다 말끔히 씻겨','012']]],
 ['계절의 원림',[['강릉 선교장',300,'세한삼우 솟아오르는 인류학적 장소','013'],['장흥 동백정 원림',302,'호계천 물가의 고요와 시의 향연','016'],['봉화 청암정',301,'사시가경의 변화와 왕버들 묵상','025']]]],
nov:[
 ['권두',[['흙의 물성, 몸의 스승',E+encodeURI('일과-몸')]]],
 ['이달의 기사',[['단양 사인암 명승',268,'판상절리와 수직절리가 만든 인격'],['철원 고석정',269,'신인합일의 조화로운 원림 미학'],['와룡매 복원 시도',E+encodeURI('와룡매-복원-시도')]]],
 ['시경詩境',[['온형근 조경헤리티지 평론 아카이브',E+encodeURI('온형근-조경헤리티지-평론-아카이브')]]],
 ['정원수목도감',[['올괴불나무 탐방기',E+encodeURI('올괴불나무-탐방기')]]],
 ['연구소 노트',[['새로운 장을 열며',E+encodeURI('새로운-장을-열며')],['황차 제다 01-05',E+encodeURI('황차-제다01')]]],
 ['라펜트 연재 「조경헤리티지」',[['074 한산도 수루 원림',L+62049,'그저 걷고 바라보고 노닐고 머무는 진영원림','07.21'],['073 제천 탁사정 원림',L+61939,'씻을 수 있는 것과 씻어낼 수 없는 것들의 서사','07.01'],['072 안동 임청각 군자정',L+61605,'낙동강 맑은 흐름에 띄운 선유 정원','04.30'],['071 밀양 서고정사 원림',L+61195,'발길과 시선의 정원 시퀀스로 설정한 원림의 풍취','02.13'],['070 영동 강선대 원림',L+61035,'고요와 음이온으로 이끄는 정원의 생기','01.15']]]]};
put('toc',k=>tocs[k].map(([h,r])=>`<section><h3>${h}</h3><ul>${r.map(([t,u,s,n])=>`<li><a href="${typeof u==='number'?N+u:u}"><span>${t}${s?`<span>${s}</span>`:''}</span>${n?`<i></i><em>${n}</em>`:''}</a></li>`).join('')}</ul></section>`).join(''));

/* 답사한 원림 */
const walk=[
 ['seongyo','강릉 선교장','세한삼우 솟아오르는 인류학적 장소',300,'4/3'],
 ['songseok','화순 송석정','동복호 물결 일렁일 때 노 저어 송석정에 이르다',257,'4/5'],
 ['yeongbo','보령 영보정','『한중명승도첩』에 소개된 동아시아 최고의 풍광',259,'4/3'],
 ['jeongbang','제주 정방폭포','제주 사람 이한우가 헤아려 세운 영주십경',287,'4/5'],
 ['unam','단양 운암','서애 유성룡이 반한 운암의 풍광',260,'3/2'],
 ['jerim','영천 옥간정','느티나무 제림이 둘러싼 원림',332,'4/3']];
const wk=$('#walk');
wk.innerHTML=walk.map(w=>`<li><a href="${N+w[3]}"><div class="ph" style="--r:${w[4]}"><img src="img/${w[0]}.jpg" alt="${w[1]}" loading="lazy"></div><h3>${w[1]}</h3><p>${w[2]}</p></a></li>`).join('');
const go=d=>wk.scrollBy({left:d*(wk.children[0].offsetWidth+12),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
$('#prev').onclick=()=>go(-1);$('#next').onclick=()=>go(1);
wk.onkeydown=e=>{if(e.target===wk&&/Arrow(Left|Right)/.test(e.key)){e.preventDefault();go(e.key==='ArrowLeft'?-1:1)}};

/* 책장: [제목, 연도, 출판] */
const pub=[['보이는 혹은 보이지 않는','2002','도서출판 다층, 2002년 10월'],['화전(火田)','2004','도서출판 우리글, 2004년 1월'],['슬픔이라는 이름의 성역','2004','시와사상, 2004년 3월'],['풍경의 분별','2006','도서출판 우리글, 2006년 3월'],['고라니 고속도로','2007','문학의전당, 2007년 1월'],['천년의 숲에 서 있었네','2013','문학의전당, 2013년 11월']];
const books={pub,web:['조원동 원림 미학','산중 안부','온전한 숨, 나무','시의 풍경을 거닐다','부끄러움의 연대','당신의 격조'].map(t=>[t]),prose:['나무 단상','조경 교육','길 위의 풍경','신인묘합(神人妙合)','시와 그림 읽기','일상의 사유','서재 休林山房','月白藝術','丹心茶社'].map(t=>[t])};
const skins=[['var(--y)','#13181a'],['var(--pine)','#fff'],['var(--stone)','#13181a'],['light-dark(#13181a,#333d40)','#ffe14d'],['#f0f2f0','#13181a']],order={pub:[1,0,2,3,4,0],web:[0,2,3,1,4,0],prose:[3,0,4,1,2,0,3,2,1]};
const hs=[400,372,420,384,436,396,410,366,428],ws=[64,82,58,74,68,90,62,78,70];
put('shelf',k=>books[k].map((b,i)=>{const s=skins[order[k][i]],m=k==='prose'?1.25:1;return `<div class="spine" style="--h:${hs[(i+k.length)%9]}px;--w:${Math.round(ws[(i+k.length)%9]*m)}px;--c:${s[0]};--t:${s[1]}"><b>${b[0]}</b><small>${b[1]||''}</small></div>`}).join(''));
put('pubs',()=>pub.map(b=>`<li>${b[0]}<span>${b[2]}</span></li>`).join(''));

put('nums',()=>[['99','조경 비평 연재<br>조경신문 70, 라펜트 29'],['3','月刊 조경헤리티지<br>발간 호'],['15','웹 시집 6권<br>웹 산문집 9권'],['7','고등학교<br>교과서 집필'],['33','교직 연수<br>1986-2018']].map(n=>`<div><dt>${n[1]}</dt><dd>${n[0]}</dd></div>`).join(''));

put('staff',()=>[['온형근','총괄대표·편집주간','원고 집필과 최종 결정, 연구소 방향 총괄. 게시와 대외 공개를 결정합니다.','ohn'],['최개발','연구실장','연구소 운영 총괄, 원고 심사, 일정과 기술·도구 관리.','choi'],['노수석','상임기자','『月刊 조경헤리티지』 원고 수집·목차 편성, 지면·웹 디자인과 月刊 PDF판.','no'],['주세중','홍보부장','대외 협력과 매체 홍보, 세중일보 송고, 인스타그램·스레드·엑스 홍보.','ju'],['현준비','자료답사기자','현장 답사 자료 조사, 「계절의 원림」 사진·캡션, 한시·고전 원문 고증.','hyun'],['다온 茶溫','AI 비서실장','총괄대표 직속. 일정·메일을 챙기고 결과를 보고합니다.']].map(s=>`<li>${s[3]?`<img src="img/st_${s[3]}.jpg" alt="${s[0]}" width="128" height="128" loading="lazy">`:'<div class="tea" aria-hidden="true">茶</div>'}<h3>${s[0]}</h3><p class="role">${s[1]}</p><p>${s[2]}</p></li>`).join(''));

const C='category/';
put('corners',()=>[['시경詩境','원림·누정·명승을 시의 경지로 읽다','정원탐구/시경詩境-한국정원문화',1],['국가유산조경','명승과 국가유산조경','국가유산조경',2],['조경미학탐구','몸과 일, 흙과 정원','프로젝트/조경미학탐구',0],['정원수목도감','한 그루 나무의 문화사','프로젝트/정원수목도감',2],['연구소 노트','KOCHLA 작업 일지','연구소KOCHLA',3]].map(c=>`<a href="${N+C+encodeURI(c[2])}" style="--c:${skins[c[3]][0]};--t:${skins[c[3]][1]}"><h3>${c[0]}</h3><p>${c[1]}</p></a>`).join(''));

put('texts',()=>[['2018','조경','제주특별자치도교육청 인정. 집필진 책임자, Ⅲ단원(조경 재료) 집필'],['2014','조경','경기도교육청 인정. 집필 책임자'],['2014','조경 설계','강원도교육청. 연구위원'],['2011','조경 기술 Ⅰ·Ⅱ','경기도교육청 인정. 집필, 지학사'],['2005','화훼 장식 기술 Ⅱ','경기도교육청 인정. 집필 위원'],['2004','화훼 장식 기술 Ⅰ','경기도교육청 인정. 집필 위원'],['1996','임업 경영','고등학교(전문). 교육부 1종 도서, 집필']].map(t=>`<li><time>${t[0]}</time><h3>『${t[1]}』</h3><p>${t[2]}</p></li>`).join(''));

put('tl',()=>[['1986','교직 시작','조경 교사의 길'],['1997','시인 등단','『오늘의 문학』. 이후 시집 6권(2002-2013)'],['2014','고등학교 『조경』 집필 책임자','경기도교육청 인정'],['2018','수원농생명과학고등학교 퇴임','조경 교사 33년. 고등학교 『조경』(제주) 집필진 책임자'],['2019','옥조근정훈장, 『조경수목 문화콘텐츠』','한국전통문화대학교 「수목학」 부교재'],['2021','조경학박사','한국전통문화대학교 문화유산전문대학원. 학위논문 「고산 윤선도의 원림조영에 나타난 심미의식」'],['2022','조경 비평 연재 시작','한국조경신문 70편, 이어 라펜트 29편'],['2023','『시경으로 본 한국정원문화』','한국전통문화대학교 「한국정원답사」 주교재'],['2026','『月刊 조경헤리티지』 창간','11월 웹버전 제1호 발간. 세중일보 「조경헤리티지」 연재']].map(t=>`<li><time>${t[0]}</time><h3>${t[1]}</h3><p>${t[2]}</p></li>`).join(''));

/* 화면 전환: 기존 사이트의 주소 이름(#intro, #issues …)을 그대로 씁니다 */
const inside={profile:'intro',office:'intro',issues:'heritage'}, views=all('[data-view]'), top=$('#top');
let now='home';
const show=()=>{
 const h=decodeURIComponent(location.hash.slice(1)), id=inside[h]||(views.some(v=>v.dataset.view===h)?h:'home');
 const swap=()=>{views.forEach(v=>v.hidden=v.dataset.view!==id);all('#nav a').forEach(a=>a.hash==='#'+id?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  inside[h]?document.getElementById(h).scrollIntoView():scrollTo(0,0)};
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
