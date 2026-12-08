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
