// Built in Winter page logic. Program content lives in biw-data.js.
// Everything a player enters is saved in their own browser (localStorage).
// When they tap "Save to my journal", a short summary (first and last name, team, date, workout, exercises done,
// effort and their two notes) is also sent to the club's Built in Winter Google Sheet. Pain notes never leave the phone.
{
const $=id=>document.getElementById(id);
// Built in Winter Google Sheet (Apps Script web app). Set to "" to keep journals on the phone only.
const LOG_URL="https://script.google.com/macros/s/AKfycbx7aymLtAAjNrBnZyJIBQBrsrLjBBk23bp-Jw4YD2IF0BhpTI8TYGV6OuKp82hfbxuGbw/exec";
if(LOG_URL){const n1=document.querySelector("#mecard .note");if(n1)n1.textContent="Fill this in once. Your name and age group go with the workouts you send your coach.";
  const n2=[...document.querySelectorAll('[aria-labelledby="h-feel"] .note')].pop();if(n2)n2.innerHTML="Your journal saves on this phone as you type. When you tap <b>Save to my journal</b>, your coach gets your name, team, the date, the workout, how many exercises you did, how hard it was and your notes. Pain notes stay on this phone only. If something hurts, tell your coach.";}
const PFX=window.BIW_KEY||"ffcw_";
const store={get(k,d){try{const v=localStorage.getItem(PFX+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(PFX+k,JSON.stringify(v))}catch(e){}}};
const yt=q=>"https://www.youtube.com/results?search_query="+encodeURIComponent(q);
const isOff=t=>t==="off"||t==="rest";
const teamTrack=t=>/U1[3-6]/.test(t)?"dev":"mat";
const D=s=>new Date(s+"T00:00:00"),ymd=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
const now=new Date(),todayIdx=(now.getDay()+6)%7,todayKey=ymd(now);
const curWk=()=>{const t=D(todayKey);let k=CAL.findIndex(c=>t>=D(c.m)&&(t-D(c.m))<7*864e5);return k<0?(t<D(CAL[0].m)?0:CAL.length-1):k};
let S={track:"dev",prac:store.get("prac",window.BIW_PRAC||[1,3]),fut:store.get("fut",-1),tc:store.get("tc",-1),w:curWk(),sel:null,rpe:"",body:"",lk:null};
Object.defineProperty(S,"blk",{get(){return CAL[S.w].blk||1}});
let checks=store.get("chk",{});
const W1=CAL.find(c=>!c.preview)||CAL[0],W1TXT="Week 1 starts Monday, "+D(W1.m).toLocaleDateString(undefined,{month:"short",day:"numeric"})+".";
const inProgram=()=>{const t=D(todayKey);return t>=D(CAL[0].m)&&t<=new Date(D(CAL[CAL.length-1].m).getTime()+6*864e5)};

// Game day: a player marks any date as a game. In winter a game day works like a practice day (no jumping).
DT.game=["Game day","var(--blue2)"];SHORT.game="Game";
DAYNOTE.game="Winter game day: treat it like a practice day. Before the game: do the Mobility Before routine. After the game (or later today): core, push-ups and rows, calves and feet, then the Mobility After routine. No jumping today. Good luck!";
let games=store.get("games",{});
// A page can add its own day types (window.BIW_EXTRA) and fixed weeks (CAL entry "fix": 7 day types, Mon–Sun).
// Each extra type: {lbl, c (colour), sh (short label), note, sess:[{id,title,dose,items:[[name,dose,video search]]}]}.
// Item doses can step through the weeks with "a|b|c|d", picked by the CAL entry's "ph" (0, 1, 2, 3).
const XT=window.BIW_EXTRA||{};
Object.keys(XT).forEach(k=>{DT[k]=[XT[k].lbl,XT[k].c];SHORT[k]=XT[k].sh;DAYNOTE[k]=XT[k].note});
{const gw=document.createElement("div");gw.className="chips";gw.style.marginTop="8px";gw.innerHTML='<button type="button" id="gamebtn" aria-pressed="false"></button>';$("weekstrip").after(gw)}

function plan(w=S.w){
  const o=plan0(w),m=D(CAL[w].m);
  for(let d=0;d<7;d++){const x=new Date(m);x.setDate(m.getDate()+d);if(games[ymd(x)])o[d]="game"}
  return o;
}
function plan0(w){
  const c=CAL[w];
  if(c.custom&&window.BIW_WEEK){const o=window.BIW_WEEK(S.prac,S.fut,S.tc);(c.off||[]).forEach(d=>o[d]="off");return o}
  if(c.fix){const o=[...c.fix];(c.off||[]).forEach(d=>o[d]="off");return o}
  if(c.brk){const o=[...BREAK];(c.off||[]).forEach(d=>o[d]="off");return o}
  const bl=[...(c.off||[]),...(c.rec||[])];
  const out=basePlan(S.prac.filter(d=>!bl.includes(d)),bl);
  (c.off||[]).forEach(d=>out[d]="off");(c.rec||[]).forEach(d=>out[d]="rec");(c.test||[]).forEach(d=>out[d]="test");
  return out;
}
function basePlan(pr,bl){
  const p=new Set(pr),out=Array(7).fill("td");
  let rec=6;if(p.has(6)||bl.includes(6)){rec=-1;for(let d=5;d>=0;d--)if(!p.has(d)&&!bl.includes(d)){rec=d;break}}
  if(rec>=0)out[rec]="rest";
  const free=[0,1,2,3,4,5,6].filter(d=>!p.has(d)&&d!==rec&&!bl.includes(d));
  const gap=S.track==="mat"?2:3;let cap=S.track==="mat"?3:2;if(free.length>=2)cap=Math.min(cap,free.length-1);
  const legs=[];free.forEach(d=>{if(legs.length<cap&&(!legs.length||d-legs[legs.length-1]>=gap))legs.push(d)});
  free.forEach(d=>out[d]="cr");legs.forEach((d,k)=>out[d]=k===1?"lb":"la");
  return out;
}
const fmt=d=>d.toLocaleDateString(undefined,{month:"short",day:"numeric"});
const dose=(x,i)=>Array.isArray(x)?x[i]:x.includes("|")?x.split("|")[i]:x;
const it=(arr,i)=>arr.map(([n,d,q,cue])=>[n,dose(d,i),q,cue]);

function sessions(day){const o=sessions0(day),c=CAL[S.w];if(c&&c.brk&&CARDIO[day])o.push(CARDIO[day]);return o}
function sessions0(day){
  if(XT[day]){const ph=XT[day].sp&&window.BIW_SPDPH?window.BIW_SPDPH(dayDate()):(CAL[S.w].ph||0),wk=window.BIW_SPDWK?window.BIW_SPDWK(dayDate()):0;return XT[day].sess.map(x=>({...x,dose:dose(x.dose,ph),items:x.byWeek?x.byWeek[wk]:it(x.items,ph)}))}
  const blk=S.blk,i=(S.track==="mat"?2:0)+(blk-1),core=it(blk===1?CORE1:CORE2,i),band={id:"b",title:"Band warm-up",dose:BANDDOSE[day],items:BANDS};
  const fin={id:"c",title:"Core to finish",dose:"Pick any 4 and go through them 2 times",items:core.slice(0,4)};
  if(day==="test")return[{...band,dose:"Go through the list 1 time, 10 reps each"},{id:"t",title:"Tests",dose:"Rest 1–2 min between tests",items:[...TESTS.map(t=>[t.n,t.h+(t.lr?", each leg/side":""),t.q]),["Movement videos","Film yourself doing: split squat, single-leg RDL, side plank, side hop landing","lateral hop and stick"]]},{id:"m",title:"Mobility",dose:"10 min",items:[["Mobility: After routine","Tap Daily mobility above",""]]}];
  
  if(day==="off")return[{id:"b",title:"Optional bands",dose:"Go through the list 1 time, only if you feel like it",items:BANDS}];
  if(day==="td"||day==="game")return[{id:"pre",title:day==="game"?"Before the game":"Before practice",dose:"12 min · see Daily mobility",items:[["Mobility: Before routine","Bands, loosen up, get fast · tap Daily mobility above",""]]},{id:"c",title:"Core",dose:"Go through the list 2 times",items:core},{id:"u",title:"Push-ups & rows",dose:"5 min",items:it(UPPER,i)},{id:"f",title:"Calf & foot",dose:"5 min",items:CALF},{id:"m",title:day==="game"?"After the game":"After practice",dose:"10 min · see Daily mobility",items:[["Mobility: After routine","Bands reset, then 30-sec stretches · tap Daily mobility above",""],MOB[1]]}];
  if(day==="la")return[band,{id:"f",title:"Feet & ankles",dose:"8 min",items:it(FEET,i)},{id:"a",title:"Leg strength circuits",dose:"3 circuits, 2 exercises in each. Do the 2 exercises back to back, rest 1 minute, and repeat until all sets are done. Then start the next circuit. Finish all 3.",items:it(LEGA,i)},fin];
  if(day==="lb")return[band,{id:"j",title:"Jumps",dose:JNOTE[i]+" · freeze on every landing for 2 seconds",items:JUMPS[i]},{id:"l",title:"One-leg strength circuits",dose:"2 circuits, 2 exercises in each. Do the 2 exercises back to back, rest 1 minute, and repeat until all sets are done. Then start the next circuit. Finish all 2.",items:it(LEGB,i)},fin];
  if(day==="cr")return[band,{id:"f",title:"Feet & ankles",dose:"7 min",items:it(FEET,i)},{id:"c",title:"Core",dose:"Go through the list 2–3 times",items:core},{id:"u",title:"Push-ups & rows",dose:"5 min",items:it(UPPER,i)},{id:"r",title:"Injury-proofing",dose:"8 min",items:it(ROB,i)},...(blk===2?[{id:"p",title:"Fast core",dose:"Move as fast as you can, rest fully between sets",items:it(POWER,i)}]:[])];
  if(day==="rest")return[{id:"o",title:"Day off",dose:"Nothing required",items:[["Optional: light walk or stretching","10–20 min, only if you feel like it","easy full body stretching routine"]]}];
  return[band,{id:"m",title:"Stretching & balance",dose:"35 min",items:[["Full stretching routine","20 min, 12 stretches","dynamic mobility routine soccer players"],MOB[1]]}];
}
const curDay=()=>S.sel==null?(S.w===curWk()&&inProgram()?todayIdx:0):S.sel;
const dayDate=d=>{const x=D(CAL[S.w].m);x.setDate(x.getDate()+(d==null?curDay():d));return x};
const isTest=()=>(CAL[S.w].test||[]).includes(curDay());
const dayType=()=>plan()[curDay()];
const key=(s,k)=>`${ymd(dayDate())}|${dayType()}|${S.track}|${s}|${k}`;

function chips(el,opts,get,set){el.innerHTML=opts.map(([v,l])=>`<button type="button" data-v="${v}" aria-pressed="${get(v)}">${l}</button>`).join("");el.onclick=e=>{const b=e.target.closest("button");if(b){set(b.dataset.v);render()}}}

function render(){
  chips($("track"),TRACKS,v=>S.track===v,v=>{S.track=v;store.set("track",v)});
  {const fx=!!CAL[S.w].fix;$("prac").hidden=fx;const pn=$("pracfix");if(pn)pn.hidden=!fx;const po=$("pracnote");if(po)po.hidden=fx;const pf=$("pracfixw");if(pf)pf.hidden=!fx;const pl=$("praclab");if(pl)pl.hidden=fx}
  {const xw=$("w2opts");if(xw){xw.hidden=!CAL.some(x=>x.custom);if(!xw.dataset.o){xw.dataset.o=1;if(S.fut>=0||S.tc>=0)xw.open=true}}
   if($("fut"))chips($("fut"),[[-1,"None"],...DOW.map((d,k)=>[k,d])],v=>S.fut===+v,v=>{S.fut=+v;store.set("fut",S.fut)});
   if($("tc"))chips($("tc"),[[-1,"None"],...DOW.map((d,k)=>[k,d])],v=>S.tc===+v,v=>{S.tc=+v;store.set("tc",S.tc)});}
  chips($("prac"),DOW.map((d,k)=>[k,d]),v=>S.prac.includes(+v),v=>{v=+v;S.prac=S.prac.includes(v)?S.prac.filter(x=>x!==v):[...S.prac,v].sort();store.set("prac",S.prac)});
  const P=plan(),DL=store.get("days",{}),c=CAL[S.w];
  if(ymd(dayDate())!==S.lk)loadDay();
  $("weekstrip").innerHTML=P.map((t,d)=>{const dt=dayDate(d),k=ymd(dt);return `<button type="button" data-d="${d}" class="${k===todayKey?"today":""} ${DL[k]&&DL[k].tot&&DL[k].done>=DL[k].tot?"done":""}" aria-pressed="${d===curDay()}" style="--c:${DT[t][1]}" aria-label="${DOW[d]} ${fmt(dt)} ${DT[t][0]}"><b>${DOW[d]}</b><small>${dt.getDate()}</small><i></i><span>${SHORT[t]}</span></button>`}).join("");
  const t0=D(todayKey);
  $("prevbanner").hidden=!CAL[curWk()].preview||!inProgram();{const q=CAL[curWk()];if(q.preview){const a=D(q.m),b=D(q.m);b.setDate(b.getDate()+6);$("prevbanner").innerHTML=`<b>${q.lbl} · ${fmt(a)}–${fmt(b)}.</b> ${q.pb} <b>${W1TXT}</b>`}}
  $("wkline").textContent=t0<D(CAL[0].m)?(CAL[0].preview?(CAL[0].lbl||"Preview week")+" starts Monday, "+fmt(D(CAL[0].m))+". ":"")+W1TXT:!inProgram()?(window.BIW_DONE||"Program complete. Nice work."):`${c.preview?c.lbl:c.wk?"Week "+c.wk+" of "+NWK:"Break week"} · ${fmt(D(c.m))}–${fmt(dayDate(6))} · ${c.f}`;
  $("cal").innerHTML=CAL.map((x,k)=>{const s=D(x.m),e=new Date(s);e.setDate(s.getDate()+6);const ws=x.preview?(x.lbl?x.lbl.split(" ")[0]:"Preview"):x.wk?"Wk "+x.wk:"Break";return `<li class="${k===S.w?"now":""}" data-k="${k}" role="button" tabindex="0"><b>${ws}</b><span>${x.f}</span><em>${fmt(s)}–${fmt(e)}</em></li>`}).join("");
  $("brk").hidden=!c.brk;
  $("preview").hidden=!c.preview;if(c.pn)$("preview").textContent=c.pn;
  $("testcard").hidden=!isTest();
  if(isTest())$("testline").textContent=TESTN[c.wk]+" · "+fmt(dayDate())+". Do these after the band warm-up, before anything tiring.";
  const t=dayType();
  $("deload").hidden=!c.deload;
  const gameNext=curDay()<6&&P[curDay()+1]==="game";
  $("pretrain").hidden=!(t==="lb"&&(gameNext||S.prac.includes((curDay()+1)%7)));
  $("pretrain").textContent="You have "+(gameNext?"a game":"practice")+" tomorrow, so only do half of the jumps today.";
  const g=!!games[ymd(dayDate())];
  $("gamebtn").setAttribute("aria-pressed",String(g));
  $("gamebtn").textContent=g?"⚽ Game day ✓ · tap to undo":"⚽ Game on "+DOW[curDay()]+" "+fmt(dayDate())+"? Mark it as a game day";
  $("daynote").textContent=(ymd(dayDate())===todayKey?"Today":DOW[curDay()]+" "+fmt(dayDate()))+" · "+(c.preview&&t!=="game"?"Preview · ":"")+DT[t][0]+". "+DAYNOTE[t]+(c.preview&&!isOff(t)&&t!=="game"?" "+c.dn:"");
  $("hwrap").hidden=S.track!=="dev";
  listRender(t);
  {const pl=$("printlink");if(pl)pl.hidden=t!=="w2str"}
  $("feelday").textContent="For "+(ymd(dayDate())===todayKey?"today":DOW[curDay()]+" "+fmt(dayDate()))+" · "+DT[t][0]+". Tap a different day in My week to change it.";
  $("rpe").innerHTML=EFF.map(v=>`<button type="button" data-v="${v}" aria-pressed="${S.rpe===v}">${v}</button>`).join("");
  $("body").innerHTML=["Felt good","A bit sore","Very sore","Pain"].map(v=>`<button type="button" data-v="${v}" aria-pressed="${S.body===v}">${v}</button>`).join("");
  $("painwrap").hidden=S.body!=="Pain";
  update();
}
// Today's session as fold-down blocks: one block open at a time, so the whole session fits on a phone screen.
// The first block with something left to tick opens by itself; finishing a block opens the next one.
const blkDone=s=>s.items.filter((_,k)=>checks[key(s.id,k)]).length;
function listRender(t){
  const ss=sessions(t),dk=ymd(dayDate())+"|"+t+"|"+S.track;
  if(S.openKey!==dk){S.openKey=dk;const f=ss.find(s=>blkDone(s)<s.items.length);S.open=f?f.id:null}
  const mins=ss.reduce((a,s)=>a+(s.min&&s.id!=="t"?s.min:0),0);
  $("list").innerHTML=(mins?`<p class="note tmin">${mins} min of work · ${ss.length} blocks · tap a block to open it</p>`:"")+ss.map(s=>{const n=s.items.length,dn=blkDone(s);
    return `<details class="sec blk${dn===n?" full":""}" data-id="${s.id}"${S.open===s.id?" open":""}><summary><span class="bt">${s.title}</span>${s.min?`<span class="bm">${s.min} min</span>`:""}<span class="bc">${dn}/${n}</span><small>${s.dose}</small></summary>${s.items.map(([n,d,q,cue],k)=>{const c=checks[key(s.id,k)];return `<div class="item${c?" done":""}"><label><input type="checkbox" data-k="${key(s.id,k)}"${c?" checked":""}><span class="tx"><span class="n">${n}</span> <span class="d">${d}</span>${cue?`<em class="cue">${cue}</em>`:""}</span></label>${q?`<a href="${yt(q)}" target="_blank" rel="noopener" aria-label="Watch ${n.replace(/"/g,"")}">▶</a>`:""}</div>`}).join("")}</details>`}).join("");
}
const TIDS=TESTS.flatMap(t=>t.lr?[t.id+"L",t.id+"R"]:[t.id]);
const FIELDS=["did","pain","height","note",...TIDS];
$("testin").innerHTML=TESTS.map(t=>`<div class="trow"><div class="tl">${t.n} (${t.u})<small>${t.h}</small></div>${t.lr?`<label><span class="lab">Left</span><input id="${t.id}L" type="number" inputmode="decimal" min="0"></label><label><span class="lab">Right</span><input id="${t.id}R" type="number" inputmode="decimal" min="0"></label>`:`<label style="grid-column:span 2"><span class="lab">Result</span><input id="${t.id}" type="number" inputmode="decimal" min="0"></label>`}</div>`).join("");
const tv2=(f,t)=>t.lr?(f[t.id+"L"]||f[t.id+"R"]?`${f[t.id+"L"]||"–"}/${f[t.id+"R"]||"–"}`:""):(f[t.id]||"");
function loadDay(){const k=ymd(dayDate()),x=store.get("days",{})[k]||{};S.lk=k;S.rpe=typeof x.rpe==="string"?x.rpe:"";S.body=x.body||"";FIELDS.forEach(f=>$(f).value=(x.f||{})[f]||"")}
function counts(day,dt){let tot=0,done=0;const k0=ymd(dt);sessions(day).forEach(s=>s.items.forEach((_,k)=>{tot++;if(checks[`${k0}|${day}|${S.track}|${s.id}|${k}`])done++}));return{tot,done}}
function saveDay(r){const DL=store.get("days",{}),k=ymd(dayDate()),f={};FIELDS.forEach(id=>{if($(id).value.trim())f[id]=$(id).value.trim()});DL[k]={t:dayType(),done:r.done,tot:r.tot,rpe:S.rpe,body:S.body,f};store.set("days",DL)}
function update(){
  const r=counts(dayType(),dayDate());
  $("cnt").textContent=r.done+"/"+r.tot;$("prog").style.width=(r.tot?r.done/r.tot*100:0)+"%";
  saveDay(r);progress();hist();
  return r;
}
function progress(){
  const DL=store.get("days",{}),offs=new Set(),P0=CAL.find(c=>!c.preview),first=P0.m;
  CAL.forEach((c,w)=>{if(c.preview)return;plan(w).forEach((t,d)=>{if(isOff(t)){const x=D(c.m);x.setDate(x.getDate()+d);offs.add(ymd(x))}})});
  const total=CAL.filter(c=>!c.preview).length*7-offs.size,ok=k=>DL[k]&&DL[k].done>0&&k>=first&&!offs.has(k);
  const logged=Object.keys(DL).filter(ok).length,full=Object.keys(DL).filter(k=>ok(k)&&DL[k].done>=DL[k].tot).length;
  let s=0;const x=D(todayKey);if(!ok(ymd(x)))x.setDate(x.getDate()-1);
  for(let g=0;g<90;g++){const k=ymd(x);if(k<first)break;if(offs.has(k)){x.setDate(x.getDate()-1);continue}if(ok(k)){s++;x.setDate(x.getDate()-1)}else break}
  $("stats").innerHTML=[[s,"day streak"],[logged,"days logged"],[full,"full sessions"]].map(([v,l])=>`<div><b>${v}</b><span>${l}</span></div>`).join("");
  $("pbar").style.width=Math.min(100,logged/total*100)+"%";
  $("pnote").textContent=`${logged} of ${total} workout days logged. Counting starts Week 1 (Mon ${fmt(D(W1.m))}). Days off and holidays don't break your streak.`;
  const TD=[];CAL.forEach(c=>(c.test||[]).forEach(d=>{const y=D(c.m);y.setDate(y.getDate()+d);TD.push(ymd(y))}));
  const num=(f,t)=>t.lr?(+f[t.id+"L"]||0)+(+f[t.id+"R"]||0):(+f[t.id]||0);
  const weak=[];
  $("tres").innerHTML=!TD.length?"":`<tr><th>Test</th><th>First</th><th>Middle</th><th>Final</th><th>Change</th></tr>`+TESTS.map(t=>{
    const fs=TD.map(k=>(DL[k]||{}).f||{}),vals=fs.map(f=>tv2(f,t));
    let ch="";const b=num(fs[0],t),li=[2,1].find(i=>num(fs[i],t));
    if(b&&li){const pc=Math.round((num(fs[li],t)-b)/b*100);ch=`<span class="${pc>=0?"up":"dn"}">${pc>=0?"+":""}${pc}%</span>`}
    const lf=[...fs].reverse().find(f=>num(f,t));
    if(t.lr&&lf){const L=+lf[t.id+"L"]||0,Rr=+lf[t.id+"R"]||0;if(L&&Rr&&Math.min(L,Rr)/Math.max(L,Rr)<0.9)weak.push(`${t.n} (${L<Rr?"left":"right"})`)}
    return `<tr><td>${t.n}${t.lr?" L/R":""}</td>${vals.map(v=>`<td>${v||"–"}</td>`).join("")}<td>${ch||"–"}</td></tr>`}).join("");
  $("tnote").textContent=weak.length?"Do a few extra reps on your weaker side: "+weak.join(", ")+". It's normal for one side to be a bit weaker. It's something to work on, not a problem.":(window.BIW_TNOTE||"No testing during Built in Winter. Fitness testing is the first week of February.");
}
function mobRender(){
  const m=S.mob||"pre",L=m==="pre"?MOBPRE:MOBPOST;
  $("mobmode").innerHTML=[["pre","Before · 12 min"],["post","After · 10 min"]].map(([v,l])=>`<button type="button" data-v="${v}" aria-pressed="${m===v}">${l}</button>`).join("");
  $("moblist").innerHTML=L.map(s=>`<div class="sec"><h3>${s.t}<small>${s.d}</small></h3>${s.items.map(([n,d])=>`<div class="item"><span style="flex:1"><span class="n">${n}</span><span class="d">${d}</span></span></div>`).join("")}</div>`).join("");
}
// Library tab: every supplemental workout as fold-down blocks (window.BIW_LIB, set by the page or biw-data.js).
function foldGroups(el,groups,ph=0,wk=0){
  el.innerHTML=groups.map(g=>(g.g?`<h3 class="lg">${g.g}</h3>`:"")+(g.note?`<p class="note" style="margin-top:0">${g.note}</p>`:"")+g.list.map(s0=>{const s=s0.byWeek?{...s0,items:s0.byWeek[wk]}:s0;return `<details class="sec blk lib"><summary><span class="bt">${s.title}</span>${s.min?`<span class="bm">${s.min} min</span>`:""}<span class="bc"></span><small>${dose(s.dose,ph)}</small></summary>${s.items.map(([n,d,q,cue])=>`<div class="item"><span class="tx" style="flex:1"><span class="n">${n}</span> <span class="d">${dose(d,ph)}</span>${cue?`<em class="cue">${cue}</em>`:""}</span>${q?`<a href="${yt(q)}" target="_blank" rel="noopener" aria-label="Watch ${n.replace(/"/g,"")}">▶</a>`:""}</div>`).join("")}</details>`}).join("")).join("");
  el.onclick=e=>{const sm=e.target.closest("summary");if(!sm)return;e.preventDefault();const d=sm.parentElement,o=!d.open;el.querySelectorAll("details").forEach(x=>x.open=false);d.open=o;if(o)d.scrollIntoView({block:"nearest",behavior:"smooth"})};
}
// Library tab (window.BIW_LIB from biw-data.js): category buttons with icons, two columns.
  // "Full sessions" lists ready-made workouts built from blocks; every other category lists each block once.
  const LIBICON={
    ses:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9z"/><path d="M8.5 13l2.5 2.5 4.5-5"/>',
    wu:'<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/>',
    sc:'<path d="M3 9v6M6 7v10M18 7v10M21 9v6M6 12h12"/>',
    sp:'<path d="M13 2L5 14h6l-1 8 8-12h-6z"/>',
    cd:'<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/><path d="M6 12h3l1.5-2.5 2 5 1.5-2.5h4"/>',
    tc:'<circle cx="12" cy="12" r="9"/><path d="M12 8.5l3.3 2.4-1.3 3.9h-4l-1.3-3.9z"/><path d="M12 3v5.5M20.6 9.6l-5.3 1.3M17 19.3l-3-4.5M7 19.3l3-4.5M3.4 9.6l5.3 1.3"/>'};
  const ico=k=>`<svg class="li" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${LIBICON[k]||""}</svg>`;
  let libCat=null;
  const blkHtml=s=>`<details class="sec blk lib" data-k="${s.key||""}"><summary><span class="bt">${s.title}</span>${s.min?`<span class="bm">${s.min} min</span>`:""}<span class="bc"></span><small>${dose(s.dose,0)}${s.eq?`<span class="eq">Need: ${s.eq}</span>`:""}</small></summary>${s.items.map(([n,d,q,cue])=>`<div class="item"><span class="tx" style="flex:1"><span class="n">${n}</span> <span class="d">${dose(d,0)}</span>${cue?`<em class="cue">${cue}</em>`:""}</span>${q?`<a href="${yt(q)}" target="_blank" rel="noopener" aria-label="Watch ${n.replace(/"/g,"")}">▶</a>`:""}</div>`).join("")}</details>`;
  function libRender(){const L=window.BIW_LIB,el=$("liblist"),cx=$("libcats");if(!L||!el)return;
    if(!L.cats){if(cx)cx.hidden=true;return foldGroups(el,L)}
    if(!libCat)libCat=L.cats[0][0];
    if(cx){cx.hidden=false;cx.innerHTML=L.cats.map(([id,n,ic])=>`<button type="button" data-v="${id}" aria-pressed="${id===libCat}">${ico(ic)}<span>${n}</span></button>`).join("");
      cx.onclick=e=>{const b=e.target.closest("button");if(b){libCat=b.dataset.v;libRender()}}}
    const B=L.blocks;
    el.innerHTML=libCat==="ses"
      ? `<p class="note" style="margin-top:0">Ready-made workouts. Open one, then open each block as you go. Each block also lives in its own category.</p>`+L.sessions.map(s=>`<details class="sec blk lib ses"><summary><span class="bt">${s.title}</span><span class="bm">${s.min} min</span><span class="bc"></span><small>${s.note}</small></summary><div class="sesb">${s.b.map(k=>blkHtml(B[k])).join("")}</div></details>`).join("")
      : Object.values(B).filter(b=>b.cat===libCat).map(blkHtml).join("");
    el.onclick=e=>{const sm=e.target.closest("summary");if(!sm)return;e.preventDefault();const d=sm.parentElement,o=!d.open;
      [...d.parentElement.children].forEach(x=>{if(x.tagName==="DETAILS")x.open=false});d.open=o;if(o)d.scrollIntoView({block:"nearest",behavior:"smooth"})};
  }
  // Speed tab: the 10-week Speed & Agility program (window.BIW_SPEED). Pick a week to see that week's team and solo sessions.
function spdRender(){
  const P=window.BIW_SPEED,el=$("spdlist"),wk=$("spdweeks");if(!P||!el||!wk)return;
  const st=D(P.start),cur=Math.max(0,Math.min(P.weeks-1,Math.floor((D(todayKey)-st)/6048e5)));
  if(S.sw==null)S.sw=cur;
  wk.innerHTML=Array.from({length:P.weeks},(_,k)=>`<button type="button" data-v="${k}" aria-pressed="${S.sw===k}"${k===cur?' class="now"':""}>${k+1}</button>`).join("");
  wk.onclick=e=>{const b=e.target.closest("button");if(b){S.sw=+b.dataset.v;spdRender()}};
  const a=new Date(st);a.setDate(st.getDate()+7*S.sw);const z=new Date(a);z.setDate(a.getDate()+6);
  $("spdline").textContent=`Week ${S.sw+1} of ${P.weeks} · ${fmt(a)}–${fmt(z)} · ${P.phases[S.sw]}`;
  const ph=window.BIW_SPDPH(a);
  foldGroups(el,[{g:"With your team · 75 min",note:"Your coaches run this one. Tick it on your Speed day in My program.",list:P.team},{g:"On your own · 35 min",note:"Your second session of the week. About 10 yards and 4 markers.",list:P.solo}],ph,S.sw);
}
function hist(){
  const DL=store.get("days",{}),esc=v=>String(v).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);
  const ks=Object.keys(DL).filter(k=>{const x=DL[k];return x&&(x.done>0||x.rpe||x.body||Object.keys(x.f||{}).length)}).sort().reverse();
  $("hist").innerHTML=ks.map(k=>{const x=DL[k],f=x.f||{},dt=D(k),bits=[];
    if(x.tot)bits.push(`${x.done}/${x.tot} exercises`);if(x.rpe)bits.push(x.rpe);if(x.body)bits.push(x.body+(x.body==="Pain"&&f.pain?" – "+f.pain:""));
    const txt=[f.did,f.note&&"Next time: "+f.note].filter(Boolean).join("\n");
    return `<li tabindex="0" data-k="${k}"><div class="jh"><span>${dt.toLocaleDateString(undefined,{weekday:"short",month:"short",day:"numeric"})}</span><span>${esc((DT[x.t]||[x.t||""])[0])}</span></div>${bits.length?`<div class="jd">${esc(bits.join(" · "))}</div>`:""}${txt?`<div class="jt">${esc(txt)}</div>`:""}</li>`}).join("");
  $("histempty").hidden=ks.length>0;
}

$("gamebtn").onclick=()=>{const k=ymd(dayDate());if(games[k])delete games[k];else games[k]=1;store.set("games",games);render()};
$("weekstrip").onclick=e=>{const b=e.target.closest("button");if(!b)return;S.sel=+b.dataset.d;render()};
$("list").addEventListener("change",e=>{const k=e.target.dataset.k;if(!k)return;if(e.target.checked)checks[k]=1;else delete checks[k];store.set("chk",checks);e.target.closest(".item").classList.toggle("done",e.target.checked);
  const bl=e.target.closest(".blk"),ss=sessions(dayType()),s=ss.find(x=>x.id===bl.dataset.id),dn=blkDone(s),full=dn===s.items.length;
  bl.querySelector(".bc").textContent=dn+"/"+s.items.length;bl.classList.toggle("full",full);
  if(full&&e.target.checked){const nx=ss.slice(ss.indexOf(s)+1).find(x=>blkDone(x)<x.items.length);S.open=nx?nx.id:null;listRender(dayType());const o=nx&&$("list").querySelector(`[data-id="${nx.id}"]`);if(o)o.scrollIntoView({block:"nearest",behavior:"smooth"})}
  update()});
$("list").addEventListener("click",e=>{const sm=e.target.closest("summary");if(!sm)return;e.preventDefault();const id=sm.parentElement.dataset.id;S.open=S.open===id?null:id;
  $("list").querySelectorAll(".blk").forEach(d=>d.open=d.dataset.id===S.open);const o=S.open&&sm.parentElement;if(o)o.scrollIntoView({block:"nearest",behavior:"smooth"})});
$("rpe").onclick=e=>{const b=e.target.closest("button");if(b){S.rpe=S.rpe===b.dataset.v?"":b.dataset.v;render()}};
$("body").onclick=e=>{const b=e.target.closest("button");if(b){S.body=b.dataset.v;render()}};
{const v=store.get("name",null);if(v!=null)$("name").value=v;$("name").addEventListener("input",()=>{store.set("name",$("name").value);update()})}
const tv=store.get("team",null);{const ops=[...$("team").options].map(o=>o.value);$("team").value=ops.includes(tv)?tv:ops[0];S.track=teamTrack($("team").value)}
$("team").addEventListener("change",()=>{store.set("team",$("team").value);S.track=teamTrack($("team").value);store.set("track",S.track);render()});
$("cal").onclick=e=>{const li=e.target.closest("li");if(!li)return;S.w=+li.dataset.k;S.sel=null;render()};
$("cal").onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();e.target.click()}};
FIELDS.forEach(id=>$(id).addEventListener("input",update));
$("savej").addEventListener("click",()=>{const r=update();
  const name=$("name").value.trim(),msg="Saved to your journal ✓ "+fmt(dayDate());
  if(!LOG_URL){$("jstatus").textContent=msg;return}
  if(name.split(/\s+/).length<2){$("jstatus").textContent=msg+". Add your first and last name in Player info so your coach gets it too.";$("mecard").open=true;return}
  const body={program:/U1[34]/.test($("team").value)?"U13/U14":"HSB",team:$("team").value,name,date:ymd(dayDate()),workout:DT[dayType()][0],done:r.done,total:r.tot,effort:S.rpe,did:$("did").value,note:$("note").value};
  $("jstatus").textContent=msg+". Sending to your coach…";
  try{fetch(LOG_URL,{method:"POST",mode:"no-cors",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(body)}).then(()=>{$("jstatus").textContent=msg+" and sent to your coach ✓"}).catch(()=>{$("jstatus").textContent=msg+". Couldn't reach your coach right now. Tap Save again later."})}catch(e){$("jstatus").textContent=msg}
});
$("hist").onclick=e=>{const li=e.target.closest("li");if(!li)return;const k=li.dataset.k,w=CAL.findIndex(c=>{const a=D(c.m),b=D(c.m);b.setDate(b.getDate()+7);return D(k)>=a&&D(k)<b});if(w<0)return;S.w=w;S.sel=Math.round((D(k)-D(CAL[w].m))/864e5);render();window.scrollTo({top:$("h-week").getBoundingClientRect().top+scrollY-12,behavior:"smooth"})};
$("hist").onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();e.target.click()}};
$("mobmode").onclick=e=>{const b=e.target.closest("button");if(b){S.mob=b.dataset.v;mobRender()}};
render();hist();mobRender();libRender();spdRender();

// Fold the player info box once a name is saved
setTimeout(()=>{if($("name").value.trim())$("mecard").open=false},200);

// Tabs: My program / Speed & acceleration
const m=$("main"),bs=[...document.querySelectorAll(".tabs button")];
const show=(t,scroll)=>{m.classList.toggle("speed",t==="speed");m.classList.toggle("lib",t==="lib");bs.forEach(b=>b.setAttribute("aria-selected",String(b.dataset.t===t)));store.set("tab",t);if(scroll)window.scrollTo({top:0})};
bs.forEach(b=>b.addEventListener("click",()=>show(b.dataset.t,true)));
{const h=location.hash.slice(1),st=store.get("tab","prog"),ok=t=>bs.some(b=>b.dataset.t===t);show(ok(h)?h:ok(st)?st:"prog",false)}
}