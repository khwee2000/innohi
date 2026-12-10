// 시안 공통: 사이드바, 시안 전환, 상세 패널
const W={sel:'jeju',cur:null,listeners:[]};
const $=s=>document.querySelector(s);
const AVC={'이준학':'#3182f6','김민수':'#2f9e5b'};
W.av=who=>who?`<span class="av" style="--a:${AVC[who]||'#8b95a1'}" title="${QA.esc(who)}">${QA.esc(who.slice(-2))}</span>`:'<span class="av none" title="담당자 없음">?</span>';
W.pill=s=>{const x=QA.STM[s];return `<span class="pill" style="--b:${x[1]};--c:${x[2]}">${s}</span>`};
W.sev=v=>`<span class="dot" style="--v:${QA.SV[v]}" title="심각도 ${v}"></span>`;
W.list=()=>QA.issues.filter(i=>i.p===W.sel);
W.proj=()=>QA.projects.find(p=>p.k===W.sel);
W.toast=m=>{let t=$('.toast');if(!t){t=document.createElement('div');t.className='toast';document.body.appendChild(t)}t.textContent=m;t.classList.add('on');clearTimeout(W.tt);W.tt=setTimeout(()=>t.classList.remove('on'),1800)};
W.side=()=>{const el=$('.side');el.innerHTML=`<div class="brand"><img src="../innohi-logo.png" alt="INNOHI"><b>QA</b></div><button class="home">← 처음 화면</button>`+QA.cats.map(c=>`<div class="gh"><img class="${c.k}" src="${c.logo}" alt="${c.name}">${c.k==='out'?'<em>외주용역</em>':''}</div>`+QA.of(c.k).map(p=>{const o=QA.issues.filter(i=>i.p===p.k&&QA.OPEN(i.status)),hot=o.some(i=>i.sev==='높음');return `<button class="pj" data-k="${p.k}"${p.k===W.sel?' aria-current="page"':''} style="--t:${p.tint}"><span class="i"><img class="${p.icon?'ic':''}" src="${p.img}" alt=""></span>${p.name}${o.length?`<span class="n${hot?' hot':''}">${o.length}</span>`:''}</button>`}).join('')).join('');
 el.onclick=e=>{const b=e.target.closest('[data-k]');if(b){W.sel=b.dataset.k;W.cur=null;W.side();W.emit()}}};
