// 이슈 상세 시안 4종: ?detail=1..4
(()=>{const D=+(new URLSearchParams(location.search).get('detail')||0);if(!D)return;
const css=document.createElement('style');css.textContent=`
.sw3{position:fixed;left:50%;bottom:106px;transform:translateX(-50%);z-index:50;display:flex;gap:3px;padding:4px;background:#fff;border-radius:14px;box-shadow:0 12px 32px -10px rgba(0,0,0,.3),0 0 0 1px #e5e8eb}
.sw3 a{color:#6b7684;text-decoration:none;font-size:12.5px;font-weight:700;padding:8px 12px;border-radius:10px;white-space:nowrap}.sw3 a.on{background:#3182f6;color:#fff}.sw3 span{color:#b0b8c1;font-size:11.5px;font-weight:700;padding:8px 6px 8px 10px}
.ed{outline:none;border-radius:8px}.ed:hover{background:#f7f8fa}.ed:focus{background:#fff;box-shadow:0 0 0 2px #3182f6}
.chip{border:0;border-radius:999px;padding:6px 11px;font:inherit;font-size:12.5px;font-weight:700;background:#f2f4f6;color:#4e5968;display:inline-flex;align-items:center;gap:6px;cursor:pointer;white-space:nowrap}
.chip:hover{box-shadow:inset 0 0 0 1.5px #d1d6db}
.chip .dot{width:8px;height:8px}
.feed{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:12px}
.feed li{display:flex;gap:10px;font-size:13.5px;line-height:1.55}
.feed .bub{background:#f7f8fa;border-radius:14px;padding:9px 13px;flex:1}.feed .bub b{font-size:12.5px;margin-right:6px}.feed time{font-size:11.5px;color:#b0b8c1}
.feed li.ev{font-size:12.5px;color:#8b95a1;align-items:center}.feed li.ev::before{content:"";width:24px;display:grid;place-items:center;height:2px;background:#e5e8eb;border-radius:2px;flex:none}
.cbox{display:flex;gap:8px;align-items:flex-end;margin-top:12px}.cbox textarea{flex:1;border:0;background:#f2f4f6;border-radius:12px;padding:10px 12px;resize:none;min-height:42px;outline:none;font-size:13.5px}.cbox textarea:focus{background:#fff;box-shadow:0 0 0 2px #3182f6}
.stepsv{white-space:pre-wrap;line-height:1.75;font-size:14px;color:#333d4b;padding:12px 14px;min-height:80px}
.lab{font-size:12px;font-weight:800;color:#8b95a1;margin:0 0 8px;letter-spacing:.01em}
/* D1 */
.d1{position:fixed;top:0;right:0;bottom:0;width:min(600px,100%);background:#fff;z-index:21;box-shadow:-24px 0 60px -24px rgba(17,24,39,.35);display:flex;flex-direction:column;animation:d1in .25s cubic-bezier(.2,.8,.2,1)}
@keyframes d1in{from{transform:translateX(40px);opacity:0}}
.d1 .top{display:flex;align-items:center;gap:6px;padding:12px 16px;color:#8b95a1;font-size:12.5px;font-weight:600}.d1 .top .sp{flex:1}
.d1 .top button{border:0;background:none;width:32px;height:32px;border-radius:9px;font-size:15px;color:#6b7684}.d1 .top button:hover{background:#f2f4f6}
.d1 .bd{flex:1;overflow:auto;padding:8px 40px 40px}
.d1 h1{font-size:26px;letter-spacing:-.035em;line-height:1.3;margin:6px 0 14px;padding:2px 4px;margin-left:-4px}
.d1 .chips{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:26px}
.d1 .props{display:grid;grid-template-columns:90px 1fr;gap:4px 8px;margin:-10px 0 26px;font-size:13.5px}.d1 .props dt{color:#8b95a1;padding:7px 0}.d1 .props dd{margin:0;padding:7px 8px;border-radius:8px}
.d1 .stepsv{background:none;padding:2px 4px;margin:0 -4px 28px}
.d1 .nextbar{position:sticky;bottom:0;display:flex;gap:8px;align-items:center;padding:12px 16px;border-top:1px solid #f2f4f6;background:#fff}
.d1 .nextbar .sp{flex:1}
/* D2 */
.d2w{position:fixed;inset:0;z-index:21;display:grid;place-items:center;padding:28px;background:rgba(17,24,39,.32);backdrop-filter:blur(4px)}
.d2{width:min(960px,100%);height:min(680px,100%);background:#fff;border-radius:22px;box-shadow:0 30px 80px -20px rgba(17,24,39,.45);display:grid;grid-template-columns:1fr 280px;overflow:hidden;animation:obPop .3s cubic-bezier(.16,1,.3,1)}
@keyframes obPop{from{transform:scale(.97);opacity:0}}
.d2 .l{overflow:auto;padding:26px 32px}
.d2 .l .crumb{font-size:12.5px;color:#8b95a1;font-weight:600;margin-bottom:8px}
.d2 h1{font-size:24px;letter-spacing:-.03em;margin:0 0 18px;padding:2px 4px;margin-left:-4px}
.d2 .stepsv{background:#f7f8fa;border-radius:14px;margin-bottom:26px}
.d2 .r{background:#fafbfc;border-left:1px solid #eef0f3;padding:18px 18px;overflow:auto;display:flex;flex-direction:column;gap:18px}
.d2 .r .x{align-self:flex-end;border:0;background:#eef0f3;width:32px;height:32px;border-radius:10px;margin:-4px -4px -10px 0}
.d2 .vs{display:flex;flex-direction:column;gap:3px}
.d2 .vs button{border:0;background:none;text-align:left;padding:8px 10px;border-radius:10px;font:inherit;font-size:13px;font-weight:700;color:#8b95a1;display:flex;align-items:center;gap:8px}
.d2 .vs button i{width:18px;height:18px;border-radius:50%;box-shadow:inset 0 0 0 2px #d1d6db;flex:none;display:grid;place-items:center;font-style:normal;font-size:10px;color:#fff}
.d2 .vs button.done{color:#4e5968}.d2 .vs button.done i{background:#2f74e6;box-shadow:none}
.d2 .vs button.cur{background:var(--b);color:var(--c)}.d2 .vs button.cur i{box-shadow:inset 0 0 0 5px var(--c)}
.d2 .vs button:hover{background:#f2f4f6}
.d2 .kv{display:grid;grid-template-columns:56px 1fr;gap:10px 8px;font-size:13px;align-items:center}.d2 .kv dt{color:#8b95a1;font-weight:600}.d2 .kv dd{margin:0;display:flex;gap:4px;flex-wrap:wrap}
.d2 .kv .sv{border:0;border-radius:8px;padding:5px 9px;font:inherit;font-size:12px;font-weight:700;background:#fff;box-shadow:inset 0 0 0 1px #e5e8eb;color:#6b7684}.d2 .kv .sv.on{background:var(--v);color:#fff;box-shadow:none}
.d2 .acts{margin-top:auto;display:flex;gap:6px}.d2 .acts .btn{flex:1;font-size:12.5px;padding:8px}
/* D3 */
tr.xrow td{background:#fafbfc!important;padding:0!important;height:auto!important;border-bottom:1px solid #eef0f3!important;cursor:default;white-space:normal}
.d3{display:grid;grid-template-columns:1fr 300px;gap:24px;padding:18px 22px 20px 34px;animation:d3in .2s ease}
@keyframes d3in{from{opacity:0;transform:translateY(-6px)}}
.d3 .stepsv{padding:0;min-height:0;font-size:13.5px}
.d3 .side3{display:flex;flex-direction:column;gap:12px}
.d3 .row3{display:flex;gap:6px;flex-wrap:wrap;align-items:center;font-size:12.5px}.d3 .row3 b{width:46px;color:#8b95a1;font-weight:700}
.d3 .nx{display:flex;gap:6px;margin-top:4px}.d3 .nx .btn{font-size:12.5px;padding:8px 12px}
.d3 .feed{margin-top:14px}.d3 .feed li{font-size:13px}
tbody tr.open td{background:#eef5ff!important}
/* D4 */
.d4{max-width:1000px;margin:0 auto;padding:22px 32px 140px;animation:d3in .2s ease}
.d4 .bc{display:flex;align-items:center;gap:8px;font-size:13px;color:#8b95a1;font-weight:600;margin-bottom:18px}
.d4 .bc button{border:0;background:#f2f4f6;border-radius:10px;padding:7px 12px;font:inherit;font-weight:700;color:#4e5968}
.d4 .bc .sp{flex:1}.d4 .bc .nav button{padding:7px 11px}
.d4 h1{font-size:30px;letter-spacing:-.04em;margin:0 0 6px;padding:2px 4px;margin-left:-4px}
.d4 .meta{font-size:13px;color:#8b95a1;margin-bottom:26px;display:flex;gap:8px;align-items:center}
.d4 .track{display:grid;grid-template-columns:repeat(4,1fr);gap:0;margin-bottom:30px;position:relative}
.d4 .track button{border:0;background:none;display:flex;flex-direction:column;align-items:center;gap:8px;font:inherit;position:relative;padding:0 6px;cursor:pointer}
.d4 .track button::before{content:"";position:absolute;top:17px;left:-50%;right:50%;height:3px;background:#eef0f3;z-index:0}
.d4 .track button:first-child::before{display:none}
.d4 .track button.done::before,.d4 .track button.cur::before{background:#3182f6}
.d4 .track i{position:relative;z-index:1;width:36px;height:36px;border-radius:50%;background:#fff;box-shadow:inset 0 0 0 3px #e5e8eb;display:grid;place-items:center;font-style:normal;font-weight:800;color:#b0b8c1;font-size:13px}
.d4 .track .done i{background:#3182f6;box-shadow:none;color:#fff}
.d4 .track .cur i{box-shadow:inset 0 0 0 3px #3182f6,0 0 0 6px #e8f0ff;color:#3182f6}
.d4 .track b{font-size:13.5px;color:#8b95a1}.d4 .track .cur b,.d4 .track .done b{color:#191f28}
.d4 .track small{font-size:11.5px;color:#b0b8c1;min-height:14px}
.d4 .track button:hover i{box-shadow:inset 0 0 0 3px #3182f6}
.d4 .grid{display:grid;grid-template-columns:1fr 300px;gap:18px;align-items:start}
.d4 .card{background:#fff;border-radius:18px;box-shadow:0 0 0 1px #eef0f3;padding:18px 20px}
.d4 .card+.card{margin-top:18px}
.d4 .kv{display:grid;grid-template-columns:60px 1fr;gap:12px 8px;font-size:13.5px;align-items:center}.d4 .kv dt{color:#8b95a1;font-weight:600;font-size:12.5px}.d4 .kv dd{margin:0;display:flex;gap:4px;flex-wrap:wrap;align-items:center}
.d4 .kv .sv{border:0;border-radius:8px;padding:5px 9px;font:inherit;font-size:12px;font-weight:700;background:#f2f4f6;color:#6b7684}.d4 .kv .sv.on{background:var(--v);color:#fff}

.d1.p5,.d1.p6,.d1.p8{width:min(620px,100%)}.d1.p7{width:min(760px,100%)}
.d1 h3,.h6{font-size:12.5px;font-weight:800;color:#8b95a1;margin:0 0 10px}
.sol{margin:0 0 4px;padding:0;list-style:none;counter-reset:s;display:flex;flex-direction:column;gap:6px}
.sol li{counter-increment:s;display:flex;gap:10px;align-items:baseline;font-size:14.5px;line-height:1.55}
.sol li::before{content:counter(s);flex:none;width:22px;height:22px;border-radius:7px;background:#f2f4f6;color:#4e5968;font-size:12px;font-weight:800;display:grid;place-items:center;transform:translateY(-1px)}
.ea{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.ea>div{border-radius:14px;padding:12px 14px;font-size:14px;line-height:1.5;font-weight:600}
.ea span{display:block;font-size:11.5px;font-weight:800;margin-bottom:4px}
.ea .exp{background:#eefaf2;color:#14532d}.ea .exp span{color:#1f8a4c}
.ea .act{background:#fff0f0;color:#7f1d1d}.ea .act span{color:#e5484d}
/* 5 facts */
.p5 .facts{display:grid;grid-template-columns:repeat(4,1fr);gap:1px;background:#eef0f3;border-radius:14px;overflow:hidden;margin:0 0 26px;box-shadow:0 0 0 1px #eef0f3}
.p5 .facts button{border:0;background:#fff;padding:11px 12px;text-align:left;font:inherit;display:flex;flex-direction:column;gap:4px;min-width:0}
.p5 .facts button:hover{background:#f9fafb}
.p5 .facts small{font-size:11px;color:#8b95a1;font-weight:700}
.p5 .facts b{font-size:13.5px;display:flex;align-items:center;gap:5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.p5 .facts .st{color:var(--c)}
.p5 .sx{padding:18px 0;border-top:1px solid #f2f4f6}.p5 .sx p{margin:0;font-size:14px;line-height:1.7;color:#4e5968}
/* 6 tabs */
.p6 .sline{display:flex;align-items:center;gap:6px;font-size:13px;color:#4e5968;font-weight:600;margin:-4px 0 18px;flex-wrap:wrap}
.tabs6{display:flex;gap:4px;border-bottom:1px solid #eef0f3;margin:0 -40px 20px;padding:0 40px}
.tabs6 button{border:0;background:none;padding:10px 4px;margin-right:14px;font:inherit;font-weight:700;font-size:14px;color:#8b95a1;border-bottom:2px solid transparent;margin-bottom:-1px}
.tabs6 button.on{color:#191f28;border-bottom-color:#191f28}
.p6 .h6{margin-top:20px}.p6 .h6:first-of-type{margin-top:0}
/* 7 flow + aside */
.g7{display:grid;grid-template-columns:1fr 190px;gap:28px;padding-right:24px!important}
.flow7{display:flex;flex-direction:column;gap:0;margin:4px 0 30px;position:relative}
.st7{display:flex;gap:12px;align-items:flex-start;padding:0 0 16px;position:relative;font-size:14.5px;line-height:1.5}
.st7::before{content:"";position:absolute;left:13px;top:28px;bottom:2px;width:2px;background:#eef0f3}
.st7:last-child::before{display:none}
.st7 i{flex:none;width:28px;height:28px;border-radius:50%;background:#f2f4f6;color:#4e5968;font-style:normal;font-weight:800;font-size:12.5px;display:grid;place-items:center;position:relative;z-index:1}
.st7 span{padding-top:3px}
.st7.bad i{background:#e5484d;color:#fff}.st7.bad span{background:#fff0f0;border-radius:10px;padding:6px 10px;color:#7f1d1d;font-weight:600;margin-top:-3px}
.st7.good i{background:#1f8a4c;color:#fff}.st7.good span{background:#eefaf2;border-radius:10px;padding:6px 10px;color:#14532d;font-weight:600;margin-top:-3px}
.st7 b{font-size:11.5px;margin-right:6px}
.a7{border-left:1px solid #f2f4f6;padding-left:20px;display:flex;flex-direction:column}
.a7 .lab{margin:14px 0 6px}.a7 .lab:first-child{margin-top:8px}.a7 p{margin:0;font-size:13.5px;display:flex;align-items:center;gap:6px}
.big7{border:0;background:var(--b);color:var(--c);border-radius:12px;padding:10px 12px;font:inherit;font-weight:800;font-size:14px;text-align:left;box-shadow:inset 0 0 0 1.5px var(--c)}
.seg7{display:flex;gap:3px}.seg7 button{flex:1;border:0;border-radius:8px;padding:6px 0;font:inherit;font-size:12px;font-weight:700;background:#f2f4f6;color:#8b95a1}.seg7 button.on{background:var(--v);color:#fff}
/* 8 spec */
.b8 .eyebrow{font-size:12.5px;color:#8b95a1;font-weight:600;display:flex;gap:8px;align-items:center;margin:4px 0 4px}
.spec{margin:6px 0 0;border-top:1px solid #f2f4f6}
.r8{display:grid;grid-template-columns:72px 1fr;gap:12px;padding:13px 0;border-bottom:1px solid #f2f4f6;align-items:baseline}
.r8 dt{font-size:13px;font-weight:800;color:#8b95a1}
.r8 dd{margin:0;font-size:14.5px;line-height:1.6;display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.r8 dd .sol{width:100%}
.good8{color:#1f8a4c;font-weight:700}.bad8{color:#e5484d;font-weight:700}

.shots{display:flex;gap:10px;flex-wrap:wrap;align-items:flex-start}
.shots figure{margin:0;display:flex;flex-direction:column;gap:6px;cursor:zoom-in}
.shots figcaption{font-size:11.5px;color:#8b95a1;font-weight:600;max-width:110px}
.ph-s{width:96px;height:180px;border-radius:16px;background:#fff;box-shadow:0 0 0 4px #191f28,0 6px 16px -8px rgba(0,0,0,.4);position:relative;overflow:hidden;margin:4px}
.ph-s i{position:absolute;top:5px;left:50%;transform:translateX(-50%);width:30px;height:8px;border-radius:5px;background:#191f28}
.ph-s.ok b{display:block;margin:8px 8px 0;height:26px;border-radius:6px;background:#fff3e6}.ph-s.ok b:first-of-type{margin-top:24px;height:40px;background:#f08a1c}.ph-s.ok b.s{height:14px;background:#f2f4f6}
.ph-s .al{position:absolute;left:8px;right:8px;bottom:14px;background:#191f28;color:#fff;font-size:8.5px;font-weight:700;border-radius:6px;padding:6px}
.lg-s{width:200px;height:180px;border-radius:12px;background:#191f28;padding:12px;display:flex;flex-direction:column;gap:6px;font:10.5px/1.3 ui-monospace,Menlo,monospace;color:#b0b8c1;margin:4px 0}
.lg-s .r{color:#ff8a8a}
.addshot{border-radius:12px;background:#f7f8fa;border:1.5px dashed #d1d6db;color:#8b95a1;font:inherit;font-size:12.5px;font-weight:700;width:64px;height:180px;margin:4px;writing-mode:vertical-rl;letter-spacing:.1em}
.shots{flex-wrap:nowrap;overflow-x:auto;padding-bottom:4px}.lg-s{width:180px;flex:none}
.addshot.big{width:100%;height:64px;writing-mode:horizontal-tb}
.etc{margin:0;font-size:13.5px;line-height:1.7;color:#4e5968;background:#f7f8fa;border-radius:12px;padding:10px 13px}
.p5 .facts{grid-template-columns:repeat(4,1fr)}
.r8 dd .shots{width:100%}
`;document.head.appendChild(css);
const E=QA.esc,FLOW=['대기','진행 중','수정 완료','재검증 통과'];
const feed=it=>{const ev=[{t:it.created,h:`<li class="ev">등록됨 · ${QA.rel(it.created)}</li>`},...(it.ev||[]).map(e=>({t:e.t,h:`<li class="ev">상태 ${e.x} · ${QA.rel(e.t)}</li>`})),...it.notes.map(n=>({t:n.t,h:`<li>${W.av(n.who)}<div class="bub"><b>${n.who}</b><time>${QA.rel(n.t)}</time><br>${E(n.x)}</div></li>`}))].sort((a,b)=>a.t-b.t);return `<ul class="feed">${ev.map(e=>e.h).join('')}</ul><div class="cbox"><textarea placeholder="메모 남기기 · Enter" rows="1" data-note></textarea><button class="btn pri" data-note-add>추가</button></div>`};
const next=it=>{const i=FLOW.indexOf(it.status);return i>=0&&i<3?FLOW[i+1]:null};
const bind=(root,it,rerender)=>{
 root.querySelectorAll('[data-ed]').forEach(el=>{el.oninput=()=>{it[el.dataset.ed]=el.innerText;W.emit(1)}});
 const ta=root.querySelector('[data-note]');const add=()=>{const x=ta.value.trim();if(!x)return;it.notes.push({who:'이준학',x,t:Date.now()});rerender();W.emit(1)};
 if(ta)ta.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();add()}};
 root.onclick=e=>{const t=e.target;const tb=t.closest('[data-tab]');if(tb){tab=tb.dataset.tab;rerender();return}if(t.closest('[data-note-add]'))return add();
  const st=t.closest('[data-st]');if(st){W.setStatus(it,st.dataset.st);rerender();return}
  const sv=t.closest('[data-sv]');if(sv){it.sev=sv.dataset.sv;rerender();W.emit(1);return}
  const ch=t.closest('[data-cycle]');if(ch){const k=ch.dataset.cycle,o=k==='sev'?['높음','보통','낮음']:k==='type'?['버그','개선','테스트 케이스']:QA.ST.map(s=>s[0]);it[k]=o[(o.indexOf(it[k])+1)%o.length];if(k==='status'){(it.ev=it.ev||[]).push({t:Date.now(),x:'→ '+it.status})}rerender();W.emit(1);return}
  if(t.closest('[data-close]'))close()}};
