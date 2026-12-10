// 사이드바 시안 4종: ?side=1..4
(()=>{const V=+(new URLSearchParams(location.search).get('side')||0);if(!V)return;
const css=document.createElement('style');css.textContent=`
.sw2{position:fixed;left:50%;bottom:62px;transform:translateX(-50%);z-index:50;display:flex;gap:3px;padding:4px;background:#fff;border-radius:14px;box-shadow:0 12px 32px -10px rgba(0,0,0,.3),0 0 0 1px #e5e8eb}
.sw2 a{color:#6b7684;text-decoration:none;font-size:12.5px;font-weight:700;padding:8px 12px;border-radius:10px;white-space:nowrap}.sw2 a.on{background:#191f28;color:#fff}.sw2 span{color:#b0b8c1;font-size:11.5px;font-weight:700;padding:8px 6px 8px 10px}
/* 1 rail */
.app.s1{grid-template-columns:76px 1fr}
.s1 .side{padding:14px 10px;align-items:center;gap:4px;background:#fff;overflow:visible}
.s1 .rl{display:grid;place-items:center;width:44px;height:30px;margin-bottom:6px}.s1 .rl img{width:40px}
.s1 .home1{border:0;background:#f2f4f6;width:44px;height:36px;border-radius:12px;font-size:15px;margin-bottom:6px}
.s1 .og{width:100%;display:flex;flex-direction:column;align-items:center;gap:4px;padding:10px 0;border-top:1px solid #f2f4f6}
.s1 .og .ol{font-size:11px;font-weight:800;color:var(--c);margin-bottom:2px}
.s1 .rb{position:relative;border:0;background:none;width:48px;height:48px;border-radius:14px;display:grid;place-items:center}
.s1 .rb:hover{background:#f2f4f6}
.s1 .rb .i{width:36px;height:36px;border-radius:11px;background:var(--t);display:grid;place-items:center;overflow:hidden;box-shadow:0 0 0 1px rgba(0,0,0,.05)}
.s1 .rb .i img{width:100%;height:100%;object-fit:cover}.s1 .rb .i img.ic{width:72%;height:72%;object-fit:contain}
.s1 .rb[aria-current]{background:#eef5ff}.s1 .rb[aria-current]::before{content:"";position:absolute;left:-10px;top:12px;bottom:12px;width:4px;border-radius:0 4px 4px 0;background:#3182f6}
.s1 .rb .b{position:absolute;top:2px;right:2px;min-width:18px;height:18px;border-radius:9px;background:#8b95a1;color:#fff;font-size:10.5px;font-weight:800;display:grid;place-items:center;padding:0 4px;box-shadow:0 0 0 2px #fff}
.s1 .rb .b.hot{background:#e5484d}
.s1 .rb .tip{position:absolute;left:58px;top:50%;transform:translateY(-50%);background:#191f28;color:#fff;font-size:12.5px;font-weight:700;padding:6px 10px;border-radius:8px;white-space:nowrap;opacity:0;pointer-events:none;transition:.12s;z-index:40}
.s1 .rb:hover .tip{opacity:1}
/* 2 org tabs */
.app.s2{grid-template-columns:268px 1fr}
.s2 .side{padding:18px 14px;background:#fff}
.s2 .ot{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;background:#f2f4f6;border-radius:14px;padding:4px;margin:4px 0 14px}
.s2 .ot button{border:0;background:none;border-radius:11px;padding:8px 2px 6px;display:flex;flex-direction:column;align-items:center;gap:4px;font-size:11.5px;font-weight:700;color:#8b95a1}
.s2 .ot button{flex-direction:row;justify-content:center;padding:9px 2px;font-size:12.5px}.s2 .ot .od{width:7px;height:7px;border-radius:50%;background:var(--c);opacity:.4}.s2 .ot button.on .od{opacity:1}
.s2 .ot button.on{background:#fff;color:#191f28;box-shadow:0 1px 3px rgba(17,24,39,.12)}.s2 .ot button.on img{filter:none;opacity:1}
.s2 .oh{display:flex;align-items:center;gap:8px;padding:2px 4px 10px}.s2 .oh img{height:26px}.s2 .oh small{margin-left:auto;font-size:12px;color:#8b95a1;font-weight:700}
.s2 .pc{width:100%;border:0;background:#f7f8fa;border-radius:16px;padding:12px;display:grid;grid-template-columns:40px 1fr;gap:4px 12px;text-align:left;margin-bottom:8px;align-items:center}
.s2 .pc:hover{background:#f2f4f6}.s2 .pc[aria-current]{background:#fff;box-shadow:0 0 0 2px #191f28}
.s2 .pc .i{grid-row:1/3;width:40px;height:40px;border-radius:12px;background:var(--t);display:grid;place-items:center;overflow:hidden}.s2 .pc .i img{width:100%;height:100%;object-fit:cover}.s2 .pc .i img.ic{width:72%;height:72%;object-fit:contain}
.s2 .pc b{font-size:14px}.s2 .pc small{font-size:12px;color:#8b95a1;font-weight:600}.s2 .pc small i{font-style:normal;color:#e5484d}
/* 3 search + pinned + accordion */
.app.s3{grid-template-columns:248px 1fr}
.s3 .side{padding:16px 12px}
.s3 .ps{display:flex;align-items:center;gap:6px;background:#fff;border-radius:10px;height:36px;padding:0 10px;box-shadow:0 0 0 1px #e5e8eb;margin:0 0 14px;color:#8b95a1;font-size:13px}.s3 .ps input{border:0;outline:none;flex:1;min-width:0;background:none}
.s3 .sec{font-size:11.5px;font-weight:800;color:#8b95a1;padding:10px 8px 4px;display:flex;align-items:center;gap:6px}
.s3 .acc{border:0;background:none;width:100%;display:flex;align-items:center;gap:8px;padding:10px 8px 6px;text-align:left}
.s3 .acc img{height:20px}.s3 .acc img.out{height:13px}.s3 .acc .chev{margin-left:auto;color:#b0b8c1;font-size:11px;transition:transform .15s}.s3 .acc.closed .chev{transform:rotate(-90deg)}
.s3 .acc em{font-style:normal;font-size:11px;color:#8b95a1;font-weight:700}
.s3 .pin{opacity:0;border:0;background:none;color:#b0b8c1;font-size:13px;padding:0 2px}.s3 .pj:hover .pin,.s3 .pin.on{opacity:1}.s3 .pin.on{color:#f59f00}
.s3 .me{margin-top:auto;display:flex;align-items:center;gap:8px;padding:12px 8px 0;border-top:1px solid #eef0f3;font-size:12.5px;font-weight:700}.s3 .me small{margin-left:auto;color:#1f8a4c;font-weight:700}
/* 4 status bars */
.app.s4{grid-template-columns:276px 1fr}
.s4 .side{padding:16px 12px}
.s4 .qv{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:0 0 8px}
.s4 .qv button{border:0;background:#fff;border-radius:12px;padding:10px 12px;text-align:left;box-shadow:0 0 0 1px #eceef1}
.s4 .qv button.on{box-shadow:0 0 0 2px #191f28}
.s4 .qv small{display:block;font-size:11.5px;color:#8b95a1;font-weight:700}.s4 .qv b{font-size:20px;letter-spacing:-.03em}
.s4 .gh2{display:flex;align-items:center;gap:8px;padding:14px 8px 6px}.s4 .gh2 img{height:20px}.s4 .gh2 img.out{height:13px}.s4 .gh2 small{margin-left:auto;font-size:11.5px;color:#8b95a1;font-weight:700}
.s4 .pr{width:100%;border:0;background:none;border-radius:12px;padding:8px;display:grid;grid-template-columns:28px 1fr auto;gap:3px 10px;align-items:center;text-align:left}
.s4 .pr:hover{background:#eef0f3}.s4 .pr[aria-current]{background:#fff;box-shadow:0 1px 3px rgba(17,24,39,.08),0 0 0 1px #eceef1}
.s4 .pr .i{grid-row:1/3;width:28px;height:28px;border-radius:8px;background:var(--t);display:grid;place-items:center;overflow:hidden}.s4 .pr .i img{width:100%;height:100%;object-fit:cover}.s4 .pr .i img.ic{width:72%;height:72%;object-fit:contain}
.s4 .pr b{font-size:13.5px;font-weight:600}.s4 .pr .n{font-size:12px;font-weight:800;color:#4e5968}.s4 .pr .n.hot{color:#e5484d}
.s4 .bar4{grid-column:2/4;display:flex;height:5px;border-radius:3px;overflow:hidden;background:#eef0f3;gap:1px}.s4 .bar4 i{display:block;height:100%}
.s4 .lg4{display:flex;gap:10px;font-size:11px;color:#8b95a1;padding:12px 8px 0;margin-top:auto;flex-wrap:wrap}.s4 .lg4 i{display:inline-block;width:8px;height:8px;border-radius:2px;margin-right:4px;vertical-align:0}
`;document.head.appendChild(css);
const app=document.querySelector('.app');app.classList.add('s'+V);
const pimg=p=>`<span class="i" style="--t:${p.tint}"><img class="${p.icon?'ic':''}" src="${p.img}" alt=""></span>`;
const open=k=>QA.issues.filter(i=>i.p===k&&QA.OPEN(i.status)),hot=k=>open(k).some(i=>i.sev==='높음');
let org=QA.projects.find(p=>p.k===W.sel).cat,pins=new Set(['jeju','night']),closed=new Set(),pq='',qv='';
const R={
1(){return `<div class="rl"><img src="../innohi-logo.png" alt="INNOHI"></div><button class="home1" title="처음 화면">⌂</button>`+QA.cats.map(c=>`<div class="og"><span class="ol" style="--c:${c.c}">${c.k==='dgu'?'동국대':c.k==='ssis'?'사보원':'외주'}</span>`+QA.of(c.k).map(p=>{const n=open(p.k).length;return `<button class="rb" data-k="${p.k}"${p.k===W.sel?' aria-current="page"':''}>${pimg(p)}${n?`<span class="b${hot(p.k)?' hot':''}">${n}</span>`:''}<span class="tip">${p.name}${n?` · 열림 ${n}`:''}</span></button>`}).join('')+'</div>').join('')},
2(){const c=QA.cats.find(x=>x.k===org),ps=QA.of(org),tot=ps.reduce((a,p)=>a+open(p.k).length,0);
 return `<div class="brand"><img src="../innohi-logo.png" alt="INNOHI"><b>QA</b></div><div class="ot">${QA.cats.map(x=>`<button data-org="${x.k}" class="${x.k===org?'on':''}" style="--c:${x.c}"><i class="od"></i>${x.k==='dgu'?'동국대':x.k==='ssis'?'사보원':'외주'}</button>`).join('')}</div>
 <div class="oh"><img src="${c.logo}" alt="${c.name}" style="${org==='out'?'height:15px':''}"><small>열림 ${tot}</small></div>`+ps.map(p=>{const o=open(p.k),h=o.filter(i=>i.sev==='높음').length;return `<button class="pc" data-k="${p.k}"${p.k===W.sel?' aria-current="page"':''}>${pimg(p)}<b>${p.name}</b><small>${o.length?`열림 ${o.length}`:'열린 이슈 없음'}${h?` · <i>높음 ${h}</i>`:''}</small></button>`}).join('')},
3(){const row=p=>{const n=open(p.k).length;return `<button class="pj" data-k="${p.k}"${p.k===W.sel?' aria-current="page"':''} style="--t:${p.tint}">${pimg(p)}${p.name}<span class="pin${pins.has(p.k)?' on':''}" data-pin="${p.k}" title="고정">★</span>${n?`<span class="n${hot(p.k)?' hot':''}">${n}</span>`:''}</button>`};
 const ql=pq.toLowerCase(),match=p=>!ql||p.name.toLowerCase().includes(ql);
 return `<div class="brand"><img src="../innohi-logo.png" alt="INNOHI"><b>QA</b></div><label class="ps">🔍<input id="pq" placeholder="프로젝트 찾기" value="${QA.esc(pq)}"><span class="kbd">⌘K</span></label>`+
 (ql?'':`<div class="sec">★ 고정</div>`+QA.projects.filter(p=>pins.has(p.k)).map(row).join(''))+
 QA.cats.map(c=>{const ps=QA.of(c.k).filter(match);if(!ps.length)return'';const cl=closed.has(c.k)&&!ql;return `<button class="acc${cl?' closed':''}" data-acc="${c.k}"><img class="${c.k}" src="${c.logo}" alt="${c.name}">${c.k==='out'?'<em>외주용역</em>':''}<span class="chev">▼</span></button>${cl?'':ps.map(row).join('')}`}).join('')+
 `<div class="me"><span class="av" style="--a:#3182f6">준학</span>이준학<small>● 모두 저장됨</small></div>`},
4(){const all=QA.issues.filter(i=>QA.OPEN(i.status));const mine=all.filter(i=>i.who==='이준학').length,hi=all.filter(i=>i.sev==='높음').length;
 const seg=k=>{const L=QA.issues.filter(i=>i.p===k),t=L.length||1;return ['대기','진행 중','수정 완료','재검증 통과'].map(s=>{const n=L.filter(i=>i.status===s).length;return n?`<i style="width:${n/t*100}%;background:${QA.STM[s][2]};opacity:${s==='재검증 통과'?.45:1}"></i>`:''}).join('')};
 return `<div class="brand"><img src="../innohi-logo.png" alt="INNOHI"><b>QA</b></div><div class="qv"><button data-qv="mine" class="${qv==='mine'?'on':''}"><small>내 담당</small><b>${mine}</b></button><button data-qv="hot" class="${qv==='hot'?'on':''}"><small>높음 전체</small><b style="color:#e5484d">${hi}</b></button></div>`+
 QA.cats.map(c=>{const t=QA.of(c.k).reduce((a,p)=>a+open(p.k).length,0);return `<div class="gh2"><img class="${c.k}" src="${c.logo}" alt="${c.name}">${c.k==='out'?'<span class="pill" style="--b:#e8f0ff;--c:#2f74e6;font-size:11px;padding:2px 7px">외주용역</span>':''}<small>${t}</small></div>`+QA.of(c.k).map(p=>{const n=open(p.k).length;return `<button class="pr" data-k="${p.k}"${p.k===W.sel?' aria-current="page"':''}>${pimg(p)}<b>${p.name}</b><span class="n${hot(p.k)?' hot':''}">${n||''}</span><span class="bar4">${seg(p.k)}</span></button>`}).join('')}).join('')+
 `<div class="lg4">${['대기','진행 중','수정 완료','재검증 통과'].map(s=>`<span><i style="background:${QA.STM[s][2]}"></i>${s}</span>`).join('')}</div>`}};
W.side=()=>{const el=document.querySelector('.side');el.innerHTML=R[V]();
 const pqi=el.querySelector('#pq');if(pqi&&pq){pqi.focus();pqi.setSelectionRange(pq.length,pq.length)}
 if(pqi)pqi.oninput=e=>{pq=e.target.value;W.side()};
 el.onclick=e=>{const pin=e.target.closest('[data-pin]');if(pin){e.stopPropagation();const k=pin.dataset.pin;pins.has(k)?pins.delete(k):pins.add(k);W.side();return}
  const a=e.target.closest('[data-acc]');if(a){const k=a.dataset.acc;closed.has(k)?closed.delete(k):closed.add(k);W.side();return}
  const o=e.target.closest('[data-org]');if(o){org=o.dataset.org;W.sel=QA.of(org)[0].k;W.cur=null;W.side();W.emit();return}
  const q=e.target.closest('[data-qv]');if(q){qv=qv===q.dataset.qv?'':q.dataset.qv;W.side();W.toast(qv?'모든 프로젝트의 '+(qv==='mine'?'내 담당':'높음')+' 이슈 보기 (시안)':'');return}
  const b=e.target.closest('[data-k]');if(b){W.sel=b.dataset.k;W.cur=null;W.side();W.emit()}}};
const n=document.createElement('nav');n.className='sw2';n.innerHTML='<span>사이드바</span>'+[[1,'1 아이콘 레일'],[2,'2 기관 탭'],[3,'3 검색·고정'],[4,'4 진행 막대']].map(([v,t])=>`<a href="?side=${v}"${v===V?' class="on"':''}>${t}</a>`).join('');document.body.appendChild(n);
})();