W.switcher=on=>{const d=document.createElement('nav');d.className='sw';d.innerHTML='<span>작업 화면 시안</span>'+[['work-a-split.html','A 목록+상세'],['work-b-board.html','B 칸반 보드'],['work-c-table.html','C 표 단순화']].map(([h,t])=>`<a href="${h}"${h===on?' class="on"':''}>${t}</a>`).join('');document.body.appendChild(d)};
W.on=f=>W.listeners.push(f);W.emit=()=>W.listeners.forEach(f=>f());
W.add=(title,extra={})=>{const it={id:'n'+Date.now(),p:W.sel,title,status:'대기',sev:'보통',who:'',env:'',created:Date.now(),type:'버그',steps:'',notes:[],...extra};QA.issues.unshift(it);W.side();W.emit();return it};
W.setStatus=(it,s)=>{if(it.status===s)return;(it.ev=it.ev||[]).push({t:Date.now(),x:`${it.status} → ${s}`});it.status=s;W.side();W.emit();W.toast(`'${s}'(으)로 바꿨어요`)};
// 상세 패널: 클릭 한 번으로 상태 진행, 바로 편집(저장 버튼 없음)
W.detail=(el,it,{close}={})=>{if(!it){el.innerHTML='';return}
 const flow=['대기','진행 중','수정 완료','재검증 통과'],ci=flow.indexOf(it.status);
 const ev=[...(it.ev||[]).map(e=>({t:e.t,h:`<li class="ev">상태 ${e.x} · ${QA.rel(e.t)}</li>`})),...it.notes.map(n=>({t:n.t,h:`<li>${W.av(n.who)}<div class="bub"><b>${n.who}</b><time>${QA.rel(n.t)}</time><br>${QA.esc(n.x)}</div></li>`}))].sort((a,b)=>a.t-b.t);
 el.innerHTML=`<div class="det"><div class="dh">${W.pill(it.status)}<span class="sp"></span><span class="saved" hidden>저장됨</span><button title="링크 복사">🔗</button>${close?'<button data-close title="닫기 (Esc)">✕</button>':''}</div><div class="db">
 <h2 contenteditable="true" spellcheck="false">${QA.esc(it.title)}</h2><div class="sub">${it.type} · ${QA.rel(it.created)} 등록</div>
 <div class="stepper">${flow.map((s,i)=>{const x=QA.STM[s];return `<button data-st="${s}" class="${i<ci?'done':i===ci?'cur':''}" style="--b:${x[1]};--c:${x[2]}">${i<ci?'✓ ':''}${s}</button>`}).join('')}</div>
 <dl class="props"><dt>심각도</dt><dd class="seg">${['높음','보통','낮음'].map(v=>`<button data-sev="${v}" class="${v===it.sev?'on':''}" style="--b:${QA.SV[v]};--c:#fff">${v}</button>`).join('')}</dd>
 <dt>담당자</dt><dd>${W.av(it.who)}<input value="${QA.esc(it.who)}" placeholder="이름" data-f="who" style="flex:1"></dd>
 <dt>환경</dt><dd><input value="${QA.esc(it.env)}" placeholder="예: iOS 18 · iPhone 15" data-f="env"></dd>
 <dt>구분</dt><dd class="seg">${['버그','개선','테스트 케이스'].map(v=>`<button data-type="${v}" class="${v===it.type?'on':''}">${v}</button>`).join('')}</dd>
 <dt></dt><dd><button class="btn" data-st="보류" style="padding:6px 10px;font-size:12px">${it.status==='보류'?'보류 중':'보류하기'}</button></dd></dl>
 <div class="sec">재현 절차·내용</div><textarea class="steps" data-f="steps">${QA.esc(it.steps)}</textarea>
 <div class="sec">기록·메모 <span class="muted">${ev.length}</span></div><ol class="tl">${ev.map(e=>e.h).join('')||'<li class="ev" style="padding:0">아직 기록이 없어요</li>'}</ol>
 <div class="cm"><textarea placeholder="메모 남기기 · Enter" rows="1"></textarea><button class="btn pri">추가</button></div></div></div>`;
 const flash=()=>{const s=el.querySelector('.saved');s.hidden=false;clearTimeout(W.st);W.st=setTimeout(()=>s.hidden=true,1200)};
 el.querySelector('h2').oninput=e=>{it.title=e.target.textContent;flash();W.emit(1)};
 el.querySelectorAll('[data-f]').forEach(i=>i.oninput=()=>{it[i.dataset.f]=i.value;flash()});
 el.querySelectorAll('[data-f]').forEach(i=>i.onchange=()=>W.emit());
 el.onclick=e=>{const t=e.target;if(t.closest('[data-close]'))return close();
  const st=t.closest('[data-st]');if(st)return W.setStatus(it,st.dataset.st===it.status&&st.dataset.st==='보류'?'대기':st.dataset.st);
  const sv=t.closest('[data-sev]');if(sv){it.sev=sv.dataset.sev;W.emit();return}
  const ty=t.closest('[data-type]');if(ty){it.type=ty.dataset.type;W.emit();return}
  if(t.closest('.cm .btn'))addN()};
 const ta=el.querySelector('.cm textarea'),addN=()=>{const x=ta.value.trim();if(!x)return;it.notes.push({who:'이준학',x,t:Date.now()});W.emit()};
 ta.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();addN()}}};

// 시안 막대 접기
addEventListener('load',()=>{const b=document.createElement('button');b.textContent='시안 막대 숨기기';b.style.cssText='position:fixed;left:16px;bottom:18px;z-index:55;border:0;background:#fff;border-radius:10px;padding:8px 12px;font:700 12px Pretendard,system-ui;color:#6b7684;box-shadow:0 6px 18px -8px rgba(0,0,0,.3),0 0 0 1px #e5e8eb;cursor:pointer';
 b.onclick=()=>{const h=document.body.classList.toggle('nosw');b.textContent=h?'시안 막대 보이기':'시안 막대 숨기기'};document.body.appendChild(b);
 const st=document.createElement('style');st.textContent='body.nosw .sw,body.nosw .sw2,body.nosw .sw3{display:none}';document.head.appendChild(st)});