let host=null,cur=null;
const close=()=>{if(host){host.remove();host=null}cur=null;W.cur=null;document.querySelectorAll('tr.open').forEach(r=>r.classList.remove('open'));if(D===4){document.querySelector('.wrap').hidden=false}W.emit(1)};
const R={
1(it){return `<div class="top"><span>${E(W.proj().name)} / 이슈</span><span class="sp"></span><button title="링크">🔗</button><button title="더보기">⋯</button><button data-close title="닫기">✕</button></div><div class="bd">
 <h1 class="ed" contenteditable data-ed="title">${E(it.title)}</h1>
 <div class="chips"><button class="chip" data-cycle="status" style="background:${QA.STM[it.status][1]};color:${QA.STM[it.status][2]}">${it.status} ▾</button><button class="chip" data-cycle="sev">${W.sev(it.sev)}${it.sev}</button><button class="chip">${W.av(it.who)}${it.who||'담당자 없음'}</button><button class="chip" data-cycle="type">${it.type}</button></div>
 <dl class="props"><dt>환경</dt><dd class="ed" contenteditable data-ed="env">${E(it.env)||'<span class="muted">비어 있음</span>'}</dd><dt>등록</dt><dd>${QA.rel(it.created)}</dd></dl>
 <div class="lab">재현 절차·내용</div><div class="stepsv ed" contenteditable data-ed="steps">${E(it.steps)}</div>
 <div class="lab">기록·메모</div>${feed(it)}</div>
 <div class="nextbar"><span class="muted" style="font-size:12.5px">고치면 바로 저장돼요</span><span class="sp"></span>${next(it)?`<button class="btn pri" data-st="${next(it)}">'${next(it)}'(으)로 넘기기 →</button>`:''}</div>`},
2(it){const ci=FLOW.indexOf(it.status);return `<div class="l"><div class="crumb">${E(W.proj().name)} · ${it.type}</div><h1 class="ed" contenteditable data-ed="title">${E(it.title)}</h1><div class="lab">재현 절차·내용</div><div class="stepsv ed" contenteditable data-ed="steps">${E(it.steps)}</div><div class="lab">기록·메모</div>${feed(it)}</div>
 <div class="r"><button class="x" data-close>✕</button><div><div class="lab">상태</div><div class="vs">${[...FLOW,'보류'].map((s,i)=>{const x=QA.STM[s];return `<button data-st="${s}" class="${s===it.status?'cur':i<ci&&s!=='보류'?'done':''}" style="--b:${x[1]};--c:${x[2]}"><i>${i<ci&&s!=='보류'?'✓':''}</i>${s}</button>`}).join('')}</div></div>
 <dl class="kv"><dt>심각도</dt><dd>${['높음','보통','낮음'].map(v=>`<button class="sv${v===it.sev?' on':''}" data-sv="${v}" style="--v:${QA.SV[v]}">${v}</button>`).join('')}</dd><dt>담당</dt><dd>${W.av(it.who)} ${it.who||'<span class="muted">없음</span>'}</dd><dt>환경</dt><dd class="ed" contenteditable data-ed="env">${E(it.env)}</dd><dt>등록</dt><dd>${QA.rel(it.created)}</dd></dl>
 <div class="acts"><button class="btn">🔗 링크</button><button class="btn">복사</button><button class="btn" style="color:#e5484d">삭제</button></div></div>`},
3(it){return `<div class="d3"><div><div class="lab">재현 절차·내용</div><div class="stepsv ed" contenteditable data-ed="steps">${E(it.steps)}</div>${feed(it)}</div>
 <div class="side3"><div class="row3"><b>상태</b>${QA.ST.map(s=>`<button class="chip" data-st="${s[0]}" style="${s[0]===it.status?`background:${s[1]};color:${s[2]};box-shadow:inset 0 0 0 1.5px ${s[2]}`:''}">${s[0]}</button>`).join('')}</div>
 <div class="row3"><b>심각도</b>${['높음','보통','낮음'].map(v=>`<button class="chip" data-sv="${v}" style="${v===it.sev?`background:${QA.SV[v]};color:#fff`:''}">${v}</button>`).join('')}</div>
 <div class="row3"><b>환경</b><span class="ed" contenteditable data-ed="env" style="padding:4px 6px">${E(it.env)||'—'}</span></div>
 <div class="nx">${next(it)?`<button class="btn pri" data-st="${next(it)}">${next(it)} →</button>`:''}<button class="btn">🔗 링크</button><button class="btn" data-close>접기 ▲</button></div></div></div>`},
4(it){const ci=FLOW.indexOf(it.status),L=W.list(),ix=L.indexOf(it);const when=s=>{if(s==='대기')return QA.rel(it.created);const e=(it.ev||[]).filter(x=>x.x.endsWith(s)).pop();return e?QA.rel(e.t):''};
 return `<div class="d4"><div class="bc"><button data-close>← ${E(W.proj().name)}</button><span>이슈 ${ix+1} / ${L.length}</span><span class="sp"></span><span class="nav"><button data-go="-1">‹ 이전</button> <button data-go="1">다음 ›</button></span></div>
 <h1 class="ed" contenteditable data-ed="title">${E(it.title)}</h1><div class="meta">${W.sev(it.sev)} ${it.sev} · ${it.type} · ${QA.rel(it.created)} 등록${it.status==='보류'?' · <b style="color:#b26a00">보류 중</b>':''}</div>
 <div class="track">${FLOW.map((s,i)=>`<button data-st="${s}" class="${i<ci?'done':i===ci?'cur':''}"><i>${i<ci?'✓':i+1}</i><b>${s}</b><small>${i<=ci?when(s):''}</small></button>`).join('')}</div>
 <div class="grid"><div><div class="card"><div class="lab">재현 절차·내용</div><div class="stepsv ed" contenteditable data-ed="steps" style="padding:0">${E(it.steps)}</div></div><div class="card"><div class="lab">기록·메모</div>${feed(it)}</div></div>
 <div class="card"><dl class="kv"><dt>심각도</dt><dd>${['높음','보통','낮음'].map(v=>`<button class="sv${v===it.sev?' on':''}" data-sv="${v}" style="--v:${QA.SV[v]}">${v}</button>`).join('')}</dd><dt>담당</dt><dd>${W.av(it.who)} ${it.who||'<span class="muted">없음</span>'}</dd><dt>환경</dt><dd class="ed" contenteditable data-ed="env">${E(it.env)||'—'}</dd><dt>구분</dt><dd>${it.type}</dd></dl>
 <div style="display:flex;gap:6px;margin-top:18px"><button class="btn" data-st="보류" style="flex:1">보류</button><button class="btn" style="flex:1">🔗 링크</button></div></div></div></div>`}};

