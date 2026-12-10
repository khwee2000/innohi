// 시안용 공통 데이터 (실제 앱과 동일한 분류·프로젝트·이미지)
window.QA={
 cats:[
  {k:'dgu',name:'동국대학교',logo:'../img/dongguk.png',c:'#e8760e'},
  {k:'ssis',name:'사보원',logo:'../img/ssis.svg',c:'#00843f'},
  {k:'out',name:'외주용역',logo:'../innohi-logo.png',c:'#3182f6'}
 ],
 projects:[
  {k:'jeju',cat:'dgu',name:'제주안부똑똑',c:'#f08a1c',tint:'#fff3e6',img:'../img/logo-dgu.svg',icon:1,open:3,hot:1},
  {k:'bandion',cat:'dgu',name:'반디온',c:'#1fa6bb',tint:'#e6f8fa',img:'../img/logo-kepco.svg',icon:1,open:1,hot:0},{k:'bandash',cat:'dgu',name:'반디온 대시보드',c:'#1fa6bb',tint:'#e6f8fa',img:'../img/icon-bandash.svg',icon:1,open:0,hot:0},
  {k:'fish',cat:'dgu',name:'스마트양식장',c:'#1e88c9',tint:'#e6f4fb',img:'../img/icon-fish.svg',icon:1,open:0,hot:0},
  {k:'welfare',cat:'ssis',name:'복지 AI AGENT',c:'#0059a5',tint:'#e8f1fb',img:'../img/welfare-operator.png',open:2,hot:0},
  {k:'lone',cat:'ssis',name:'고독사 판별 AI',c:'#e5484d',tint:'#fdeeee',img:'../img/logo-lone.svg',icon:1,open:1,hot:1},
  {k:'voice',cat:'ssis',name:'음성 QA',c:'#6b4fbb',tint:'#f0ebfb',img:'../img/logo-voice.svg',icon:1,open:0,hot:0},
  {k:'night',cat:'out',name:'밤이면',c:'#191f28',tint:'#eef0f4',img:'../img/logo-night.png',icon:1,open:4,hot:1},
  {k:'golf',cat:'out',name:'골프 공감',c:'#2f9e5b',tint:'#e8f7ec',img:'../img/logo-golf.png',icon:1,open:0,hot:0}
 ]
};
QA.of=k=>QA.projects.filter(p=>p.cat===k);

// 작업 화면 시안용 예시 이슈
(()=>{const n=Date.now(),h=3600e3,d=24*h;let i=0;const m=(p,title,status,sev,who,env,ago,type,steps,notes)=>({id:'i'+(++i),p,title,status,sev,who,env,created:n-ago,type:type||'버그',steps:steps||'1. 앱 실행\n2. 로그인\n3. 홈 진입\n\n기대 결과: 홈 화면 표시\n실제 결과: 빈 화면',notes:notes||[]});
QA.issues=[
 m('jeju','로그인 후 홈 화면이 빈 화면으로 보임','대기','높음','이준학','iOS 17 · Safari',2*h,'버그','',[{who:'김민수',x:'iOS 17.2에서만 재현돼요',t:n-h}]),
 m('jeju','음성 녹음 업로드 실패 (5MB 이상)','대기','높음','','iOS 16',2*d),
 m('jeju','어르신 목록 정렬이 이름순이 아님','진행 중','보통','김민수','Chrome 131',1*d),
 m('jeju','대시보드 그래프 날짜가 하루씩 밀려요','진행 중','보통','이준학','Chrome 131',3*d),
 m('jeju','알림 문구 오타 수정','수정 완료','낮음','이준학','Android 14',3*d,'개선'),
 m('jeju','안부 전화 통계 CSV 다운로드','재검증 통과','보통','김민수','Chrome',5*d,'개선'),
 m('jeju','다크모드 글자 대비 부족','보류','낮음','','',9*d,'개선'),
 m('bandion','센서 값이 0으로 고정됨','대기','높음','','Chrome',5*h),
 m('welfare','상담 요약이 영어로 나옴','진행 중','보통','','Chrome',1*d),
 m('welfare','첫 응답이 10초 이상 걸림','대기','보통','','',2*d),
 m('lone','오탐 알림 반복 발송','대기','높음','','',6*h),
 m('night','결제 후 영수증 미발송','대기','높음','이준학','iOS 18',4*h),
 m('night','지도 핀 위치 어긋남','진행 중','보통','이준학','Android 14',2*d),
 m('night','장바구니 수량 0 허용','수정 완료','낮음','','Chrome',3*d),
 m('night','푸시 알림 두 번 옴','대기','보통','','iOS 18',1*d)
];})();
QA.ST=[['대기','#f2f4f6','#4e5968'],['진행 중','#e8f0ff','#2f74e6'],['수정 완료','#f0ebfb','#6b4fbb'],['재검증 통과','#e6f7ed','#1f8a4c'],['보류','#fff4e0','#b26a00']];
QA.STM=Object.fromEntries(QA.ST.map(s=>[s[0],s]));
QA.SV={'높음':'#e5484d','보통':'#f59f00','낮음':'#adb5bd'};
QA.OPEN=s=>s!=='재검증 통과'&&s!=='보류';
QA.rel=t=>{const s=(Date.now()-t)/1000;return s<3600?Math.max(1,Math.round(s/60))+'분 전':s<86400?Math.round(s/3600)+'시간 전':Math.round(s/86400)+'일 전'};
QA.esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

// 상세 시안용: 실제 QA 이슈 분량으로 채운 예시
(()=>{const n=Date.now(),h=36e5,mn=6e4,it=QA.issues[0];Object.assign(it,{status:'진행 중',created:n-26*h,
 steps:'1. 앱 실행 (자동 로그인 꺼 둔 상태)\n2. 테스트 계정 test03으로 로그인\n3. 로그인이 끝나면 홈 탭으로 이동\n4. 3초 기다림\n\n기대 결과: 오늘의 안부 카드와 어르신 목록이 보임\n실제 결과: 흰 화면만 보이고 아래 탭바도 사라짐. 앱을 껐다 켜면 정상\n\n로그인 API는 200으로 정상 응답. 홈 데이터 요청(/api/home)이 아예 안 나감.',
 ver:'1.4.2 (빌드 218)',device:'iPhone 15 Pro',rate:'항상 (5번 중 5번)',account:'test03',
 shots:[{cap:'홈 진입 직후',k:'blank'},{cap:'Xcode 콘솔',k:'log'},{cap:'정상일 때 (재실행 후)',k:'ok'}],
 ev:[{t:n-25*h,x:'담당 → 이준학'},{t:n-24*h,x:'심각도 보통 → 높음'},{t:n-20*h,x:'대기 → 진행 중'}],
 notes:[{who:'김민수',x:'iOS 17.2, 17.4 둘 다 재현돼요. 안드로이드는 정상이에요.',t:n-23*h},{who:'이준학',x:'로그인 직후 토큰 저장 전에 홈이 먼저 그려지는 것 같아요. 확인해 볼게요.',t:n-20*h},{who:'김민수',x:'test05 계정도 똑같아요. 신규 가입 계정만 그런지는 모르겠어요.',t:n-6*h},{who:'이준학',x:'원인 찾았어요. 토큰 저장을 await로 바꿔서 내일 빌드에 넣을게요.',t:n-2*h}]});
 QA.issues[1].shots=[{cap:'업로드 실패 알림',k:'err'}];QA.issues[1].ver='1.4.2';QA.issues[1].rate='가끔 (5번 중 2번)';})();