const parse=t=>{const o={steps:[],exp:'',act:'',etc:[]};String(t||'').split('\n').forEach(l=>{const x=l.trim();if(!x)return;let m;if(m=x.match(/^\d+[.)]\s*(.*)/))o.steps.push(m[1]);else if(m=x.match(/^기대\s*결과\s*[:：]\s*(.*)/))o.exp=m[1];else if(m=x.match(/^실제\s*결과\s*[:：]\s*(.*)/))o.act=m[1];else o.etc.push(x)});return o};
const top=it=>`<div class="top"><span>${E(W.proj().name)} / 이슈</span><span class="sp"></span><button title="링크">🔗</button><button title="더보기">⋯</button><button data-close title="닫기">✕</button></div>`;
const nb=it=>`<div class="nextbar"><span class="muted" style="font-size:12.5px">고치면 바로 저장돼요</span><span class="sp"></span>${next(it)?`<button class="btn pri" data-st="${next(it)}">'${next(it)}'(으)로 넘기기 →</button>`:''}</div>`;
const stepsOl=o=>o.steps.length?`<ol class="sol">${o.steps.map(x=>`<li>${E(x)}</li>`).join('')}</ol>`:'<p class="muted">재현 절차가 없어요</p>';
const ea=o=>`<div class="ea"><div class="exp"><span>기대 결과</span>${E(o.exp)||'—'}</div><div class="act"><span>실제 결과</span>${E(o.act)||'—'}</div></div>`;

const SH={blank:'<div class="ph-s"><i></i></div>',ok:'<div class="ph-s ok"><i></i><b></b><b></b><b class="s"></b><b class="s"></b></div>',err:'<div class="ph-s ok"><i></i><b></b><div class="al">업로드에 실패했어요</div></div>',log:'<div class="lg-s"><span>[Auth] login 200 OK</span><span>[Token] save start…</span><span class="r">[Home] render: token=nil</span><span class="r">[Home] skip fetch /api/home</span><span>[Token] save done</span></div>'};
const shots=it=>(it.shots||[]).length?`<div class="shots">${it.shots.map(x=>`<figure>${SH[x.k]}<figcaption>${E(x.cap)}</figcaption></figure>`).join('')}<button class="addshot">+ 첨부</button></div>`:'<div class="shots"><button class="addshot big">+ 스크린샷·영상 첨부</button></div>';
const metaRows=it=>[['기기',it.device],['버전',it.ver],['재현',it.rate],['계정',it.account]].filter(x=>x[1]);
let tab='c';
R[5]=it=>{const o=parse(it.steps),x=QA.STM[it.status];return top(it)+`<div class="bd"><h1 class="ed" contenteditable data-ed="title">${E(it.title)}</h1>
 <div class="facts"><button data-cycle="status" style="--b:${x[1]};--c:${x[2]}"><small>상태</small><b class="st">${it.status} ▾</b></button><button data-cycle="sev"><small>심각도</small><b>${W.sev(it.sev)} ${it.sev}</b></button><button><small>담당</small><b>${W.av(it.who)} ${it.who||'없음'}</b></button><button><small>환경</small><b>${E(it.env)||'—'}</b></button>${metaRows(it).map(([k,v])=>`<button><small>${k}</small><b>${E(v)}</b></button>`).join('')}</div>
 <section class="sx"><h3>① 재현 절차</h3>${stepsOl(o)}</section><section class="sx"><h3>② 결과</h3>${ea(o)}</section><section class="sx"><h3>③ 스크린샷</h3>${shots(it)}</section>${o.etc.length?`<section class="sx"><h3>참고</h3><p>${o.etc.map(E).join('<br>')}</p></section>`:''}
 <section class="sx"><h3>기록·메모</h3>${feed(it)}</section></div>`+nb(it)};
R[6]=it=>{const o=parse(it.steps),x=QA.STM[it.status],n=it.notes.length;return top(it)+`<div class="bd"><h1 class="ed" contenteditable data-ed="title">${E(it.title)}</h1>
 <div class="sline"><span class="pill" style="--b:${x[1]};--c:${x[2]}">${it.status}</span>${W.sev(it.sev)}<span>${it.sev}</span><span class="muted">·</span>${W.av(it.who)}<span>${it.who||'담당 없음'}</span><span class="muted">· ${QA.rel(it.created)}</span></div>
 <div class="tabs6">${[['c','내용'],['n','기록·메모 '+(n||'')],['i','정보']].map(([k,t])=>`<button data-tab="${k}" class="${k===tab?'on':''}">${t}</button>`).join('')}</div>
 ${tab==='c'?`<h3 class="h6">재현 절차</h3>${stepsOl(o)}<h3 class="h6">결과</h3>${ea(o)}<h3 class="h6">스크린샷</h3>${shots(it)}${o.etc.length?`<h3 class="h6">참고</h3><p class="etc">${o.etc.map(E).join('<br>')}</p>`:''}`:tab==='n'?feed(it):`<dl class="props"><dt>상태</dt><dd>${QA.ST.map(s=>`<button class="chip" data-st="${s[0]}" style="${s[0]===it.status?`background:${s[1]};color:${s[2]};box-shadow:inset 0 0 0 1.5px ${s[2]}`:''}">${s[0]}</button>`).join('')}</dd><dt>심각도</dt><dd>${['높음','보통','낮음'].map(v=>`<button class="chip" data-sv="${v}" style="${v===it.sev?`background:${QA.SV[v]};color:#fff`:''}">${v}</button>`).join('')}</dd><dt>담당</dt><dd>${W.av(it.who)} ${it.who||'없음'}</dd><dt>환경</dt><dd class="ed" contenteditable data-ed="env">${E(it.env)}</dd><dt>구분</dt><dd>${it.type}</dd>${metaRows(it).map(([k,v])=>`<dt>${k}</dt><dd>${E(v)}</dd>`).join('')}<dt>등록</dt><dd>${QA.rel(it.created)}</dd></dl>`}</div>`+nb(it)};
R[7]=it=>{const o=parse(it.steps),x=QA.STM[it.status];return top(it)+`<div class="bd g7"><div class="m7"><h1 class="ed" contenteditable data-ed="title">${E(it.title)}</h1>
 <div class="flow7">${o.steps.map((s,i)=>`<div class="st7"><i>${i+1}</i><span>${E(s)}</span></div>`).join('')}<div class="st7 bad"><i>!</i><span><b>실제</b> ${E(o.act)||'—'}</span></div><div class="st7 good"><i>✓</i><span><b>기대</b> ${E(o.exp)||'—'}</span></div></div>
 ${o.etc.length?`<p class="etc">${o.etc.map(E).join('<br>')}</p>`:''}<h3 class="h6">스크린샷</h3>${shots(it)}<h3 class="h6" style="margin-top:24px">기록·메모</h3>${feed(it)}</div>
 <aside class="a7"><div class="lab">상태</div><button class="big7" data-cycle="status" style="--b:${x[1]};--c:${x[2]}">${it.status} ▾</button><div class="lab">심각도</div><div class="seg7">${['높음','보통','낮음'].map(v=>`<button data-sv="${v}" class="${v===it.sev?'on':''}" style="--v:${QA.SV[v]}">${v}</button>`).join('')}</div><div class="lab">담당</div><p>${W.av(it.who)} ${it.who||'없음'}</p><div class="lab">환경</div><p class="ed" contenteditable data-ed="env">${E(it.env)||'—'}</p>${metaRows(it).map(([k,v])=>`<div class="lab">${k}</div><p>${E(v)}</p>`).join('')}<div class="lab">구분</div><p>${it.type}</p><div class="lab">등록</div><p>${QA.rel(it.created)}</p></aside></div>`+nb(it)};
R[8]=it=>{const o=parse(it.steps),x=QA.STM[it.status];const row=(k,v,ed)=>`<div class="r8"><dt>${k}</dt><dd${ed?` class="ed" contenteditable data-ed="${ed}"`:''}>${v}</dd></div>`;return top(it)+`<div class="bd b8"><div class="eyebrow"><span class="pill" style="--b:${x[1]};--c:${x[2]}">${it.status}</span> ${it.type} · ${QA.rel(it.created)} 등록</div><h1 class="ed" contenteditable data-ed="title">${E(it.title)}</h1>
 <dl class="spec">${row('어디서',E(it.env)||'—','env')}${row('누가',`${W.av(it.who)} ${it.who||'담당 없음'}`)}${row('얼마나',`${W.sev(it.sev)} ${it.sev}${it.rate?` · ${E(it.rate)}`:''}`)}${it.device||it.ver?row('무엇으로',E([it.device,it.ver&&'앱 '+it.ver].filter(Boolean).join(' · '))):''}${it.account?row('계정',E(it.account)):''}${row('어떻게',stepsOl(o))}${row('기대',`<span class="good8">${E(o.exp)||'—'}</span>`)}${row('실제',`<span class="bad8">${E(o.act)||'—'}</span>`)}${o.etc.length?row('참고',`<span class="etc">${o.etc.map(E).join('<br>')}</span>`):''}${row('첨부',shots(it))}</dl>
 <h3 class="h6" style="margin-top:28px">기록·메모</h3>${feed(it)}</div>`+nb(it)};
const render=()=>{if(!cur||!host)return;const el=(D===1||D>=5)?host:D===2?host.firstElementChild:D===3?host.querySelector('td'):host;el.innerHTML=R[D](cur);bind(el,cur,render)};
W.open=it=>{if(host&&cur===it&&D===3){close();return}if(host){host.remove();host=null}cur=it;W.cur=it;
 if(D===1||D>=5){host=document.createElement('aside');host.className='d1 p'+D;document.body.appendChild(host)}
 else if(D===2){host=document.createElement('div');host.className='d2w';host.innerHTML='<div class="d2"></div>';host.onmousedown=e=>{if(e.target===host)close()};document.body.appendChild(host)}
 else if(D===3){const tr=document.querySelector(`tr[data-id="${it.id}"]`);document.querySelectorAll('tr.open').forEach(r=>r.classList.remove('open'));tr.classList.add('open');host=document.createElement('tr');host.className='xrow';host.innerHTML='<td colspan="5"></td>';tr.after(host)}
 else{const w=document.querySelector('.wrap');w.hidden=true;host=document.createElement('div');w.after(host);host.onclick=null;
  host.addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(!g)return;const L=W.list(),n=L[L.indexOf(cur)+ +g.dataset.go];if(n){cur=n;W.cur=n;render();scrollTo(0,0)}})}
 render()};
W.on(soft=>{if(D===3&&host&&cur){const tr=document.querySelector(`tr[data-id="${cur.id}"]`);if(tr){tr.classList.add('open');host.remove();tr.after(host)}else close()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&host)close()});
const n=document.createElement('nav');n.className='sw3';n.innerHTML=D>=5?'<span>문서형 패널 구조</span>'+[[5,'A 요약칸+섹션'],[6,'B 탭'],[7,'C 단계 흐름+옆 정보'],[8,'D 명세표']].map(([v,t])=>`<a href="?side=2&detail=${v}"${v===D?' class="on"':''}>${t}</a>`).join(''):'<span>이슈 상세</span>'+[[1,'1 문서형 패널'],[2,'2 가운데 2단'],[3,'3 행 펼침'],[4,'4 전체 페이지']].map(([v,t])=>`<a href="?side=2&detail=${v}"${v===D?' class="on"':''}>${t}</a>`).join('');document.body.appendChild(n);
setTimeout(()=>W.open(W.list()[0]),0);
})();
