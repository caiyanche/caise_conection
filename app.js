{
/* ========== basics ========== */
const $=s=>document.querySelector(s);
const PH=$('#phone'),V=$('#view'),LY=$('#layer');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const IMG=id=>`img/${id}.webp`;
const CR={};CREATURES.forEach((c,i)=>CR[c.id]={...c,no:i+1});
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const mmss=ms=>{const s=Math.max(0,Math.round(ms/1000));return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')};
const comma=n=>n.toLocaleString('en-US');
const zh=f=>(FAM[f]||{zh:'?'}).zh;
const today=()=>{const d=new Date();return `${d.getMonth()+1} 月 ${d.getDate()} 日`};
const dkey=()=>new Date().toDateString();
let SC=1;
if(window.CanvasRenderingContext2D&&!CanvasRenderingContext2D.prototype.roundRect)CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h){this.rect(x,y,w,h)};
const WB=$('#watch'),VT=$('#vt');let VIEW='phone',WIDE=false,MODE=null;
function fit(){const w=innerWidth,h=innerHeight;
 const place=(el,dx,show)=>{el.style.position='absolute';el.style.left='50%';el.style.top='50%';el.style.transform=`translate(calc(-50% + ${dx}px),-50%) scale(${SC})`;el.style.display=show?'block':'none'};
 if(MODE==='watch'){SC=Math.min(w/390,h/440);place(WB,0,true);PH.style.display='none';VT.style.display='none';return}
 WIDE=MODE==='both'&&w>=760&&w/h>1.05;
 SC=WIDE?Math.min((w-40)/800,h/844):Math.min(w/390,h/844);
 place(PH,WIDE?-205*SC:0,MODE!=='both'||WIDE||VIEW==='phone');place(WB,WIDE?205*SC:0,MODE==='both'&&(WIDE||VIEW==='watch'));
 VT.style.display=MODE==='both'&&!WIDE?'grid':'none'}
addEventListener('resize',fit);

const IC={
 back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 5.5L8 12l6.5 6.5"/></svg>',
 x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg>',
 pause:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="7" y="5.5" width="3.4" height="13" rx="1"/><rect x="13.6" y="5.5" width="3.4" height="13" rx="1"/></svg>',
 check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
 pen:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 20l1-4.5L15.5 5l3.5 3.5L8.5 19z M13.5 7l3.5 3.5"/></svg>',
 clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
 lock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="5.5" y="10.5" width="13" height="9.5" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 017 0v2.5"/></svg>',
 phone:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="6.5" y="3" width="11" height="18" rx="2.5"/><path d="M10.5 17.5h3" stroke-linecap="round"/></svg>',
 watch:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><rect x="7" y="7" width="10" height="10" rx="2.5"/><path d="M9 7l.8-4h4.4L15 7M9 17l.8 4h4.4L15 17"/></svg>',
 refresh:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 12a6.5 6.5 0 1 0 2-4.7"/><path d="M5 4v4h4"/></svg>',
 plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
 tl:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M15 6v12l-8-6z"/></svg>',
 tr:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 6v12l8-6z"/></svg>',
 down:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 9h12l-6 7z"/></svg>',
 bang:'<b style="font-size:13px">!</b>'
};

/* ========== state ========== */
const KEY='caise_app_v1';
function defState(){
 const c=(n,where,who,first)=>({n,first:first||'12 月 8 日',where,who});
 return{
  account:null,lastId:'',
  users:[{name:'Ru.',avatar:'b04'},{name:'Yubi',avatar:'b02'}],cur:1,music:.5,sfx:.5,lang:'zh-Hant',
  watches:[],watchSel:null,
  coll:{a04:c(2,'吸到粉紅色時','孩子的手環','12 月 2 日'),b02:c(1,'吸到橙色時','孩子的手環','12 月 3 日'),a14:c(1,'吸到藍色時','家長的手機','12 月 3 日'),
   b08:c(1,'吸到紫色時','孩子的手環','12 月 5 日'),a19:c(2,'吸到粉紅色時','孩子的手環','12 月 6 日'),b17:c(1,'吸到橙色時','家長的手機','12 月 6 日'),
   a10:c(4,'吸到紅色時','孩子的手環','12 月 8 日'),b20:c(1,'吸到粉紅色時','孩子的手環','12 月 9 日'),a08:c(3,'吸到粉紅色時','孩子的手環','12 月 10 日'),b19:c(1,'吸到黃色時','家長的手機','12 月 11 日')},
  shelf:['b19',null,null],
  inv:{red:2,yellow:2,blue:3,green:2,orange:1,purple:1,pink:1},
  todayKey:dkey(),todayList:['#E8553A','#F2C14E','#3D7FD9'],
  forest:0,tetBest:1580
 };
}
let S;
try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!S||!S.users)S=defState();
let save=function(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
function addColor(f,hex){S.inv[f]=(S.inv[f]||0)+1;if(S.todayKey!==dkey()){S.todayKey=dkey();S.todayList=[]}S.todayList.push(hex);if(S.todayList.length>8)S.todayList.shift();save()}
function addCreature(id,where,who){const c=S.coll[id];if(c)c.n++;else S.coll[id]={n:1,first:today(),where,who};save()}
/* direct colour picking: 3 times, then a 10-minute rest (per device) */
const LIM_N=3,LIM_CD=600000;
function limGet(k){let v=null;try{v=JSON.parse(localStorage.getItem('caise_lim_'+k))}catch(e){}if(!v||typeof v.n!=='number')v={n:0,until:0};if(v.until&&Date.now()>=v.until)v={n:0,until:0};return v}
function limSet(k,v){try{localStorage.setItem('caise_lim_'+k,JSON.stringify(v))}catch(e){}}
function limUse(k){const v=limGet(k);v.n++;if(v.n>=LIM_N)v.until=Date.now()+LIM_CD;limSet(k,v);return v}
const limLeft=k=>{const v=limGet(k);return v.until?Math.max(0,v.until-Date.now()):0};
const limRemain=k=>Math.max(0,LIM_N-limGet(k).n);
let restIv=0;
function restModal(){clearInterval(restIv);
 layer(`<div class="ov" data-a="close"></div><div class="modal" style="top:200px"><div class="mi"><span style="width:28px;height:28px;display:block">${IC.clock}</span></div><h2>讓眼睛休息一下</h2>
 <div class="sub">直接吸色已經用了 ${LIM_N} 次<br>休息 10 分鐘後就可以再吸囉</div>
 <div id="rstT" style="font-size:36px;font-weight:900;margin-top:12px;font-variant-numeric:tabular-nums">${mmss(limLeft('phone'))}</div>
 <div class="sub" style="font-size:11.5px;margin-top:4px">色彩謎語、灰霧森林、灰色俄羅斯裡的吸色不受影響</div>
 <button class="btn gb mb" style="margin-top:18px" data-a="close">好</button></div>`);
 restIv=setInterval(()=>{const e=$('#rstT');if(!e){clearInterval(restIv);return}const ms=limLeft('phone');if(!ms){clearInterval(restIv);closeLayer();toast('休息好了，可以再去吸顏色囉！');return}e.textContent=mmss(ms)},500)}
function pickCreature(f){
 const all=CREATURES.map(c=>c.id);
 let pool=['black','white','gray'].includes(f)?all:all.filter(id=>CR[id].f.includes(f));if(!pool.length)return null;
 const fresh=pool.filter(id=>!S.coll[id]);
 return rnd(fresh.length&&Math.random()<.75?fresh:pool);
}
function rewardCreature(){const fresh=CREATURES.map(c=>c.id).filter(id=>!S.coll[id]);return rnd(fresh.length?fresh:CREATURES.map(c=>c.id))}

/* ========== audio ========== */
let AC=null,musGain=null,musTimer=null,VOL={music:S.music,sfx:S.sfx};
function audio(){
 if(AC)return;try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){return}
 musGain=AC.createGain();musGain.gain.value=VOL.music*.05;musGain.connect(AC.destination);
 const notes=[523,587,659,784,880,784,659,587,523,659,784,1046];let i=0;
 musTimer=setInterval(()=>{if(!AC||AC.state!=='running')return;const t=AC.currentTime;
  [notes[i%notes.length],i%4===0?262:0].forEach(fq=>{if(!fq)return;const o=AC.createOscillator(),g=AC.createGain();o.type='triangle';o.frequency.value=fq;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(1,t+.03);g.gain.exponentialRampToValueAtTime(.001,t+.55);o.connect(g);g.connect(musGain);o.start(t);o.stop(t+.6)});i++},420);
}
function setMusic(v){VOL.music=v;if(musGain)musGain.gain.value=v*.05}
function sfx(k){
 if(!AC||VOL.sfx<=0)return;const t=AC.currentTime;
 const seq={tap:[[700,.05]],ok:[[660,.08],[990,.12]],bad:[[200,.18]],hit:[[140,.12],[90,.15]],win:[[523,.1],[659,.1],[784,.1],[1046,.2]]}[k]||[[700,.05]];
 let d=0;seq.forEach(([f,l])=>{const o=AC.createOscillator(),g=AC.createGain();o.type=k==='bad'||k==='hit'?'square':'sine';o.frequency.value=f;
  g.gain.setValueAtTime(VOL.sfx*.18,t+d);g.gain.exponentialRampToValueAtTime(.001,t+d+l);o.connect(g);g.connect(AC.destination);o.start(t+d);o.stop(t+d+l+.02);d+=l*.8});
}
addEventListener('pointerdown',()=>{audio();if(AC&&AC.state==='suspended')AC.resume()},{capture:true});

/* ========== AI (optional) ========== */
let AI=null;
try{if(window.claude&&typeof claude.use==='function')claude.use('sample').then(s=>{AI=s}).catch(()=>{})}catch(e){}

/* ========== UI helpers ========== */
let tt;
function toast(m){const t=$('#toast');t.innerHTML=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),1900)}
function layer(html){LY.innerHTML=html}
function closeLayer(){LY.innerHTML=''}
const hdr=(t,b,r='')=>`<div class="hdr">${b?`<button class="cb l" data-a="${b}" aria-label="返回">${IC.back}</button>`:''}<h1>${t}</h1>${r}</div>`;
const rb=(a,ic,lab)=>`<button class="cb r" data-a="${a}" aria-label="${lab}">${ic}</button>`;
const swatch=(hex,s=26,ex='')=>`<i class="sw" style="display:inline-block;width:${s}px;height:${s}px;background:${hex};${ex}"></i>`;

let cur='',curO={},cleanup=null;
const SCR={};
function go(n,o={},anim=true){
 if(cleanup){try{cleanup()}catch(e){}cleanup=null}
 closeLayer();cur=n;curO=o;const sc=SCR[n];
 V.innerHTML=`<div class="scr ${anim?'in':''} ${sc.cls||''}" id="s-${n}">${sc.html(o)}</div>`;
 if(sc.init)cleanup=sc.init(o)||null;
}
const A={};
PH.addEventListener('click',e=>{
 const t=e.target.closest('[data-a]');if(!t||t.disabled)return;
 const s=t.dataset.a,i=s.indexOf(':'),a=i<0?s:s.slice(0,i),arg=i<0?'':s.slice(i+1);
 if(A[a]){sfx('tap');A[a](arg,t,e)}
});
A.go=n=>go(n);
A.close=()=>closeLayer();

/* ========== START / LOGIN / REGISTER ========== */
SCR.start={html:()=>`<img src="img/start.jpg" alt="" style="width:390px;height:844px;display:block"><span class="abs" aria-label="載入中" style="left:181px;top:486px;width:28px;height:28px;border-radius:50%;border:3.5px solid #dcdcdc;border-top-color:#c9553f;border-right-color:#cf9c4b;box-sizing:border-box;animation:spin .9s linear infinite"></span>`,
 init(){const t=setTimeout(()=>go('login'),2000);return()=>clearTimeout(t)}};

SCR.login={html:()=>`
 <img class="abs" src="img/logo.png" alt="採色" style="left:100px;top:185px;width:190px;height:135px">
 <div class="fld" id="fA" style="left:36px;top:416px;width:317px"><span style="width:70px">帳號</span><input id="iA" placeholder="輸入帳號" autocomplete="username" value="${esc(S.lastId||'')}"></div>
 <div class="fld" id="fP" style="left:36px;top:490px;width:317px"><span style="width:70px">密碼</span><input id="iP" type="password" placeholder="輸入密碼" autocomplete="current-password" value="${esc(curO.pw||'')}"></div>
 <button class="abs" style="right:36px;top:556px;font-size:13px;font-weight:700;text-decoration:underline;text-underline-offset:3px;padding:4px" data-a="go:register">註冊</button>
 <button class="btn gb" style="left:105px;right:105px;top:608px;border-radius:10px" data-a="login">OK !</button>`,
 init(){const k=e=>{if(e.key==='Enter')A.login()};$('#iP').addEventListener('keydown',k)}};
function shakeF(id){const f=$('#'+id);f.classList.remove('err');void f.offsetWidth;f.classList.add('err')}
A.login=()=>{
 const id=$('#iA').value.trim(),pw=$('#iP').value;
 if(!id){shakeF('fA');toast('請輸入帳號');sfx('bad');return}
 if(!pw){shakeF('fP');toast('請輸入密碼');sfx('bad');return}
 S.lastId=id;save();sfx('ok');go('home');
};

let REG={a:'',p:'',p2:'',n:'',ok:false};
SCR.register={html:()=>{
 const F=(k,l,ph,y,type='text')=>`<div class="fld" id="r${k}" style="left:28px;top:${y}px;width:333px"><span style="width:97px">${l}</span><input data-k="${k}" type="${type}" placeholder="${ph}" value="${esc(REG[k])}"></div>`;
 return hdr('註冊','go:login')+`
 <div class="abs" style="left:28px;top:74px"><div style="font-size:24px;font-weight:900;line-height:34px">建立家長帳號</div><div class="sub" style="font-size:13px;margin-top:2px">註冊後就能綁定孩子的手環</div></div>
 ${F('a','帳號','電子信箱或手機',150)}${F('p','密碼','至少 8 個字',220,'password')}${F('p2','確認密碼','再輸入一次',290,'password')}${F('n','暱稱','孩子怎麼叫你',360)}
 <div class="abs" style="left:28px;top:429px;display:flex;align-items:center;gap:10px;font-size:13px">
  <button id="ck" data-a="regck" aria-label="同意服務條款" style="width:22px;height:22px;border-radius:4px;display:grid;place-items:center;${REG.ok?'background:var(--g);color:var(--ink)':'border:2px solid #555'}">${REG.ok?IC.check.replace('<svg','<svg width="16" height="16"'):''}</button>
  <span data-a="regck">我已閱讀並同意</span><button data-a="terms" style="font-weight:700;text-decoration:underline;text-underline-offset:3px;font-size:13px">服務條款</button>
 </div>
 <button class="btn gb" id="regBtn" style="left:28px;right:29px;top:716px" data-a="register">建立帳號</button>
 <div class="abs" style="left:0;right:0;top:784px;text-align:center;font-size:13px;color:#666">已經有帳號了？<button data-a="go:login" style="font-weight:700;color:var(--ink);text-decoration:underline;text-underline-offset:3px;font-size:13px">登入</button></div>`},
 init(){const up=()=>{const ok=REG.a&&REG.p&&REG.p2&&REG.n&&REG.ok;$('#regBtn').style.opacity=ok?1:.45};
  document.querySelectorAll('#s-register input').forEach(i=>i.addEventListener('input',()=>{REG[i.dataset.k]=i.value;up()}));up()}};
A.regck=()=>{REG.ok=!REG.ok;go('register',{},false)};
A.terms=()=>layer(`<div class="ov" data-a="close"></div><div class="modal" style="top:170px">
 <h2>服務條款</h2><div style="text-align:left;font-size:13px;line-height:1.7;color:#444;margin:12px 0 4px;max-height:300px;overflow:auto">
 1. 採色是給家長和孩子一起玩的顏色遊戲，請由家長建立帳號並陪伴孩子使用。<br>2. 相機只用來分析畫面中的顏色，照片不會上傳或保存。<br>3. 孩子的手環資料只保存在這台裝置上。<br>4. 戶外吸色時請注意安全，不要靠近車道或水邊。</div>
 <button class="btn gb mb" data-a="agree">我已閱讀並同意</button></div>`);
A.agree=()=>{REG.ok=true;go('register',{},false)};
A.register=()=>{
 const miss=['a','p','p2','n'].filter(k=>!REG[k].trim());
 if(miss.length){miss.forEach(k=>shakeF('r'+k));toast('每一欄都要填寫喔');sfx('bad');return}
 if(!REG.ok){toast('請勾選「我已閱讀並同意服務條款」');sfx('bad');return}
 S.account={id:REG.a.trim(),pw:REG.p,nick:REG.n.trim()};S.lastId=S.account.id;save();
 const pw=REG.p;REG={a:'',p:'',p2:'',n:'',ok:false};sfx('ok');go('login',{pw});toast('帳號建立成功！請按 OK 登入');
};

/* ========== HOME ========== */
const FLOAT=[];const SHELF_POS=[{l:6,t:684,s:112},{l:272,t:684,s:112},{l:158,t:300,s:96}];
SCR.home={html:()=>`
 <img src="img/home_bg.jpg" alt="" style="position:absolute;inset:0;width:390px;height:844px">
 <button class="abs press" aria-label="個人設定" data-a="go:settings" style="left:15px;top:8px;width:60px;height:68px"><img src="img/ic_user.png" alt="" style="width:100%;height:100%"></button>
 <button class="abs press" aria-label="手環" data-a="go:watch" style="left:79px;top:8px;width:60px;height:68px"><img src="img/ic_watch.png" alt="" style="width:100%;height:100%"></button>
 <button class="abs press" aria-label="吸取顏色" data-a="cam:free" style="left:255px;top:8px;width:60px;height:68px"><img src="img/ic_pick.png" alt="" style="width:100%;height:100%"></button>
 <button class="abs press" aria-label="收藏圖鑑" data-a="book:home" style="left:319px;top:8px;width:60px;height:68px"><img src="img/ic_book.png" alt="" style="width:100%;height:100%"></button>
 <button class="abs" aria-label="出門去玩" data-a="go:games" style="left:118px;top:560px;width:154px;height:240px"></button>
 ${S.shelf.map((id,i)=>id?`<button class="abs flt" data-i="${i}" data-a="hdetail:${id}" aria-label="展示櫃小生物" style="left:0;top:0;width:${SHELF_POS[i].s}px;height:${SHELF_POS[i].s}px;will-change:transform"><img src="${IMG(id)}" alt="" style="width:100%;height:100%;transition:transform .3s"></button>`:'').join('')}`,
 init(){
  const els=[...document.querySelectorAll('.flt')];let raf,last=0;
  els.forEach(el=>{const i=+el.dataset.i,s=SHELF_POS[i].s;let f=FLOAT[i];
   if(!f||f.s!==s){const a=Math.random()*Math.PI*2;f=FLOAT[i]={x:SHELF_POS[i].l,y:SHELF_POS[i].t,vx:Math.cos(a)*28,vy:Math.sin(a)*22,s,ph:Math.random()*6,turn:0}}});
  const step=t=>{const dt=last?Math.min(.05,(t-last)/1000):0;last=t;
   els.forEach(el=>{const f=FLOAT[+el.dataset.i];
    f.turn-=dt;if(f.turn<=0){f.turn=2+Math.random()*3;const a=Math.atan2(f.vy,f.vx)+(Math.random()-.5)*1.6,sp=20+Math.random()*22;f.vx=Math.cos(a)*sp;f.vy=Math.sin(a)*sp*.8}
    f.x+=f.vx*dt;f.y+=f.vy*dt;const minY=86,maxY=844-f.s-6,maxX=390-f.s;
    if(f.x<0){f.x=0;f.vx=Math.abs(f.vx)}if(f.x>maxX){f.x=maxX;f.vx=-Math.abs(f.vx)}
    if(f.y<minY){f.y=minY;f.vy=Math.abs(f.vy)}if(f.y>maxY){f.y=maxY;f.vy=-Math.abs(f.vy)}
    f.ph+=dt*2.4;const bob=Math.sin(f.ph)*6,rot=Math.sin(f.ph*.7)*6;
    el.style.transform=`translate(${f.x}px,${f.y+bob}px) rotate(${rot}deg)`;el.firstChild.style.transform=`scaleX(${f.vx<0?-1:1})`});
   raf=requestAnimationFrame(step)};
  raf=requestAnimationFrame(step);return()=>cancelAnimationFrame(raf)}};

/* ========== SETTINGS ========== */
let ST=null;
SCR.settings={html:()=>{
 if(!ST)ST={users:JSON.parse(JSON.stringify(S.users)),cur:S.cur,music:S.music,sfx:S.sfx,lang:S.lang,edit:false};
 const u=ST.users[ST.cur];
 const peek=(x,us,side)=>us?`<button class="abs" data-a="suser:${side}" style="left:${x}px;top:100px;width:70px;text-align:left"><div style="width:70px;height:70px;border-radius:12px;background:#e3e3e3;border:2.5px solid #bbb;overflow:hidden;opacity:.75"><img src="${IMG(us.avatar)}" alt="" style="width:100%;height:100%"></div><div style="font-size:11px;font-weight:700;color:#888;margin:4px 0 0 ${side<0?23:8}px">${esc(us.name.slice(0,4))}</div></button>`:'';
 const sl=(k,lab,y)=>`<div class="abs" style="left:24px;top:${y-11}px;font-size:15px;font-weight:700">${lab}</div><div class="abs sld" data-k="${k}" style="left:86px;top:${y-16}px;width:278px;height:32px;touch-action:none"><div style="position:absolute;left:0;right:0;top:13px;height:6px;border-radius:3px;background:#d6d6d6"></div><div class="fill" style="position:absolute;left:0;top:13px;height:6px;border-radius:3px;background:#a9a9a9;width:${ST[k]*100}%"></div><div class="kn" style="position:absolute;top:4px;left:calc(${ST[k]*100}% - 12px);width:24px;height:24px;border-radius:50%;background:var(--ink);border:4px solid #c8c8c8"></div></div>`;
 return hdr('個人設定','setback')+`<style>#avs::-webkit-scrollbar{display:none}</style>
 <div id="avs" class="abs" style="left:0;top:70px;width:390px;height:152px;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;display:flex;align-items:center;gap:22px;padding:0 130px;scrollbar-width:none;-webkit-overflow-scrolling:touch;overscroll-behavior-x:contain">
  ${ST.users.map((us,i)=>`<button class="avc" data-i="${i}" aria-label="${esc(us.name)}" style="flex:none;scroll-snap-align:center;width:130px;height:130px;border-radius:18px;border:4.5px solid #c4c4c4;background:#e3e3e3;overflow:hidden;transition:transform .2s,opacity .2s,border-color .2s;transform:scale(.78);opacity:.6"><img src="${IMG(us.avatar)}" alt="" style="width:100%;height:100%"></button>`).join('')}
  <button class="avc" data-i="${ST.users.length}" aria-label="新增使用者" style="flex:none;scroll-snap-align:center;width:130px;height:130px;border-radius:18px;border:3px dashed #9a9a9a;background:#f0f0f0;display:grid;place-items:center;transition:transform .2s,opacity .2s;transform:scale(.78);opacity:.6"><span style="width:44px;height:44px;display:block">${IC.plus}</span></button>
 </div>
 <div id="nmW" class="abs" style="left:95px;width:200px;top:228px;height:52px;border-bottom:2.5px solid var(--ink);display:flex;align-items:center;justify-content:center">
  ${ST.edit?`<input id="nmI" value="${esc(u.name)}" maxlength="10" style="width:150px;text-align:center;font-size:24px;font-weight:900;border:0;background:transparent;outline:0;-webkit-user-select:text;user-select:text">`
  :`<button data-a="editname" style="font-size:24px;font-weight:900;display:flex;align-items:center;gap:8px">${esc(u.name)}<span style="width:16px;height:16px;display:block">${IC.pen}</span></button>`}</div>
 <div class="abs" style="left:24px;right:24px;top:304px;height:1.5px;background:#d6d6d6"></div>
 ${sl('music','音樂',343)}${sl('sfx','音效',390)}
 <div class="abs" style="left:24px;right:24px;top:426px;height:1.5px;background:#d6d6d6"></div>
 <label class="abs" style="left:75px;top:452px;width:240px;height:46px;border:2px solid var(--ink);border-radius:23px;display:flex;overflow:hidden;background:#f7f7f7">
  <span style="width:61px;background:var(--ink);color:#fff;font-size:13px;font-weight:700;display:grid;place-items:center">語言</span>
  <span style="position:relative;flex:1;display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:700">
   <span id="langT">${{'zh-Hant':'中文（繁）','zh-Hans':'中文（简）',en:'English',ja:'日本語'}[ST.lang]}</span>
   <span style="position:absolute;right:12px;top:13px;width:16px;height:16px">${IC.down}</span>
   <select id="lang" aria-label="語言" style="position:absolute;inset:0;opacity:0;font-size:16px">
    ${[['zh-Hant','中文（繁）'],['zh-Hans','中文（简）'],['en','English'],['ja','日本語']].map(([v,t])=>`<option value="${v}" ${v===ST.lang?'selected':''}>${t}</option>`).join('')}
   </select></span></label>
 <button class="btn kb" style="left:105px;right:105px;top:744px;border-radius:12px" data-a="setok">OK !</button>`},
 init(){
  const lang=$('#lang');lang.onchange=()=>{ST.lang=lang.value;$('#langT').textContent=lang.options[lang.selectedIndex].text};
  document.querySelectorAll('.sld').forEach(el=>{
   const k=el.dataset.k;const set=e=>{const r=el.getBoundingClientRect();const v=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width));ST[k]=Math.round(v*100)/100;
    el.querySelector('.fill').style.width=v*100+'%';el.querySelector('.kn').style.left=`calc(${v*100}% - 12px)`;if(k==='music')setMusic(v);else VOL.sfx=v};
   el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);set(e);el.onpointermove=set};
   el.onpointerup=()=>{el.onpointermove=null;if(k==='sfx')sfx('ok')};
  });
  const avs=$('#avs'),W2=152,nUsers=ST.users.length;let view=ST.cur,tm=null;
  const nameHTML=i=>i<nUsers?`<button data-a="editname" style="font-size:24px;font-weight:900;display:flex;align-items:center;gap:8px">${esc(ST.users[i].name)}<span style="width:16px;height:16px;display:block">${IC.pen}</span></button>`:`<button data-a="adduser" style="font-size:18px;font-weight:900;color:#555">點一下新增使用者</button>`;
  const mark=i=>{avs.querySelectorAll('.avc').forEach(b=>{const on=+b.dataset.i===i;b.style.transform=on?'none':'scale(.78)';b.style.opacity=on?1:.6;if(+b.dataset.i<nUsers)b.style.borderColor=on?'var(--g)':'#c4c4c4'})};
  avs.scrollLeft=ST.cur*W2;mark(ST.cur);
  avs.addEventListener('scroll',()=>{clearTimeout(tm);tm=setTimeout(()=>{const i=Math.max(0,Math.min(nUsers,Math.round(avs.scrollLeft/W2)));if(i===view)return;view=i;mark(i);if(i<nUsers){ST.cur=i;ST.edit=false}const w=$('#nmW');if(w)w.innerHTML=nameHTML(i);sfx('tap')},90)});
  avs.addEventListener('click',e=>{const b=e.target.closest('.avc');if(!b)return;const i=+b.dataset.i;if(i===view){if(i>=nUsers)A.adduser();return}avs.scrollTo({left:i*W2,behavior:'smooth'})});
  const ni=$('#nmI');if(ni){ni.focus();ni.select();let dn=false;const done=()=>{if(dn)return;dn=true;const v=ni.value.trim();if(v)ST.users[ST.cur].name=v;ST.edit=false;const w=$('#nmW');if(w)w.innerHTML=`<button data-a="editname" style="font-size:24px;font-weight:900;display:flex;align-items:center;gap:8px">${esc(ST.users[ST.cur].name)}<span style="width:16px;height:16px;display:block">${IC.pen}</span></button>`};ni.onblur=done;ni.onkeydown=e=>{if(e.key==='Enter')ni.blur()}}
 }};
A.suser=d=>{const n=ST.cur+(+d);if(n<0||n>=ST.users.length)return;ST.cur=n;ST.edit=false;go('settings',{},false)};
A.editname=()=>{ST.edit=true;go('settings',{},false)};
A.adduser=()=>{const owned=Object.keys(S.coll);ST.users.push({name:'新使用者',avatar:rnd(owned.length?owned:CREATURES.map(c=>c.id))});ST.cur=ST.users.length-1;ST.edit=true;go('settings',{},false);toast('已新增使用者，幫他取個名字吧')};
A.setback=()=>{setMusic(S.music);VOL.sfx=S.sfx;ST=null;go('home')};
A.setok=()=>{Object.assign(S,{users:ST.users,cur:ST.cur,music:ST.music,sfx:ST.sfx,lang:ST.lang});save();ST=null;sfx('ok');go('home');toast('已儲存變更')};

/* ========== WATCH ========== */
let watchMore=false;
SCR.watch={html:()=>{
 const ws=S.watches,sel=S.watchSel,full=ws.length>=5;
 const wst=w=>(typeof connTarget!=='undefined'&&typeof linkUp!=='undefined')?(linkUp&&connTarget===w?'已連線':'未連線'):'使用中';
 const xg='<svg viewBox="0 0 26 26" width="26" height="26"><circle cx="13" cy="13" r="13" fill="rgba(20,20,20,.08)"/><path d="M8.2 8.2l9.6 9.6M17.8 8.2l-9.6 9.6" stroke="#8a8a8a" stroke-width="2" stroke-linecap="round"/></svg>';
 const del=(w,on)=>`<button data-a="wdel:${esc(w)}" aria-label="移除 ${esc(w)}" style="flex:none;width:26px;height:26px;border-radius:50%;padding:0;display:block">${on?'<img src="img/wk_del.png" alt="" style="width:26px;height:26px;display:block">':xg}</button>`;
 const row=w=>w===sel?`<div data-a="wsel:${esc(w)}" role="button" style="flex:none;scroll-snap-align:start;height:57px;border-radius:12px;background:#92b843;border:2.5px solid var(--ink);display:flex;align-items:center;padding:0 16px 0 17px;cursor:pointer">
   <img src="img/wk_ok.png" alt="" style="flex:none;width:26px;height:26px;display:block"><span style="flex:1;display:flex;justify-content:center"><span style="text-align:left;line-height:1.15"><b style="display:block;font-size:18px;font-weight:900;letter-spacing:1.5px">${esc(w)}</b><small style="font-size:10.5px;font-weight:700">${wst(w)}</small></span></span>${del(w,1)}</div>`
  :`<div data-a="wsel:${esc(w)}" role="button" style="flex:none;scroll-snap-align:start;height:57px;border-radius:12px;background:#f7f7f7;border:2px solid #c4c4c4;display:flex;align-items:center;padding:0 16px 0 17px;cursor:pointer">
   <span style="flex:none;width:26px"></span><span style="flex:1;text-align:center;font-size:17px;font-weight:700;letter-spacing:1.5px;color:#666">${esc(w)}</span>${del(w,0)}</div>`;
 const plus=full?`<div style="flex:none;height:58px;border-radius:12px;border:2px dashed #c9c9c9;display:grid;place-items:center;font-size:13px;color:#999;scroll-snap-align:start">最多可以連結 5 支手環</div>`
  :`<button class="press" data-a="go:addwatch" aria-label="新增手環" style="flex:none;height:58px;border-radius:12px;border:2px dashed #9a9a9a;display:grid;place-items:center;scroll-snap-align:start"><span style="width:24px;height:24px;display:block">${IC.plus}</span></button>`;
 return `<img src="img/home_bg.jpg" alt="" style="position:absolute;inset:0;width:390px;height:844px">
 <img src="img/ic_user.png" alt="" class="abs" style="left:15px;top:8px;width:60px;height:68px"><img src="img/ic_watch.png" alt="" class="abs" style="left:79px;top:8px;width:60px;height:68px">
 <img src="img/ic_pick.png" alt="" class="abs" style="left:255px;top:8px;width:60px;height:68px"><img src="img/ic_book.png" alt="" class="abs" style="left:319px;top:8px;width:60px;height:68px">
 <div class="abs" data-a="go:home" style="inset:0;background:rgba(40,40,40,.55)"></div>
 <div class="abs" style="left:50px;top:200px;width:290px;background:#f0f0f0;border-radius:24px;padding:26px 22px 18px;animation:pop .2s">
  <button class="abs" data-a="go:home" aria-label="關閉" style="right:-12px;top:-13px;width:44px;height:44px;border-radius:50%;background:var(--ink);color:#fff;border:3px solid #f0f0f0;display:grid;place-items:center"><span style="width:22px;height:22px;display:block">${IC.x}</span></button>
  <div style="text-align:center;font-size:20px;font-weight:900">選擇手環</div>
  <div style="text-align:center;font-size:12px;color:#888;margin:4px 0 16px">已配對 ${ws.length} / 5 支・一次只會連線綠色那一支${ws.length>2?'<br>上下滑動看全部':''}</div>
  <div id="wlist" style="display:flex;flex-direction:column;gap:14px;max-height:218px;overflow-y:auto;overscroll-behavior:contain;scroll-snap-type:y proximity;-webkit-overflow-scrolling:touch;padding:2px">
   ${ws.map(row).join('')}${plus}</div>
 </div>`},
 init(){const l=$('#wlist'),i=S.watches.indexOf(S.watchSel);if(l&&i>2)l.scrollTop=(i-1)*72}};
A.wdel=w=>{if(!S.watches.includes(w))return;layer(`<div class="ov" data-a="close"></div><div class="modal" style="top:250px"><h2>移除手環</h2><div class="sub" style="font-size:13px;line-height:1.7">要移除 ${esc(w)} 嗎？<br>移除後要重新配對才能再連線。</div><button class="btn kb mb" style="margin-top:18px" data-a="wdelok:${esc(w)}">移除</button><button class="btn ob mb" data-a="close">取消</button></div>`)};
A.wdelok=w=>{const i=S.watches.indexOf(w);if(i<0){closeLayer();return}S.watches.splice(i,1);if(S.watchSel===w){S.watchSel=S.watches[0]||null;if(typeof dropLink==='function')dropLink(w)}save();go('watch',{},false);toast(`已移除 ${esc(w)}`);if(S.watchSel&&typeof phoneConnect==='function'&&MODE==='phone')phoneConnect(S.watchSel,9000)};
A.wsel=w=>{if(!S.watches.includes(w))return;if(S.watchSel!==w){if(typeof dropLink==='function')dropLink(S.watchSel);busyAt=0;S.watchSel=w;save();
  if(typeof phoneConnect==='function'&&typeof MODE!=='undefined'&&MODE==='phone'){toast(`正在連線 ${esc(w)}…`);phoneConnect(w,9000).then(ok=>{if(!ok)toast(`連不到 ${esc(w)}，請確認手環畫面開著`)})}else toast(`已連線 ${esc(w)}`)}
 const l=$('#wlist'),st=l?l.scrollTop:0;go('watch',{},false);const l2=$('#wlist');if(l2)l2.scrollTop=st};
A.wmore=()=>{if(S.watches.length<2){toast('目前只有一隻手環');return}watchMore=!watchMore;go('watch',{},false)};
A.wrefresh=()=>{const r=$('#rf');r.style.animation='spin .6s linear infinite';if(MODE==='phone'&&S.watchSel&&!linkUp){phoneConnect(S.watchSel,9000).then(ok=>{if(r)r.style.animation='';toast(ok?`${esc(S.watchSel)} 已連線`:`連不到 ${esc(S.watchSel)}，請確認手環畫面開著`)});return}setTimeout(()=>{r.style.animation='';toast(S.watchSel?(MODE==='phone'?`${esc(S.watchSel)} 連線正常`:`${esc(S.watchSel)} 連線正常`):'沒有連線中的手環')},600)};

const newWatchId=()=>'RB-'+(1000+Math.floor(Math.random()*9000));
SCR.addwatchSim={html:()=>`${hdr('新增手環','go:watch')}
 <style>.wave{position:absolute;left:115px;top:37px;width:120px;height:120px;border-radius:50%;border:2.5px solid var(--g);animation:wv 2.4s ease-out infinite;opacity:0}
 @keyframes wv{0%{transform:scale(.5);opacity:.9}100%{transform:scale(1.9);opacity:0}}</style>
 <div class="card" style="left:20px;top:64px;width:350px;height:230px;background:var(--ink);border-radius:26px;overflow:hidden">
  <div class="wave"></div><div class="wave" style="animation-delay:.8s"></div><div class="wave" style="animation-delay:1.6s"></div>
  <div class="abs" style="left:143px;top:65px;width:64px;height:64px;border-radius:50%;background:var(--g);display:grid;place-items:center"><span style="width:28px;height:28px;display:block">${IC.watch}</span></div>
  <div class="abs" id="scanT" style="left:0;right:0;top:190px;text-align:center;color:#fff;font-size:14px;font-weight:700">正在搜尋附近的手環…</div>
 </div>
 <div class="abs" style="left:20px;top:314px;display:grid;gap:14px;font-size:14px">
  ${['長按手環側邊按鈕 3 秒，開啟配對','把手機靠近手環','確認手環背面的編號後配對'].map((t,i)=>`<div style="display:flex;align-items:center;gap:12px;height:22px"><b style="width:22px;height:22px;border-radius:50%;background:var(--ink);color:#fff;font-size:12px;display:grid;place-items:center">${i+1}</b>${t}</div>`).join('')}
 </div>
 <div class="lbl" style="top:428px;font-size:15px">找到的手環</div>
 <div id="found" class="abs" style="left:20px;top:457px;width:350px;display:grid;gap:10px"></div>
 <button class="btn ob b1" data-a="qr">掃描手環 QR Code</button>`,
 init(){
  const F=$('#found');F.innerHTML=`<div style="height:60px;border-radius:14px;background:#e3e3e3;display:flex;align-items:center;padding:0 16px;color:#888;font-size:13px;gap:10px"><span style="width:16px;height:16px;border:2.5px solid #aaa;border-top-color:transparent;border-radius:50%;animation:spin .8s linear infinite"></span>搜尋中…</div>`;
  const t=setTimeout(()=>{let id;do id=newWatchId();while(S.watches.includes(id));
   F.innerHTML=`<div style="height:60px;border-radius:14px;background:#e3e3e3;display:flex;align-items:center;justify-content:space-between;padding:0 10px 0 16px"><b style="font-size:20px;letter-spacing:2px">${id}</b><button class="press" id="pairB" data-a="pair:${id}" style="width:64px;height:40px;border-radius:10px;background:var(--g);font-weight:700;font-size:14px">配對</button></div>`;sfx('ok')},2200);
  return()=>clearTimeout(t)}};
function doPair(id){if(!S.watches.includes(id)){if(S.watches.length>=5){toast('最多只能連結 5 支手環');go('watch');return}S.watches.push(id)}S.watchSel=id;save();sfx('win');go('watch');toast(`配對成功！已連線 ${id}`)}
A.goAdd=1;SCR.addwatch={html:o=>MODE!=='phone'?SCR.addwatchSim.html(o):`${hdr('新增手環','go:watch')}
 <style>.wave{position:absolute;left:115px;top:37px;width:120px;height:120px;border-radius:50%;border:2.5px solid var(--g);animation:wv 2.4s ease-out infinite;opacity:0}
 @keyframes wv{0%{transform:scale(.5);opacity:.9}100%{transform:scale(1.9);opacity:0}}</style>
 <div class="card" style="left:20px;top:64px;width:350px;height:230px;background:var(--ink);border-radius:26px;overflow:hidden">
  <div class="wave"></div><div class="wave" style="animation-delay:.8s"></div><div class="wave" style="animation-delay:1.6s"></div>
  <div class="abs" style="left:143px;top:65px;width:64px;height:64px;border-radius:50%;background:var(--g);display:grid;place-items:center"><span style="width:28px;height:28px;display:block">${IC.watch}</span></div>
  <div class="abs" id="scanT" style="left:0;right:0;top:190px;text-align:center;color:#fff;font-size:14px;font-weight:700">輸入手環畫面上的配對碼</div>
 </div>
 <div class="abs" style="left:20px;top:314px;display:grid;gap:14px;font-size:14px">
  ${['在另一台裝置選「手環」，畫面會出現配對碼','輸入配對碼，或按下方掃描 QR Code','按「配對」，兩台就會連線'].map((t,i)=>`<div style="display:flex;align-items:center;gap:12px;height:22px"><b style="width:22px;height:22px;border-radius:50%;background:var(--ink);color:#fff;font-size:12px;display:grid;place-items:center">${i+1}</b>${t}</div>`).join('')}
 </div>
 <div class="lbl" style="top:428px;font-size:15px">配對碼</div>
 <div class="abs" style="left:20px;top:457px;width:350px;height:60px;border-radius:14px;background:#e3e3e3;display:flex;align-items:center;padding:0 10px 0 16px;gap:4px">
  <b style="font-size:20px;letter-spacing:2px">RB-</b><input id="pcode" inputmode="numeric" maxlength="4" placeholder="0000" autocomplete="off" style="flex:1;min-width:0;border:0;background:transparent;outline:0;font:inherit;font-size:20px;font-weight:700;letter-spacing:4px;-webkit-user-select:text;user-select:text">
  <button class="press" id="pairB" data-a="pair2" style="width:64px;height:40px;border-radius:10px;background:var(--g);font-weight:700;font-size:14px">配對</button></div>
 <button class="btn ob b1" data-a="qr2">掃描手環 QR Code</button>`,
 init(){if(MODE!=='phone')return SCR.addwatchSim.init();const i=$('#pcode');i.oninput=()=>{i.value=i.value.replace(/\D/g,'').slice(0,4)};i.onkeydown=e=>{if(e.key==='Enter')A.pair2()}}};
async function tryPair(id){const b=$('#pairB'),T=$('#scanT');if(b){b.disabled=true;b.innerHTML='<span style="width:16px;height:16px;border:2.5px solid var(--ink);border-top-color:transparent;border-radius:50%;display:inline-block;animation:spin .8s linear infinite"></span>'}
 if(T)T.textContent=`正在和 ${id} 配對…`;closeLayer();
 const ok=await phoneConnect(id,10000);if(cur!=='addwatch'&&!ok)return;
 if(ok){doPair(id);return}
 if(b){b.disabled=false;b.textContent='配對'}if(T)T.textContent='輸入手環畫面上的配對碼';sfx('bad');toast(window.Peer?`找不到 ${esc(id)}，請確認手環畫面開著、號碼正確`:'連線元件載入失敗')}
A.pair2=()=>{const v=($('#pcode')||{}).value||'';if(!/^\d{4}$/.test(v)){toast('請輸入 4 位數字配對碼');return}tryPair('RB-'+v)};
let qrStream=null,qrRaf=0;
function qrStop(){cancelAnimationFrame(qrRaf);if(qrStream){qrStream.getTracks().forEach(t=>t.stop());qrStream=null}}
A.qr2=()=>{
 layer(`<div class="ov" data-a="qrclose"></div><div class="modal" style="top:150px"><div style="position:relative;width:240px;height:240px;margin:0 auto;border-radius:18px;overflow:hidden;background:#222"><video id="qv" playsinline muted autoplay style="width:100%;height:100%;object-fit:cover"></video><div style="position:absolute;inset:30px;border:3px solid var(--g);border-radius:14px"></div></div><h2>掃描 QR Code</h2><div class="sub" id="qt" style="font-size:13px">把相機對準手環畫面上的 QR Code</div><button class="btn ob mb" data-a="qrclose">取消</button></div>`);
 if(!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia)){$('#qt').textContent='這台裝置無法開啟相機，請直接輸入配對碼';return}
 navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false}).then(st=>{qrStream=st;const v=$('#qv');if(!v){qrStop();return}v.srcObject=st;v.play().catch(()=>{});
  const c=document.createElement('canvas'),x=c.getContext('2d',{willReadFrequently:true});
  const tick=()=>{const v2=$('#qv');if(!v2){qrStop();return}if(v2.readyState>=2&&window.jsQR){const w=320,h=Math.round(320*v2.videoHeight/v2.videoWidth)||320;c.width=w;c.height=h;x.drawImage(v2,0,0,w,h);
    const r=jsQR(x.getImageData(0,0,w,h).data,w,h);const m=r&&/^CAISE:(RB-\d{4})$/.exec(r.data);if(m){qrStop();sfx('ok');const d=$('#pcode');if(d)d.value=m[1].slice(3);tryPair(m[1]);return}}
   qrRaf=requestAnimationFrame(tick)};tick()}).catch(()=>{const t=$('#qt');if(t)t.textContent='相機無法開啟，請直接輸入配對碼'})};
A.qrclose=()=>{qrStop();closeLayer()};
A.pair=(id,b)=>{b.disabled=true;b.innerHTML='<span style="width:16px;height:16px;border:2.5px solid var(--ink);border-top-color:transparent;border-radius:50%;display:inline-block;animation:spin .8s linear infinite"></span>';$('#scanT').textContent=`正在和 ${id} 配對…`;setTimeout(()=>{if(cur==='addwatch')doPair(id)},1400)};
A.qr=()=>{layer(`<div class="ov" data-a="close"></div><div class="modal" style="top:220px"><div style="width:150px;height:150px;margin:0 auto;border:3px solid var(--ink);border-radius:18px;position:relative;overflow:hidden;background:repeating-conic-gradient(#ddd 0 25%,#f7f7f7 0 50%) 0 0/20px 20px"><div style="position:absolute;left:0;right:0;height:3px;background:var(--g);animation:scan 1.2s ease-in-out infinite alternate"></div></div><style>@keyframes scan{from{top:8px}to{top:136px}}</style><h2>掃描 QR Code</h2><div class="sub" style="font-size:13px">把相機對準手環背面的 QR Code</div><button class="btn ob mb" data-a="close">取消</button></div>`);
 setTimeout(()=>{if(cur==='addwatch'&&LY.innerHTML){let id;do id=newWatchId();while(S.watches.includes(id));doPair(id)}},2000)};

/* ========== COLLECTION ========== */
let sortMode=0,bookFrom='home';
A.book=f=>{bookFrom=f||'home';go('book')};const SORTS=['數量多到少','數量少到多','編號順序'];
SCR.book={html:()=>{
 const ids=Object.keys(S.coll).filter(id=>CR[id]);
 ids.sort((a,b)=>sortMode===0?S.coll[b].n-S.coll[a].n||CR[a].no-CR[b].no:sortMode===1?S.coll[a].n-S.coll[b].n||CR[a].no-CR[b].no:CR[a].no-CR[b].no);
 const total=ids.reduce((s,id)=>s+S.coll[id].n,0),miss=CREATURES.length-ids.length;
 const slot=(id,i)=>{const x=[64,171,277][i];return `<div class="abs" style="left:${x-47}px;top:117px;width:94px;height:22px;border-radius:50%;background:#fafafa;border:2px solid var(--ink)"></div>`+
  (id?`<button class="abs" data-a="shelf:${i}" aria-label="展示櫃第${i+1}格" style="left:${x-44}px;top:38px;width:88px;height:88px"><img src="${IMG(id)}" alt="" style="width:100%;height:100%"></button>`
  :`<button class="abs press" data-a="shelf:${i}" aria-label="放上小生物" style="left:${x-21}px;top:63px;width:42px;height:42px;border-radius:50%;background:var(--g);border:2px solid var(--ink);display:grid;place-items:center"><span style="width:22px;height:22px;display:block">${IC.plus}</span></button>`)};
 return hdr('收藏','go:'+bookFrom)+`
 <div class="abs" style="left:20px;top:64px;width:350px;height:172px;border:4px solid var(--ink);border-bottom-width:12px;border-radius:18px;background:#e3e3e3">${S.shelf.map(slot).join('')}</div>
 <button class="abs" data-a="sort" style="left:20px;top:252px;height:38px;border:2px solid var(--ink);border-radius:19px;display:flex;overflow:hidden;font-size:12px;font-weight:700;background:#f7f7f7">
  <span style="width:48px;background:var(--ink);color:#fff;display:grid;place-items:center">排序</span><span style="display:flex;align-items:center;gap:4px;padding:0 10px 0 12px">${SORTS[sortMode]}<span style="width:14px;height:14px;display:block">${IC.tr}</span></span></button>
 <div class="abs" style="right:20px;top:262px;font-size:12px;color:#777">共 ${total} 隻</div>
 <div class="abs" style="left:0;top:296px;width:390px;bottom:0;overflow-y:auto;-webkit-overflow-scrolling:touch">
  <div style="display:grid;grid-template-columns:repeat(3,94px);column-gap:28px;row-gap:16px;padding:11px 0 30px 26px">
  ${ids.map(id=>`<div style="width:94px;text-align:center"><button data-a="detail:${id}" aria-label="${esc(NAMES[id]||'小生物')}" style="position:relative;width:94px;height:94px;border-radius:50%;background:#d1d1d1;border:2.5px solid var(--ink)"><img src="${IMG(id)}" alt="" loading="lazy" style="width:78px;height:78px;margin:6px">${S.coll[id].n>1?`<b style="position:absolute;right:-1px;top:-1px;width:22px;height:22px;border-radius:50%;background:var(--ink);color:#fff;font-size:11px;display:grid;place-items:center">${S.coll[id].n}</b>`:''}</button><div style="font-size:11.5px;font-weight:700;margin-top:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(NAMES[id]||'')}</div></div>`).join('')}
  ${Array.from({length:miss},()=>`<div style="width:94px;text-align:center"><div style="width:94px;height:94px;border-radius:50%;border:2px dashed #b8b8b8;display:grid;place-items:center;font-size:11px;color:#9a9a9a">未收集</div><div style="font-size:11.5px;font-weight:700;margin-top:4px;color:#aaa">？？？</div></div>`).join('')}
  </div></div>`}};
A.sort=()=>{sortMode=(sortMode+1)%3;go('book',{},false)};
A.shelf=i=>{
 i=+i;const id=S.shelf[i];
 if(id){layer(`<div class="ov" data-a="close"></div><div class="sheet"><div class="grab"></div><img src="${IMG(id)}" alt="" style="display:block;width:120px;height:120px;margin:0 auto"><h3>展示櫃第 ${i+1} 格</h3>
  <button class="btn gb mb" style="position:static;width:100%" data-a="shpick:${i}">換一隻</button>
  <button class="btn ob" style="position:static;width:100%;margin-top:10px" data-a="detail:${id}">看小生物介紹</button>
  <button class="btn ob" style="position:static;width:100%;margin-top:10px" data-a="shrm:${i}">從展示櫃移除</button></div>`)}
 else A.shpick(i);
};
A.shpick=i=>{const ids=Object.keys(S.coll).filter(id=>CR[id]).sort((a,b)=>CR[a].no-CR[b].no);
 layer(`<div class="ov" data-a="close"></div><div class="sheet"><div class="grab"></div><h3>選一隻放上展示櫃</h3><div class="crg">${ids.map(id=>`<button class="${S.shelf.includes(id)?'cur':''}" data-a="shset:${i}:${id}" aria-label="No.${CR[id].no}"><img src="${IMG(id)}" alt=""></button>`).join('')}</div></div>`)};
A.shset=a=>{const [i,id]=a.split(':');const j=S.shelf.indexOf(id);if(j>=0)S.shelf[j]=null;S.shelf[+i]=id;save();go('book',{},false);toast('已放上展示櫃，首頁也看得到喔')};
A.shrm=i=>{S.shelf[+i]=null;save();go('book',{},false)};

SCR.detail={html:o=>{
 const id=o.id,c=CR[id],m=S.coll[id]||{n:0,first:'—',where:'—',who:'—'},f=c.f[0]||'gray',on=S.shelf.includes(id);
 return hdr('小生物',o.from==='home'?'go:home':'go:book')+`
 <div class="card" style="left:20px;top:64px;width:350px;height:300px;border-radius:26px">
  <span class="abs" style="left:16px;top:16px;background:var(--ink);color:#fff;font-size:11px;font-weight:700;height:24px;line-height:24px;padding:0 10px;border-radius:12px">No.${String(c.no).padStart(2,'0')}</span><span class="abs" style="right:16px;top:14px;font-size:17px;font-weight:900">${esc(NAMES[id]||'')}</span>
  <img src="${IMG(id)}" alt="" style="position:absolute;left:50px;top:25px;width:250px;height:250px">
 </div>
 <div class="abs" style="left:20px;top:380px;display:flex;gap:10px;font-size:12px;font-weight:700">
  <span style="height:28px;border-radius:14px;background:#e3e3e3;display:flex;align-items:center;gap:3px;padding:0 12px 0 8px">${c.f.map(x=>swatch(FAM[x].hex,14)).join('')}<span style="margin-left:4px">${c.f.length} 種顏色</span></span>
  <span style="height:28px;border-radius:14px;background:var(--g);display:flex;align-items:center;padding:0 12px">已收集 ${m.n} 隻</span></div>
 ${[['第一次遇見',m.first],['在哪裡出現',m.where],['誰找到的',m.who]].map(([k,v],i)=>`<div class="abs" style="left:20px;right:20px;top:${436+i*49}px;height:49px;display:flex;justify-content:space-between;align-items:center;font-size:14px;${i<2?'border-bottom:1.5px solid #d6d6d6':''}"><span style="color:#666">${k}</span><b>${esc(v)}</b></div>`).join('')}
 ${on?`<button class="btn ob b1" data-a="unshelf:${id}">從展示櫃拿下來</button>`:`<button class="btn gb b1" data-a="toshelf:${id}">放上展示櫃</button>`}`}};
A.detail=id=>{if(!S.coll[id]){toast('還沒收集到這隻小生物');return}go('detail',{id})};
A.hdetail=id=>go('detail',{id,from:'home'});
A.toshelf=id=>{let i=S.shelf.indexOf(null);if(i<0){S.shelf.shift();S.shelf.push(id)}else S.shelf[i]=id;save();sfx('ok');if(curO.from==='home'){go('home')}else go('book');toast('已放上展示櫃！')};
A.unshelf=id=>{S.shelf[S.shelf.indexOf(id)]=null;save();go('detail',{id,from:curO.from},false);toast('已從展示櫃拿下來')};

/* ========== COLOR ANALYSIS ========== */
function hsv(r,g,b){const mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn;let h=0;
 if(d){if(mx===r)h=((g-b)/d)%6;else if(mx===g)h=(b-r)/d+2;else h=(r-g)/d+4;h*=60;if(h<0)h+=360}
 return[h,mx?d/mx:0,mx/255]}
function famArt(r,g,b){// for drawings (matches build-time analysis)
 const[h,s,v]=hsv(r,g,b);if(!(v>.3&&s>.18))return -1;
 let f;if(h<15||h>=340)f=0;else if(h<40)f=1;else if(h<68)f=2;else if(h<170)f=3;else if(h<245)f=4;else if(h<290)f=5;else f=6;
 if((h<15||h>=340)&&s<.55&&v>.8)f=6;
 if((h<40||h>=340)&&v<.62)f=7;return f}
function famCam(r,g,b){// lenient for camera photos
 const[h,s,v]=hsv(r,g,b);
 if(v<.18)return'black';
 if(s<.16){if(v>.8)return'white';if(v<.3)return'black';return'gray'}
 if(v<.28&&s<.4)return'black';
 if((h<45||h>=345)&&v<.5&&s>.25)return'brown';
 if(h>=290&&h<345)return s<.6&&v>.55?'pink':'purple';
 if(h<14||h>=345)return s<.5&&v>.72?'pink':'red';
 if(h<42)return(v<.62&&s>.35)?'brown':'orange';
 if(h<70)return'yellow';if(h<165)return'green';if(h<250)return'blue';return'purple'}
function analyze(ctx,cx,cy,r){
 const d=ctx.getImageData(Math.round(cx-r),Math.round(cy-r),Math.round(r*2),Math.round(r*2)).data,w=Math.round(r*2);
 const cnt={},sum={};
 for(let y=0;y<w;y+=2)for(let x=0;x<w;x+=2){if((x-r)**2+(y-r)**2>r*r)continue;const i=(y*w+x)*4,R=d[i],G=d[i+1],B=d[i+2];
  const f=famCam(R,G,B);cnt[f]=(cnt[f]||0)+1;const s=sum[f]||(sum[f]=[0,0,0]);s[0]+=R;s[1]+=G;s[2]+=B}
 let best=null;for(const f in cnt){const w2=cnt[f]*(['white','gray','black'].includes(f)?.8:1);if(!best||w2>best.w)best={f,w:w2}}
 if(!best)return{fam:'gray',hex:'#9a9a9a'};
 const s=sum[best.f],n=cnt[best.f],hx=v=>Math.round(v/n).toString(16).padStart(2,'0');
 return{fam:best.f,hex:'#'+hx(s[0])+hx(s[1])+hx(s[2])}}

/* ========== SAMPLER (camera) ========== */
let stream=null;const RET={};
A.cam=mode=>{mode=mode||'free';if(mode==='free'&&limLeft('phone')){restModal();return}go('cam',{mode})};
SCR.cam={cls:'dark',html:o=>`${hdr('吸取顏色','camback',rb('camx',IC.x,'關閉'))}
 <div id="vf" class="abs" style="left:0;top:56px;width:390px;height:788px;background:#3a3a3a;overflow:hidden">
  <video id="vid" playsinline muted autoplay style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:none"></video>
  <canvas id="shot" width="390" height="788" style="position:absolute;inset:0;width:100%;height:100%;display:none"></canvas>
 </div>
 <div id="ring" class="abs" style="left:117px;top:252px;width:156px;height:156px;border-radius:50%;border:3px solid #fff;pointer-events:none;box-shadow:0 0 0 1px rgba(0,0,0,.15);display:grid;place-items:center"><i id="cdot" style="width:48px;height:48px;border-radius:50%;display:none;box-shadow:0 0 0 3px #fff"></i></div>
 <div id="camT" class="abs" style="left:0;right:0;top:428px;text-align:center;color:#fff;font-size:13px;font-weight:500;text-shadow:0 1px 3px rgba(0,0,0,.4)">把圓圈對準想要的顏色</div>
 ${o.mode!=='free'?`<div class="abs" style="left:0;right:0;top:72px;text-align:center"><span class="pill" style="background:var(--g);color:var(--ink)">${{riddle:'色彩謎語',forest:'灰霧森林',tetris:'灰色俄羅斯'}[o.mode]}</span></div>`:`<div class="abs" style="left:0;right:0;top:72px;text-align:center"><span class="pill" style="background:rgba(0,0,0,.55);color:#fff">直接吸色還可以吸 ${limRemain('phone')} 次</span></div>`}
 <button id="shut" class="abs press" data-a="shoot" aria-label="拍攝" style="left:160px;top:693px;width:70px;height:70px;border-radius:50%;background:#bdbdbd;border:5px solid #8c8c8c;box-shadow:0 0 0 3px #4a4a4a"></button>
 <div id="res" class="abs" style="left:16px;right:16px;top:634px;height:186px;border-radius:22px;background:#f0f0f0;display:none;animation:up .22s ease-out"></div>`,
 init(o){
  const vid=$('#vid'),T=$('#camT');let live=false,alive=true;
  if(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia){
   navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1280}},audio:false}).then(st=>{
    if(!alive){st.getTracks().forEach(t=>t.stop());return}stream=st;vid.srcObject=st;vid.style.display='block';live=true;vid.play().catch(()=>{})
   }).catch(()=>{T.innerHTML='按下方按鈕開啟相機拍照<br>拍完後點畫面可以移動圓圈'})
  }else T.innerHTML='按下方按鈕開啟相機拍照<br>拍完後點畫面可以移動圓圈';
  CAM.live=()=>live&&vid.readyState>=2;
  const shot=$('#shot');
  let drag=false;const pos=e=>{const r=shot.getBoundingClientRect();CAM.at((e.clientX-r.left)/SC,(e.clientY-r.top)/SC)};shot.style.touchAction='none';
  shot.onpointerdown=e=>{if(CAM.state!=='shot')return;drag=true;shot.setPointerCapture(e.pointerId);pos(e)};shot.onpointermove=e=>{if(drag)pos(e)};shot.onpointerup=()=>{drag=false};
  const pv=document.createElement('canvas');pv.width=390;pv.height=788;const pvx=pv.getContext('2d',{willReadFrequently:true});
  const liveIv=setInterval(()=>{if(CAM.state!=='live'||!CAM.live())return;const v=vid,s2=Math.max(390/v.videoWidth,788/v.videoHeight);pvx.drawImage(v,(390-v.videoWidth*s2)/2,(788-v.videoHeight*s2)/2,v.videoWidth*s2,v.videoHeight*s2);const r=analyze(pvx,195,274,CAM.R);const d=$('#cdot');d.style.display='block';d.style.background=r.hex;T.innerHTML=`對準中：<b>${zh(r.fam)}色</b>・按下方按鈕吸取`},300);
  CAM.state='live';CAM.mode=o.mode;
  return()=>{alive=false;clearInterval(liveIv);if(stream){stream.getTracks().forEach(t=>t.stop());stream=null}}
 }};
const CAM={pt:{x:195,y:274},R:24,
 at(x,y){x=Math.max(60,Math.min(330,x));y=Math.max(60,Math.min(450,y));CAM.pt={x,y};const R=$('#ring');R.style.left=x-78+'px';R.style.top=y+56-78+'px';CAM.read(true)},
 freeze(src,sw,sh){const c=$('#shot'),x=c.getContext('2d',{willReadFrequently:true});const W=390,H=788,s=Math.max(W/sw,H/sh);
  x.fillStyle='#3a3a3a';x.fillRect(0,0,W,H);x.drawImage(src,(W-sw*s)/2,(H-sh*s)/2,sw*s,sh*s);c.style.display='block';$('#vid').style.display='none';CAM.state='shot';CAM.read()},
 read(quiet){const c=$('#shot');const r=analyze(c.getContext('2d',{willReadFrequently:true}),CAM.pt.x,CAM.pt.y,CAM.R);CAM.got=r;
  const d=$('#cdot');d.style.display='block';d.style.background=r.hex;if(!quiet)sfx('ok');CAM.panel()},
 panel(){const r=CAM.got,n=S.inv[r.fam]||0,g=CAM.mode!=='free';$('#shut').style.display='none';const T=$('#camT');T.style.top='604px';T.innerHTML='顏色不對？拖動圓圈對準想要的地方';const p=$('#res');p.style.display='block';
  p.innerHTML=`<i class="abs" style="left:22px;top:22px;width:76px;height:76px;border-radius:50%;background:${r.hex};border:3px solid var(--ink)"></i>
  <div class="abs" style="left:114px;top:24px"><div style="font-size:12px;color:#777">吸到的顏色</div><div style="font-size:22px;font-weight:900;line-height:32px">${zh(r.fam)}色</div><div style="font-size:11px;color:#777">${g?'用在遊戲裡':n?`已收集過 ${n} 次`:'第一次收集到這個顏色！'}</div></div>
  <button class="btn ob" style="left:20px;right:auto;width:127px;top:114px" data-a="reshoot">重新吸取</button>
  <button class="btn gb" style="left:158px;right:20px;top:114px" data-a="${g?'usecam':'keep'}">${g?'使用這個顏色':'收下這個顏色'}</button>`}
};
A.shoot=()=>{
 if(CAM.live&&CAM.live()){const v=$('#vid');CAM.pt={x:195,y:274};CAM.freeze(v,v.videoWidth,v.videoHeight)}
 else{const fi=$('#fileCam');fi.value='';fi.onchange=()=>{const f=fi.files[0];if(!f)return;const url=URL.createObjectURL(f);const im=new Image();im.onload=()=>{if(cur!=='cam')return;CAM.pt={x:195,y:274};CAM.freeze(im,im.naturalWidth,im.naturalHeight);URL.revokeObjectURL(url)};im.onerror=()=>toast('讀不到這張照片，換一張試試');im.src=url};fi.click()}
};
A.reshoot=()=>{go('cam',{mode:CAM.mode},false)};
A.usecam=()=>{const r=CAM.got;RET[CAM.mode](r.fam,r.hex,'cam')};
A.keep=()=>{const r=CAM.got;const lv=limUse('phone');setTimeout(()=>{if(lv.until)toast(`直接吸色 ${LIM_N} 次用完了，休息 10 分鐘讓眼睛放鬆一下吧`);else toast(`直接吸色還可以用 ${LIM_N-lv.n} 次`)},700);addColor(r.fam,r.hex);const id=pickCreature(r.fam);if(id)addCreature(id,`吸到${zh(r.fam)}色時`,'家長的手機');sfx('win');go('found',{fam:r.fam,hex:r.hex,id})};
const camExit=()=>{const m=CAM.mode;if(m==='free')go('home');else RET[m](null)};
A.camback=()=>{if(CAM.state==='shot'){A.reshoot();return}camExit()};A.camx=camExit;

SCR.found={html:o=>`
 <div class="abs" style="left:0;top:0;width:390px;height:468px;background:var(--g);border-radius:0 0 28px 28px">
  ${o.id?`<div class="abs" style="left:0;right:0;top:78px;text-align:center;font-size:27px;font-weight:900">遇見新的小生物！</div>
  <img src="${IMG(o.id)}" alt="" class="abs" style="left:95px;top:122px;width:200px;height:200px;animation:pop .5s">
  <div class="abs" style="left:0;right:0;top:326px;text-align:center;font-size:22px;font-weight:900">「${esc(NAMES[o.id]||'小生物')}」</div>
  <div class="abs" style="left:0;right:0;top:376px;text-align:center"><span class="pill" style="height:34px;border:2px solid #fff;background:var(--ink)">${swatch(o.hex,18,'border:2px solid #fff')}吸到${zh(o.fam)}色時出現</span></div>`
  :`<div class="abs" style="left:0;right:0;top:78px;text-align:center;font-size:27px;font-weight:900">收集到${zh(o.fam)}色！</div>
  <div class="abs" style="left:115px;top:130px;width:160px;height:160px;border-radius:50%;background:${o.hex};border:6px solid #fff;animation:pop .5s"></div>
  <div class="abs" style="left:30px;right:30px;top:318px;text-align:center;font-size:16px;font-weight:700;line-height:1.6">沒有小生物身上有${zh(o.fam)}色<br>這次沒有遇到小生物，換個顏色試試吧</div>`}
 </div>
 <div class="card" style="left:20px;top:494px;width:350px;height:88px;border-radius:18px;padding:14px 16px">
  <div style="font-size:13px;font-weight:700">今天收集的顏色</div>
  <div style="display:flex;gap:10px;margin-top:10px">${S.todayList.map((h,i,a)=>swatch(h,28,i===a.length-1?'box-shadow:0 0 0 2.5px var(--ink)':'')).join('')}</div>
 </div>
 <button class="btn gb b2" data-a="book:home">收進圖鑑</button>
 <button class="btn ob b1" data-a="cam:free">繼續吸色</button>
 ${hdr('','cam:free',rb('go:home',IC.x,'回到首頁'))}`};

/* ========== INVENTORY SHEET ========== */
function openInv(mode){
 const fams=[...COLOR_FAMS,'black','white','gray'].filter(f=>COLOR_FAMS.includes(f)||S.inv[f]);
 layer(`<div class="ov" data-a="close"></div><div class="sheet"><div class="grab"></div><h3>選擇已收集的顏色</h3>
 <div class="invg">${fams.map(f=>{const n=S.inv[f]||0;return `<button class="inv ${n?'':'no'}" ${n?`data-a="useinv:${mode}:${f}"`:'disabled'}><i style="background:${FAM[f].hex}"></i>${zh(f)}色<small>庫存 ${n}</small></button>`}).join('')}</div>
 <div class="sub" style="text-align:center;margin-top:14px">平常用「吸色」收集顏色，就會存進庫存</div></div>`);
}
A.inv=m=>m==='riddle'?openRMine():openInv(m);
/* riddle: send one of my creatures; any of its colours can answer, each creature only once per picture */
function openRMine(){const used=RG.usedC||[],ids=Object.keys(S.coll).filter(id=>CR[id]&&!used.includes(id));
 layer(`<div class="ov" data-a="close"></div><div class="sheet"><div class="grab"></div><h3>選擇我的小生物</h3>
 <div class="sub" style="text-align:center;margin:-4px 0 12px">小生物身上有答案的顏色就能用・每隻只能用一次${used.length?`（已用 ${used.length} 隻）`:''}</div>
 ${ids.length?`<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;max-height:430px;overflow-y:auto;padding:2px">${ids.map(id=>`<button class="press" data-a="rmine:${id}" style="border-radius:14px;background:#e3e3e3;padding:8px 2px 7px;display:flex;flex-direction:column;align-items:center;gap:3px">
  <span style="width:54px;height:54px;border-radius:50%;background:#fff;overflow:hidden;display:block"><img src="${IMG(id)}" alt="" style="width:100%;height:100%"></span>
  <b style="font-size:11px;max-width:76px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(NAMES[id]||'')}</b>
  <span style="display:flex;gap:2px;flex-wrap:wrap;justify-content:center;max-width:72px">${CR[id].f.map(f=>`<i style="width:8px;height:8px;border-radius:50%;background:${FAM[f].hex}"></i>`).join('')}</span></button>`).join('')}</div>`
 :'<div class="sub" style="text-align:center;padding:30px 0">小生物都用過了，用吸色去找顏色吧</div>'}</div>`)}
A.rmine=id=>{if(!CR[id]||!RG.pair)return;const P=RG.pair,D=RG.done||[false,false],fs=CR[id].f;
 const f=fs.includes(P[0].fam)&&!D[0]?P[0].fam:(!linked()&&fs.includes(P[1].fam)&&!D[1]?P[1].fam:fs[0]);
 (RG.usedC=RG.usedC||[]).push(id);closeLayer();
 const r=RET.riddle(f,FAM[f].hex,'inv');if(r==='ok')setTimeout(()=>toast(`「${NAMES[id]||'小生物'}」幫忙塗上了${zh(f)}色！`),900)};
A.useinv=a=>{const[m,f]=a.split(':');if(!(S.inv[f]>0))return;S.inv[f]--;save();closeLayer();RET[m](f,FAM[f].hex,'inv')};

/* ========== GAMES MENU ========== */
SCR.games={html:()=>`<img src="img/games.jpg" alt="" style="position:absolute;inset:0;width:390px;height:844px">
 <button class="abs" data-a="go:home" aria-label="返回" style="left:14px;top:4px;width:48px;height:48px;border-radius:50%"></button>
 <button class="abs press" data-a="go:riddle1" aria-label="顏色謎語" style="left:25px;top:158px;width:340px;height:194px;border-radius:16px"></button>
 <button class="abs press" data-a="go:forest1" aria-label="灰色之森" style="left:25px;top:372px;width:340px;height:194px;border-radius:16px"></button>
 <button class="abs press" data-a="go:tetris1" aria-label="灰色俄羅斯" style="left:25px;top:586px;width:340px;height:194px;border-radius:16px"></button>`};

/* ========== PAUSE MODAL ========== */
function pauseModal(pre){layer(`<div class="ov" style="background:rgba(40,40,40,.5)"></div><div class="modal" style="top:210px;padding:28px 22px 22px">
 <div class="mi"><span style="width:26px;height:26px;display:block">${IC.pause}</span></div><h2>暫停中</h2><div class="sub">孩子的手環也會一起暫停</div>
 <button class="btn gb mb" style="margin-top:22px" data-a="${pre}resume">繼續遊戲</button><button class="btn ob mb" data-a="${pre}restart">重新開始</button><button class="btn kb mb" data-a="${pre}leave">離開遊戲</button></div>`)}
const linked=()=>watchOnline();
const chipsHTML=(y,a,b)=>`<div class="chips" style="top:${y}px"><div class="chip"><i class="dot"></i>${a}</div><div class="chip"><i class="dot ${linked()?'':'off'}"></i>${linked()?b:'手環未連線'}</div></div>`;
const segHTML=(y,cur,act,labels)=>`<div class="seg" style="top:${y}px">${labels.map((l,i)=>`<button class="${i===cur?'on':''}" data-a="${act}:${i}">${l}</button>`).join('')}</div>`;

/* ========== RIDDLE (色彩謎語) ========== */
const PIC={};const MINA=300;
function loadPic(id){return new Promise(res=>{if(PIC[id])return res(PIC[id]);const im=new Image();im.onload=()=>{
 const N=360,c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,N,N);
 const d=x.getImageData(0,0,N,N),o=d.data,g=new Uint8ClampedArray(o.length),fam=new Int8Array(N*N).fill(-1);const keep=picF(id).map(f=>COLOR_FAMS.indexOf(f));
 const mean={};
 for(let p=0;p<N*N;p++){const i=p*4;if(o[i+3]<=200)continue;const f=famArt(o[i],o[i+1],o[i+2]);if(keep.includes(f)){const m=mean[f]||(mean[f]=[0,0,0,0]);m[0]+=o[i];m[1]+=o[i+1];m[2]+=o[i+2];m[3]++}}
 const near=(r,gg,b)=>{let bk=-1,bd=1e9;for(const k of keep){const m=mean[k];if(!m)continue;const dd=(r-m[0]/m[3])**2+(gg-m[1]/m[3])**2+(b-m[2]/m[3])**2;if(dd<bd){bd=dd;bk=k}}return bk};
 for(let p=0;p<N*N;p++){const i=p*4,r=o[i],gg=o[i+1],b=o[i+2],a=o[i+3];let f=a>200?famArt(r,gg,b):-1;if(f>=0&&!keep.includes(f))f=near(r,gg,b);fam[p]=f;
  const L=.3*r+.59*gg+.11*b;let v;
  if(f>=0)v=255-(255-L)*.14;else v=L<200?Math.min(255,90+L*.35):255-(255-L)*.4;
  g[i]=g[i+1]=g[i+2]=v;g[i+3]=a}
 // regions: 4-connected pixels of the same colour family, split by the black lines
 const lab=new Int32Array(N*N).fill(-1),comps=[],st=new Int32Array(N*N);
 for(let p=0;p<N*N;p++){if(fam[p]<0||lab[p]>=0)continue;const f=fam[p],id2=comps.length;let sp=0,n=0,sx=0,sy=0,y0=N,y1=0;st[sp++]=p;lab[p]=id2;const px=[];
  while(sp){const q=st[--sp];px.push(q);n++;const qy=(q/N)|0,qx=q-qy*N;sx+=qx;sy+=qy;if(qy<y0)y0=qy;if(qy>y1)y1=qy;
   if(qx>0&&lab[q-1]<0&&fam[q-1]===f){lab[q-1]=id2;st[sp++]=q-1}if(qx<N-1&&lab[q+1]<0&&fam[q+1]===f){lab[q+1]=id2;st[sp++]=q+1}
   if(qy>0&&lab[q-N]<0&&fam[q-N]===f){lab[q-N]=id2;st[sp++]=q-N}if(qy<N-1&&lab[q+N]<0&&fam[q+N]===f){lab[q+N]=id2;st[sp++]=q+N}}
  comps.push({f,px,n,cx:sx/n,cy:sy/n,y0,y1})}
 const big=comps.filter(c=>c.n>=MINA);
 if(!big.length&&comps.length)big.push(comps.reduce((a,b)=>a.n>b.n?a:b));
 comps.forEach(c=>{if(big.includes(c))return;let best=null,bd=1e9;for(const b of big){const dd=(b.cx-c.cx)**2+(b.cy-c.cy)**2+(b.f===c.f?0:1e6);if(dd<bd){bd=dd;best=b}}
  if(best){best.px=best.px.concat(c.px);best.y0=Math.min(best.y0,c.y0);best.y1=Math.max(best.y1,c.y1)}});
 big.sort((a,b)=>a.cy-b.cy||a.cx-b.cx);
 const regs=big.map(c=>({f:COLOR_FAMS[c.f],ix:Int32Array.from(c.px),y0:c.y0,y1:c.y1}));
 res(PIC[id]={o,g,regs,N})};im.src=IMG(id)})}
function drawPic(cv,P,prog){const x=cv.getContext('2d'),N=P.N,img=x.createImageData(N,N),d=img.data;d.set(P.g);
 for(const k in prog){const p=prog[k];if(!(p>0))continue;const R=P.regs[k];if(!R)continue;const cut=R.y1-(R.y1-R.y0+1)*p,ix=R.ix;
  for(let j=0;j<ix.length;j++){const q=ix[j];if(((q/N)|0)>=cut){const i=q*4;d[i]=P.o[i];d[i+1]=P.o[i+1];d[i+2]=P.o[i+2];d[i+3]=P.o[i+3]}}}
 x.putImageData(img,0,0)}
const DIFF=['簡單','普通','複雜'];
const RP={};RIDDLE_PICS.forEach(r=>RP[r.id]=r);const picF=id=>((CR[id]||RP[id])||{f:[]}).f;
const tierOf=n=>n>=2&&n<=4?0:n>=6&&n<=8?1:n>=9?2:-1;
const pool=d=>Object.keys(REGN).filter(id=>(CR[id]||RP[id])&&tierOf(REGN[id])===d);
let R1={diff:1,pic:null};
const RG={};
SCR.riddle1={html:()=>{if(!R1.pic||!pool(R1.diff).includes(R1.pic))R1.pic=rnd(pool(R1.diff));
 return hdr('色彩謎語','go:games')+`
 <button class="card" data-a="rpic" aria-label="換一張圖案" style="left:20px;top:64px;width:350px;height:280px;border-radius:26px"><canvas id="pv" width="360" height="360" style="position:absolute;left:55px;top:20px;width:240px;height:240px"></canvas>
  <span class="abs" style="left:14px;bottom:12px;font-size:11px;color:#555;font-weight:700">${REGN[R1.pic]} 個色塊</span><span class="abs" style="right:12px;bottom:12px;font-size:11px;color:#888;font-weight:500">點一下換圖案</span></button>
 <button class="abs press" data-a="rhelp" aria-label="玩法說明" style="left:310px;top:80px;width:40px;height:40px;border-radius:50%;background:var(--g);font-size:20px;font-weight:900">?</button>
 <div class="abs" style="left:20px;top:362px;font-size:22px;font-weight:900">找顏色，把圖案塗滿</div>
 <div class="abs sub" style="left:20px;top:402px;font-size:13px">每個被黑線圍起來的色塊就是一題，色塊越多越難</div>
 <div class="lbl" style="top:440px">圖案複雜度</div>
 ${segHTML(468,R1.diff,'rdiff',['簡單','普通','複雜'])}
 <div class="abs sub" style="left:20px;right:20px;top:522px;font-size:12px">${['2～4 個色塊・幾分鐘就能完成','6～8 個色塊・需要多找幾種顏色','9 個以上色塊・顏色多、要找很久'][R1.diff]}</div>
 ${chipsHTML(552,'家長手機已就緒','孩子手環已連線')}
 <button class="btn gb b1" data-a="rstart">開始遊戲</button>`},
 init(){loadPic(R1.pic).then(P=>{const c=$('#pv');if(c)drawPic(c,P,{})})}};
A.rdiff=i=>{R1.diff=+i;R1.pic=null;go('riddle1',{},false)};
A.rpic=()=>{const p=pool(R1.diff).filter(x=>x!==R1.pic);R1.pic=rnd(p);go('riddle1',{},false)};
A.rhelp=()=>layer(`<div class="ov" data-a="close"></div><div class="modal" style="top:170px"><div class="mi" style="background:var(--g);color:var(--ink);font-size:26px;font-weight:900">?</div><h2>怎麼玩</h2>
 <div style="text-align:left;font-size:13px;line-height:1.8;color:#444;margin:10px 0">1. 圖案裡每一塊被黑線圍起來的地方，就是一個要塗的色塊。<br>2. 爸媽和孩子一人一題顏色謎語，各自負責一個色塊，兩題都找到才換下一輪。<br>3. 猜出答案後，用「吸色」到身邊找那個顏色，或派出身上有那個顏色的小生物（每隻只能用一次）。<br>4. 顏色對了，那個色塊就會被塗上；猜錯 3 次挑戰就失敗。</div><button class="btn gb mb" data-a="close">知道了</button></div>`);
function rStart(pic){return loadPic(pic).then(P=>{Object.assign(RG,{pic,regs:P.regs.map((r,i)=>({i,fam:r.f})),fams:[...new Set(P.regs.map(r=>r.f))],found:[],errors:0,count:0,t0:Date.now(),acc:0,paused:false,pair:null,used:[],usedC:[],busy:false})})}
A.rstart=()=>{rStart(R1.pic).then(()=>go('riddle2'))};
const rRem=()=>RG.regs.filter(r=>!RG.found.includes(r.i));
function rPair(){
 const rem=rRem();if(!rem.length)return;const a=rnd(rem);let others=rem.filter(r=>r!==a&&r.fam!==a.fam);if(!others.length)others=rem.filter(r=>r!==a);const b=others.length?rnd(others):a;
 const pickT=f=>{let opts=RIDDLES[f].filter(t=>!RG.used.includes(t));if(!opts.length){RG.used=RG.used.filter(t=>!RIDDLES[f].includes(t));opts=RIDDLES[f]}const t=rnd(opts);RG.used.push(t);return t};
 RG.pair=[{r:a.i,fam:a.fam,t:pickT(a.fam)},{r:b.i,fam:b.fam,t:a===b?'':pickT(b.fam)}];if(a===b)RG.pair[1].t=RG.pair[0].t;RG.done=[false,false];
 const my=RG.pair;
 if(AI&&a.fam!==b.fam){const bad=/[紅橙橘黃綠藍紫粉棕黑白灰色]/;
  const q=`你是兒童顏色遊戲「採色」的出題者。請寫兩句給 4 到 8 歲小孩猜的顏色謎語，第一句的答案是「${zh(a.fam)}色」，第二句的答案是「${zh(b.fam)}色」。規則：每句 10 到 22 個中文字，用繁體中文，描述生活中常見、小孩看過的東西；句子裡絕對不能出現任何顏色的字（紅、橙、橘、黃、綠、藍、紫、粉、棕、黑、白、灰、色）。只回傳 JSON：{"a":"第一句","b":"第二句"}`;
  Promise.race([AI.json(q,{modelTier:'quick'}),new Promise((_,j)=>setTimeout(()=>j('t'),9000))]).then(v=>{
   if(RG.pair!==my||!v)return;if(typeof v.a==='string'&&v.a.length<40&&!bad.test(v.a))my[0].t=v.a;if(typeof v.b==='string'&&v.b.length<40&&!bad.test(v.b))my[1].t=v.b;
   if(cur==='riddle2'&&!RG.busy)rBubbles()}).catch(()=>{});
 }
}
const rElapsed=()=>RG.acc+(RG.paused?0:Date.now()-RG.t0);
function rBubbles(){const b=$('#rb');if(!b||!RG.pair)return;const D=RG.done||[false,false],P=RG.pair,same=P[0].r===P[1].r;
 const ok=i=>`<div style="display:flex;align-items:center;gap:6px;font-size:11px;font-weight:700;margin-top:4px">${swatch(FAM[P[i].fam].hex,14)}答對了！是${zh(P[i].fam)}色</div>`;
 b.innerHTML=`
 <div style="display:flex;gap:10px;align-items:flex-start"><b style="width:36px;height:36px;border-radius:50%;background:var(--ink);color:#fff;display:grid;place-items:center;font-size:13px;flex:none">爸</b><div style="flex:1;background:${D[0]?'#e3e3e3':'var(--g)'};border-radius:12px;padding:10px 12px;font-size:12px;font-weight:500;line-height:1.5"><span class="q1" style="${D[0]?'color:#888;text-decoration:line-through':''}"></span>${D[0]?ok(0):`<div style="font-size:10.5px;color:#3d5200;margin-top:2px">家長的題目・用手機吸色${same?'（最後一塊，兩人一起找）':''}</div>`}</div></div>
 <div style="display:flex;gap:10px;align-items:flex-start;margin-top:12px"><b style="width:36px;height:36px;border-radius:50%;background:#e3e3e3;display:grid;place-items:center;font-size:13px;flex:none">孩</b><div style="flex:1;background:${D[1]?'#e3e3e3':'#fafafa'};border:1.5px solid #e3e3e3;border-radius:12px;padding:9px 12px;font-size:12px;font-weight:500;line-height:1.5"><span class="q2" style="${D[1]?'color:#888;text-decoration:line-through':''}"></span>${D[1]?ok(1):`<div style="font-size:10.5px;color:#888;margin-top:2px">${linked()?'孩子的題目・已傳到手環':'手環未連線，請念給孩子聽'}</div>`}</div></div>`;
 b.querySelector('.q1').textContent=P[0].t;b.querySelector('.q2').textContent=P[1].t}
SCR.riddle2={html:()=>{
 if(!RG.pair)rPair();const tot=RG.regs.length,n=RG.found.length,sh=RG.found.slice(-9);
 return hdr('色彩謎語','rleave',rb('rpause',IC.pause,'暫停'))+`
 <div class="abs" style="left:20px;top:66px;width:296px;height:8px;border-radius:4px;background:#e3e3e3"><div style="height:100%;border-radius:4px;background:var(--g);width:${n/tot*100}%;transition:width .4s"></div></div>
 <div class="abs" style="right:20px;top:60px;font-size:12px;font-weight:700">${n} / ${tot} 塊</div>
 <div id="rcard" class="card" style="left:20px;top:92px;width:350px;height:340px;border-radius:26px"><canvas id="rc" width="360" height="360" style="position:absolute;left:30px;top:25px;width:290px;height:290px"></canvas></div>
 <div class="abs" style="left:20px;right:20px;top:448px;display:flex;align-items:center;gap:6px;font-size:12px;color:#777;white-space:nowrap">已塗好
  ${n>9?`<span style="font-size:11px">+${n-9}</span>`:''}${sh.map(i=>swatch(FAM[RG.regs[i].fam].hex,20)).join('')}${n<tot?'<i class="sw" style="width:20px;height:20px;border:2px dashed #aaa"></i>':''}</div>
 <div class="lbl" style="top:484px">一人一題謎語<span style="font-size:11px;color:#888;font-weight:500;margin-left:8px">兩題都找到才換下一輪</span></div>
 <div id="rb" class="abs" style="left:20px;right:20px;top:516px"></div>
 <div class="abs" style="left:20px;right:20px;top:668px;display:flex;justify-content:space-between;align-items:center;font-size:12px;color:#555">找錯次數<span id="rerr" style="display:flex;gap:7px">${[0,1,2].map(i=>`<i class="sw" style="width:12px;height:12px;${i<RG.errors?'background:var(--ink)':'border:1.5px solid #999'}"></i>`).join('')}</span></div>
 <div class="abs" style="left:20px;right:16px;top:776px;display:flex;gap:6px;height:52px">
  <button class="press gb" data-a="cam:riddle" style="width:96px;border-radius:12px;font-weight:700;font-size:14px">吸色</button>
  <button class="press gb" data-a="inv:riddle" style="flex:1;border-radius:12px;font-weight:700;font-size:14px">選擇我的小生物</button>
  <button class="press ob" data-a="rnew" style="width:112px;border-radius:12px;font-weight:700;font-size:14px">換一批謎語</button></div>`},
 init(o){rBubbles();loadPic(RG.pic).then(P=>{const c=$('#rc');if(!c)return;const pr={};RG.found.forEach(i=>pr[i]=1);if(o.reveal!=null)pr[o.reveal]=0;drawPic(c,P,pr);if(o.reveal!=null)rReveal(P,o.reveal)});if(o.fail)rFail()}};
function rReveal(P,k){RG.busy=true;const c=$('#rc'),t0=performance.now(),pr={};RG.found.forEach(i=>pr[i]=1);
 const step=t=>{if(cur!=='riddle2'||!c.isConnected){RG.busy=false;return}const p=Math.min(1,(t-t0)/900);pr[k]=p;drawPic(c,P,pr);
  if(p<1)requestAnimationFrame(step);else{RG.busy=false;if(RG.found.length===RG.regs.length){RG.acc=rElapsed();RG.paused=true;sfx('win');setTimeout(()=>go('riddle3'),500)}else{if(RG.done&&RG.done[0]&&RG.done[1])rPair();go('riddle2',{},false)}}};
 requestAnimationFrame(step)}
RET.riddle=(f,hex,src)=>{
 if(!f){go('riddle2');return}
 const w=src==='watch',who=w?'孩子的手環：':'',P=RG.pair,D=RG.done||(RG.done=[false,false]),remF=rRem().map(r=>r.fam);
 const mine=w?1:0,other=1-mine;let hit=-1;
 if(P[mine].fam===f&&!D[mine])hit=mine;else if(!w&&!linked()&&P[other].fam===f&&!D[other])hit=other;
 if(hit>=0){D[hit]=true;if(P[0].r===P[1].r)D[0]=D[1]=true;const k=P[hit].r;if(!RG.found.includes(k))RG.found.push(k);RG.count++;sfx('ok');
  const wait=D[0]&&D[1]?'':(hit===1?'，等爸媽找到他們的顏色':'，等孩子找到他的顏色');
  go('riddle2',{reveal:k});toast(`${who}答對了！是${zh(f)}色${wait}`);return'ok'}
 if(P[other].fam===f&&!D[other]){if(cur!=='riddle2')go('riddle2');toast(w?'孩子的手環：這是爸媽的題目喔':'這是孩子的題目，讓孩子用手環找喔');return'mine'}
 if(remF.includes(f)){if(cur!=='riddle2')go('riddle2');toast(`${who}圖案裡有${zh(f)}色，但不是這一題的答案喔`);return'near'}
 RG.errors++;sfx('bad');
 if(RG.errors>=3){RG.acc=rElapsed();RG.paused=true;go('riddle2',{fail:1});return'fail'}
 go('riddle2');toast(`${who}${zh(f)}色不對喔，再想想！`);const c=$('#rcard');if(c)c.style.animation='hurt .4s';return'bad'};
function rFail(){layer(`<div class="ov"></div><div class="modal" style="top:220px"><div class="mi" style="font-size:26px;font-weight:900">!</div><h2>挑戰失敗</h2><div class="sub">找錯 3 次了，換個方式再試試看！</div>
 <button class="btn gb mb" style="margin-top:22px" data-a="rrestart">再試一次</button><button class="btn ob mb" data-a="rswap">換一張圖案</button><button class="btn kb mb" data-a="rleave2">離開遊戲</button></div>`)}
A.rnew=()=>{rPair();rBubbles();toast('換了一批新的謎語')};
A.rpause=()=>{RG.acc=rElapsed();RG.paused=true;pauseModal('r')};
A.rresume=()=>{RG.paused=false;RG.t0=Date.now();closeLayer()};
A.rrestart=()=>{rStart(RG.pic).then(()=>go('riddle2'))};
A.rleave=()=>go('riddle1');A.rleave2=()=>go('riddle1');
A.rswap=()=>{const p=pool(R1.diff).filter(x=>x!==RG.pic);R1.pic=rnd(p);rStart(R1.pic).then(()=>go('riddle2'))};
SCR.riddle3={html:()=>`${hdr('色彩謎語','go:riddle1',rb('go:games',IC.x,'關閉'))}
 <div class="card" style="left:20px;top:64px;width:350px;height:340px;border-radius:26px;background:var(--g)"><img src="${IMG(RG.pic)}" alt="" style="position:absolute;left:30px;top:25px;width:290px;height:290px;animation:pop .5s"></div>
 <div class="abs" style="left:0;right:0;top:424px;text-align:center;font-size:26px;font-weight:900">圖案完成！</div>
 <div class="abs sub" style="left:0;right:0;top:466px;text-align:center;font-size:13px">${RG.regs.length} 個色塊全部塗滿了</div>
 ${[['用時',mmss(RG.acc)],['謎語',RG.count+' 句'],['找錯',RG.errors+' 次']].map(([k,v],i)=>`<div class="stat" style="left:${20+i*120}px;top:504px;width:110px"><small>${k}</small><b>${v}</b></div>`).join('')}
 <button class="btn gb b2" data-a="rrestart">再玩一次</button><button class="btn ob b1" data-a="rswap">換一張圖案</button>`};

/* ========== GREY FOREST (灰色之森) ========== */
let FSel=null;const FG={};
const mHP=i=>80+10*i;
SCR.forest1={html:()=>{
 const cl=S.forest;if(FSel==null||FSel>Math.min(cl,15))FSel=Math.min(cl,15);const M=MONSTERS[FSel];
 const rows=MONSTERS.map((m,i)=>{if(i===FSel)return'';
  if(i<=cl)return `<button data-a="fsel:${i}" style="width:100%;height:64px;display:flex;align-items:center;gap:12px;border-bottom:1.5px solid #d9d9d9;text-align:left"><span style="width:40px;height:40px;border-radius:50%;background:#e3e3e3;overflow:hidden;flex:none"><img src="${IMG(m.id)}" alt="" style="width:100%;height:100%"></span><span style="flex:1;font-size:12px;color:#777">・Lv.${i+1}</span>${i<cl?'<span style="font-size:11px;font-weight:700;background:var(--g);border-radius:6px;padding:3px 8px">已攻略</span>':'<span style="font-size:11px;font-weight:700;border:1.5px solid var(--ink);border-radius:6px;padding:2px 8px">挑戰中</span>'}</button>`;
  return `<div style="height:64px;display:flex;align-items:center;gap:12px;border-bottom:1.5px solid #d9d9d9"><span style="width:40px;height:40px;border-radius:50%;background:#e3e3e3;display:grid;place-items:center;color:#777;flex:none"><span style="width:20px;height:20px;display:block">${IC.lock}</span></span><span style="flex:1;font-size:13px;color:#777;letter-spacing:2px">? ? ?<small style="letter-spacing:0;font-size:12px">・Lv.${i+1}</small></span><span style="font-size:11px;color:#777">打倒第 ${i} 關解鎖</span></div>`}).join('');
 return hdr('灰霧森林','go:games')+`
 <div class="card" style="left:20px;top:64px;width:350px;height:240px;border-radius:26px">
  <span class="abs" style="left:16px;top:16px;background:var(--ink);color:#fff;font-size:11px;font-weight:700;height:24px;line-height:24px;padding:0 10px;border-radius:12px">第 ${FSel+1} 關</span>
  ${FSel<cl?'<span class="abs" style="right:16px;top:16px;font-size:11px;font-weight:700;background:var(--g);border-radius:6px;padding:3px 8px">已攻略</span>':''}
  <img src="${IMG(M.id)}" alt="" style="position:absolute;left:80px;top:20px;width:190px;height:190px;animation:bob 2.6s ease-in-out infinite"></div>
 <div class="abs sub" style="left:0;right:0;top:320px;text-align:center;font-size:14px">Lv.${FSel+1}・血量 ${mHP(FSel)}</div>
 <div class="abs" style="left:20px;top:350px;display:flex;align-items:center;gap:8px;font-size:12px"><span style="color:#777">弱點顏色</span>
  ${M.w.map(f=>`<span style="height:26px;border-radius:13px;background:#e3e3e3;display:flex;align-items:center;gap:5px;padding:0 10px 0 5px;font-weight:700">${swatch(FAM[f].hex,16)}${zh(f)}</span>`).join('')}</div>
 <div class="lbl" style="top:392px">其他怪物</div>
 <div class="abs" style="left:20px;right:20px;top:418px;bottom:84px;overflow-y:auto">${rows}</div>
 <button class="btn gb b1" data-a="fstart">開始挑戰</button>`}};
A.fsel=i=>{FSel=+i;go('forest1',{},false)};
const cFams=id=>(CR[id]&&CR[id].f)||[];
const cWeak=(id,m)=>cFams(id).filter(f=>m.w.includes(f));
const cPow=(id,m)=>cFams(id).length*10+cWeak(id,m).length*8;
function fTeam(m){const own=Object.keys(S.coll).filter(id=>CR[id]&&CR[id].f.length);
 const src=(own.length>=3?own:own.concat(CREATURES.map(c=>c.id).filter(id=>CR[id].f.length&&!own.includes(id)))),t=[],cov=new Set();
 const dens=id=>cWeak(id,m).length/Math.max(1,cFams(id).length);const rank=src.slice().sort((a,b)=>dens(b)-dens(a)||cWeak(b,m).length-cWeak(a,m).length||(own.includes(b)-own.includes(a)));
 // 1) cover every weakness colour, 2) add one strong creature (many colours), 3) fill
 for(const id of rank){if(t.length>=3)break;const nw=cWeak(id,m).filter(f=>!cov.has(f));if(nw.length&&(own.includes(id)||own.length<3)){t.push(id);nw.forEach(f=>cov.add(f))}}
 if(t.length<3){const strong=src.filter(id=>!t.includes(id)&&cWeak(id,m).length).sort((a,b)=>cPow(b,m)-cPow(a,m))[0];if(strong)t.push(strong)}
 for(const id of rank){if(t.length>=3)break;if(!t.includes(id))t.push(id)}
 return t}
const cMain=id=>(CR[id]&&CR[id].f[0])||'gray';
function fStart(l){clearInterval(FG.iv);const m=MONSTERS[l];Object.assign(FG,{lvl:l,m,max:mHP(l),hp:mHP(l),me:5,sk:0,team:fTeam(m),round:Math.max(22,40-l*1.2),left:0,shield:false,t0:Date.now(),acc:0,paused:false,cols:new Set(),over:false,last:Date.now(),atk:null,busy:false,prog:[[],[],[]],msg:null});FG.prog=FG.team.map(()=>[]);
 FG.left=FG.round;FG.iv=setInterval(fTick,200)}
A.fstart=()=>{fStart(FSel);go('forest2')};
const fElapsed=()=>FG.acc+(FG.paused?0:Date.now()-FG.t0);
function fTick(){const now=Date.now(),dt=now-FG.last;FG.last=now;if(FG.paused||FG.over)return;if(cur!=='forest2'&&cur!=='cam')return;
 FG.left-=dt/1000;
 if(FG.left<=0){FG.left=FG.round;
  FG.me--;sfx('hit');if(cur==='forest2'){const f=$('#fl');f.style.animation='none';void f.offsetWidth;f.style.animation='flash .6s';PH.animate([{transform:PH.style.transform+' translateX(-6px)'},{transform:PH.style.transform+' translateX(6px)'},{transform:PH.style.transform}],{duration:300})}toast('怪物攻擊！我方血量 -1')
  if(FG.me<=0){fEnd(false);return}
  if(cur==='forest2')fUI()}
 if(cur==='forest2'){$('#tm').textContent=mmss(FG.left*1000);$('#tb').style.width=FG.left/FG.round*100+'%'}}
function fEnd(win){FG.over=true;FG.acc=fElapsed();clearInterval(FG.iv);
 if(win){FSel=null;if(FG.lvl>=S.forest)S.forest=Math.min(16,FG.lvl+1);FG.reward=rewardCreature();addCreature(FG.reward,'打倒怪物時','灰色之森');save();sfx('win');setTimeout(()=>go('forest5'),900)}
 else{sfx('bad');go('forest4')}}
const fDmg=id=>cPow(id,FG.m);
function fDots(id,got,sz){return cFams(id).map(f=>{const h=got.includes(f);return `<i style="width:${sz}px;height:${sz}px;border-radius:50%;flex:none;box-sizing:border-box;${h?`background:${FAM[f].hex}`:`border:2px solid ${FAM[f].hex};background:transparent`}"></i>`}).join('')}
function fTeamHTML(){return FG.team.map((id,i)=>{const weak=cWeak(id,FG.m).length,on=i===FG.sk,got=FG.prog[i]||[],n=cFams(id).length;
 return `<button class="press" data-a="fsk:${i}" style="position:relative;flex:1;border-radius:16px;background:${on?'#fafafa':'#e3e3e3'};border:2px solid ${on?'var(--ink)':'transparent'};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;padding-top:2px">
  ${weak?'<span style="position:absolute;right:6px;top:6px;font-size:9.5px;font-weight:900;background:var(--ink);color:#fff;border-radius:6px;padding:1px 5px">弱點</span>':''}
  <span style="width:52px;height:52px;border-radius:50%;background:#fff;display:block;overflow:hidden"><img src="${IMG(id)}" alt="" style="width:100%;height:100%"></span>
  <b style="font-size:12px;max-width:96px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(NAMES[id]||'')}</b>
  <span style="display:flex;gap:3px;flex-wrap:wrap;justify-content:center;max-width:100px">${fDots(id,got,11)}</span>
  <span style="font-size:10.5px;font-weight:700;color:#555">${got.length} / ${n} 色・攻擊 ${fDmg(id)}</span></button>`}).join('')}
function fUI(){const s=$('#fteam');if(s)s.innerHTML=fTeamHTML();const h=$('#hpb');if(h){h.style.width=Math.max(0,FG.hp/FG.max*100)+'%';$('#hpt').textContent=`${Math.max(0,FG.hp)} / ${FG.max}`}
 const me=$('#me');if(me)me.innerHTML=[0,1,2,3,4].map(i=>`<i style="width:20px;height:10px;border-radius:4px;background:${i<FG.me?'var(--ink)':'#cfcfcf'}"></i>`).join('')}
SCR.forest2={html:()=>`${hdr('灰霧森林','fleave',rb('fpause',IC.pause,'暫停'))}
 <div class="card" style="left:16px;top:60px;width:354px;height:300px;border-radius:26px;overflow:hidden">
  <div class="abs" style="left:69px;top:16px;width:220px;height:69px;border-radius:14px;background:#f4f4f4;padding:10px 12px">
   <div style="display:flex;justify-content:space-between;font-size:10px;color:#777;line-height:12px"><span>弱點 ${FG.m.w.map(f=>swatch(FAM[f].hex,9)).join(' ')}</span><span>Lv.${FG.lvl+1}</span></div>
   <div style="height:8px;border-radius:4px;background:#e3e3e3;margin-top:6px"><div id="hpb" style="height:100%;border-radius:4px;background:var(--ink);width:${FG.hp/FG.max*100}%;transition:width .5s"></div></div>
   <div id="hpt" style="text-align:right;font-size:10px;color:#777;margin-top:6px">${FG.hp} / ${FG.max}</div></div>
  <img id="mon" src="${IMG(FG.m.id)}" alt="" style="position:absolute;left:92px;top:110px;width:170px;height:170px">
  <div id="dmg" class="abs" style="left:250px;top:120px;font-size:26px;font-weight:900;opacity:0"></div>
  <img id="atkr" alt="" class="abs" style="left:24px;top:190px;width:90px;height:90px;opacity:0"></div>
 <div class="lbl" style="top:380px">出戰小生物</div>
 <div class="abs" style="right:20px;top:377px;height:28px;border-radius:14px;background:var(--ink);color:#fff;display:flex;align-items:center;gap:6px;padding:0 12px;font-size:13px;font-weight:700"><span style="width:15px;height:15px;display:block">${IC.clock}</span><span id="tm">${mmss(FG.left*1000)}</span></div>
 <div class="abs" style="left:20px;right:20px;top:416px;height:6px;border-radius:3px;background:#e3e3e3"><div id="tb" style="height:100%;border-radius:3px;background:var(--g);width:${FG.left/FG.round*100}%"></div></div>
 <div id="fteam" class="abs" style="left:20px;right:20px;top:432px;height:132px;display:flex;gap:8px"></div>
 <div class="abs" style="left:20px;right:20px;top:574px;height:34px;border-radius:12px;background:#e3e3e3;display:flex;align-items:center;justify-content:space-between;padding:0 12px;font-size:12px;font-weight:700">我方血量<span id="me" style="display:flex;gap:8px"></span></div>
 <button class="btn gb" style="left:20px;right:auto;width:170px;top:622px" data-a="cam:forest">手機吸取</button>
 <button class="btn ob" style="left:200px;top:622px" data-a="fmine">我的小生物</button>
 <div class="abs sub" style="left:20px;right:20px;top:686px;text-align:center;font-size:11.5px;line-height:1.6">找齊小生物身上的所有顏色，它就會發動攻擊<br>顏色越多越強・有弱點顏色更痛・可以點「我的小生物」換人</div>
 <div id="fl" class="abs" style="inset:0;background:#e8553a;opacity:0;pointer-events:none"></div>`,
 init(o){fUI();if(o.paused)pauseModal('f')}};
A.fsk=i=>{FG.sk=+i;fUI()};
A.fmine=()=>{const ids=Object.keys(S.coll).filter(id=>CR[id]).sort((a,b)=>CR[a].no-CR[b].no);
 layer(`<div class="ov" data-a="close"></div><div class="sheet"><div class="grab"></div><h3>我的小生物</h3><div class="sub" style="text-align:center;margin:-6px 0 14px">選一隻換掉「${esc(NAMES[FG.team[FG.sk]]||'')}」</div>
 <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:10px">${ids.map(id=>{const inT=FG.team.includes(id),weak=cWeak(id,FG.m).length;return `<button data-a="fpick:${id}" style="display:flex;flex-direction:column;align-items:center;gap:3px;padding:6px 0;border-radius:14px;background:${inT?'#dcdcdc':'#e3e3e3'};${inT?'opacity:.5':''}"><span style="width:54px;height:54px;border-radius:50%;background:#fff;overflow:hidden;display:block"><img src="${IMG(id)}" alt="" style="width:100%;height:100%"></span><b style="font-size:10.5px;max-width:74px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(NAMES[id]||'')}</b><span style="display:flex;gap:2px;flex-wrap:wrap;justify-content:center;max-width:72px">${fDots(id,cFams(id),7)}</span><span style="font-size:10px;color:${weak?'#c33':'#777'};font-weight:700">攻擊 ${cPow(id,FG.m)}${weak?'・弱點':''}</span></button>`}).join('')}</div></div>`)};
A.fpick=id=>{if(!CR[id]||FG.team.includes(id)){closeLayer();return}FG.team[FG.sk]=id;FG.prog[FG.sk]=[];closeLayer();fUI();toast(`「${esc(NAMES[id])}」加入戰鬥！`)};
function fAttack(i,src){const id=FG.team[i],d=fDmg(id),name=NAMES[id]||'小生物';FG.sk=i;FG.prog[i]=[];FG.atk={id,name,dmg:d,t:Date.now()};fUI();
 const a=$('#atkr'),m=$('#mon'),t=$('#dmg');
 if(a){a.src=IMG(id);a.style.transition='none';a.style.opacity=1;a.style.transform='translate(0,0) scale(.6)';void a.offsetWidth;a.style.transition='transform .45s cubic-bezier(.4,1.6,.6,1),opacity .3s .5s';a.style.transform='translate(110px,-60px) scale(1.1)';setTimeout(()=>{a.style.opacity=0},500)}
 setTimeout(()=>{if(FG.over)return;FG.hp-=d;sfx('hit');
  if(m){m.style.animation='none';void m.offsetWidth;m.style.animation='hurt .5s'}
  if(t){t.textContent='-'+d;t.style.animation='none';void t.offsetWidth;t.style.animation='rise 1.1s forwards'}
  toast(`${src==='watch'?'孩子的手環：':''}「${esc(name)}」發動了攻擊！造成 ${d} 點傷害${cWeak(id,FG.m).length?'（弱點）':''}`);
  fUI();if(FG.hp<=0)fEnd(true)},450)}
RET.forest=(f,hex,src)=>{if(cur!=='forest2')go('forest2');if(!f||FG.over)return'none';const who=src==='watch'?'孩子的手環：':'';
 const need=i=>cFams(FG.team[i]).includes(f)&&!(FG.prog[i]||[]).includes(f);
 let i=need(FG.sk)?FG.sk:FG.team.findIndex((_,k)=>need(k));
 if(i<0){const has=FG.team.some(id=>cFams(id).includes(f));sfx('bad');
  if(has){FG.msg={t:Date.now(),k:'dup',text:`${zh(f)}色已經找到了，找還沒亮的顏色吧`};toast(who+FG.msg.text);return'dup'}
  FG.msg={t:Date.now(),k:'bad',text:`隊伍裡沒有${zh(f)}色的小生物`};toast(`${who}隊伍裡沒有${zh(f)}色的小生物喔`);return'bad'}
 FG.cols.add(f);(FG.prog[i]=FG.prog[i]||[]).push(f);const id=FG.team[i],left=cFams(id).length-FG.prog[i].length,name=NAMES[id]||'小生物';
 if(left>0){sfx('ok');FG.sk=i;FG.msg={t:Date.now(),k:'part',id,text:`「${name}」還差 ${left} 種顏色`};toast(`${who}找到${zh(f)}色！${esc(FG.msg.text)}`);fUI();return'part'}
 FG.msg={t:Date.now(),k:'ok',id,text:`「${name}」集滿顏色了！`};sfx('ok');fAttack(i,src);return'ok'};
function fData(){return{sk:'出戰小生物',team:FG.team.map((id,i)=>({id,name:NAMES[id]||'',fams:cFams(id),got:(FG.prog[i]||[]).slice(),pow:fDmg(id),f:cMain(id),weak:cWeak(id,FG.m).length>0})),hp:Math.max(0,FG.hp),max:FG.max,me:FG.me,left:Math.max(0,Math.ceil(FG.left)),mon:FG.m.id,atk:FG.atk,msg:FG.msg}}
const forestOn=()=>FG.m&&!FG.over&&(cur==='forest2'||(cur==='cam'&&CAM.mode==='forest'));
function fCheck(){}
A.fpause=()=>{FG.acc=fElapsed();FG.paused=true;pauseModal('f')};
A.fresume=()=>{FG.paused=false;FG.t0=Date.now();FG.last=Date.now();closeLayer()};
A.frestart=()=>{fStart(FG.lvl);go('forest2')};
A.fleave=()=>{FG.over=true;clearInterval(FG.iv);go('forest1')};
RET.forestBack=()=>go('forest2');
SCR.forest4={html:()=>`<div class="abs" style="left:0;top:0;width:390px;height:440px;background:var(--ink);border-radius:0 0 30px 30px;color:#fff">
  <div class="abs" style="left:0;right:0;top:76px;text-align:center;font-size:30px;font-weight:900">攻略失敗</div>
  <div class="abs" style="left:0;right:0;top:132px;text-align:center;font-size:13px;color:#ccc">我方血量用完了</div>
  <img src="${IMG(FG.m.id)}" alt="" class="abs" style="left:85px;top:175px;width:220px;height:220px"></div>
 <div class="stat" style="left:20px;top:464px;width:170px"><small>怪物剩餘血量</small><b>${Math.max(0,FG.hp)} / ${FG.max}</b></div>
 <div class="stat" style="left:200px;top:464px;width:170px"><small>收集顏色</small><b>${FG.cols.size} 種</b></div>
 <div class="abs" style="left:20px;right:20px;top:550px;height:54px;border:1.5px dashed #aaa;border-radius:14px;display:flex;align-items:center;gap:10px;padding:0 14px;font-size:12px"><b style="width:22px;height:22px;border-radius:50%;background:var(--g);display:grid;place-items:center;flex:none">!</b>派出身上有弱點顏色（${FG.m.w.map(zh).join("、")}）的小生物，攻擊會更有效喔</div>
 <button class="btn gb b2" data-a="frestart">再挑戰一次</button><button class="btn ob b1" data-a="go:forest1">換一隻怪物</button>`};
SCR.forest5={html:()=>`<div class="abs" style="left:0;top:0;width:390px;height:440px;background:var(--g);border-radius:0 0 30px 30px">
  <div class="abs" style="left:0;right:0;top:76px;text-align:center;font-size:30px;font-weight:900">攻略成功！</div>
  <img src="${IMG(FG.reward)}" alt="" class="abs" style="left:95px;top:140px;width:200px;height:200px;animation:pop .6s">
  <div class="abs" style="left:0;right:0;top:364px;text-align:center"><span class="pill">獲得「${esc(NAMES[FG.reward]||'小生物')}」</span></div></div>
 ${[['用時',mmss(FG.acc)],['收集顏色',FG.cols.size+' 種'],['剩餘血量',FG.me+' / 5']].map(([k,v],i)=>`<div class="stat" style="left:${20+i*120}px;top:464px;width:110px"><small>${k}</small><b>${v}</b></div>`).join('')}
 <button class="btn gb b2" data-a="book:forest1">查看圖鑑</button><button class="btn ob b1" data-a="go:games">回到遊戲列表</button>`};

/* ========== GREY TETRIS (灰色俄羅斯) ========== */
const SH={I:[[0,1],[1,1],[2,1],[3,1]],O:[[0,0],[1,0],[0,1],[1,1]],T:[[0,0],[1,0],[2,0],[1,1]],S:[[1,0],[2,0],[0,1],[1,1]],Z:[[0,0],[1,0],[1,1],[2,1]],J:[[0,0],[0,1],[1,1],[2,1]],L:[[2,0],[0,1],[1,1],[2,1]]};
const TFAM=[['red','yellow','green','blue'],['red','yellow','green','blue','purple'],['red','orange','yellow','green','blue','purple']];
const COLS=10,ROWS=18;let T1={diff:0};const TG={};
SCR.tetris1={html:()=>hdr('灰色俄羅斯','go:games')+`
 <div class="card" style="left:20px;top:64px;width:350px;height:200px;background:var(--ink);border-radius:26px">
  <div class="abs" style="left:57px;top:43px;width:72px;height:72px;border-radius:50%;background:var(--g);display:grid;place-items:center"><span style="width:30px;height:30px;display:block">${IC.phone}</span></div>
  <div class="abs" style="left:145px;top:78px;width:60px;border-top:2.5px dashed #fff"></div>
  <div class="abs" style="left:221px;top:43px;width:72px;height:72px;border-radius:50%;background:#fff;display:grid;place-items:center"><span style="width:30px;height:30px;display:block">${IC.watch}</span></div>
  <div class="abs" style="left:0;right:0;top:132px;text-align:center;color:#fff;font-size:17px;font-weight:900">兩個人一起玩</div></div>
 ${[['手機玩家','選顏色',T1.diff>=1?'方塊自動掉下來，邊掉邊從旁邊選顏色，選得越慢孩子時間越少':'形狀隨機出現，從側邊四個顏色中選一個',20,'var(--g)'],['手環玩家','找顏色','找到形狀對應的顏色並吸取',200,'#fff']].map(([tag,t,d,x,bg])=>`<div class="card" style="left:${x}px;top:280px;width:170px;height:124px;border-radius:18px;padding:14px">
  <span style="font-size:10px;font-weight:700;background:${bg};border-radius:6px;padding:2px 7px">${tag}</span><div style="font-size:15px;font-weight:900;margin-top:8px">${t}</div><div class="sub" style="line-height:1.6;margin-top:2px">${d}</div></div>`).join('')}
 <div class="lbl" style="top:420px">遊戲難度</div>
 ${segHTML(449,T1.diff,'tdiff',['簡單','普通','困難'])}
 <div class="abs sub" style="left:20px;right:20px;top:507px;line-height:1.5">${['4 種顏色・方塊慢慢落下・形狀隨機，家長可以選顏色','5 種顏色・方塊自動掉下來，邊掉邊選顏色・速度中等','6 種顏色・方塊自動掉下來，邊掉邊選顏色・速度最快、底層最亂'][T1.diff]}</div>
 ${chipsHTML(540,'手機已就緒','手環已連線')}
 <div class="abs sub" style="left:0;right:0;top:736px;text-align:center">第一組提示出現 3 秒後正式開始</div>
 <button class="btn gb b1" data-a="tstart">開始遊戲</button>`};
A.tdiff=i=>{T1.diff=+i;go('tetris1',{},false)};
const easyOpts=()=>{const k=rnd(Object.keys(SH));return [...TFAM[TG.diff||0]].sort(()=>Math.random()-.5).slice(0,4).map(f=>({k,f}))};
const newPiece=()=>{const used=(TG.opts||[]).map(o=>o&&o.f);let fs=TFAM[TG.diff].filter(f=>!used.includes(f));if(!fs.length)fs=TFAM[TG.diff];return{k:rnd(Object.keys(SH)),f:rnd(fs)}};
function tStart(){
 cancelAnimationFrame(TG.raf);
 const b=Array.from({length:ROWS},()=>Array(COLS).fill(null));const g=[2,3,5][T1.diff];
 for(let r=ROWS-g;r<ROWS;r++){const holes=new Set([Math.floor(Math.random()*COLS),Math.floor(Math.random()*COLS)]);for(let c=0;c<COLS;c++)if(!holes.has(c)&&Math.random()<.9)b[r][c]={c:'#8f8f8f',g:1}}
 Object.assign(TG,{diff:T1.diff,b,opts:[],act:null,score:0,lines:0,coop:0,t0:Date.now(),acc:0,paused:false,over:false,run:false,cd:3,acc2:0,last:0,flash:[]});
 TG.opts=easyOpts();TG.raf=requestAnimationFrame(tLoop);
}
const tSlow=()=>[1300,1000,750][TG.diff],tFast=()=>[520,420,320][TG.diff];
const tEl=()=>TG.acc+((TG.paused||!TG.run)?0:Date.now()-TG.t0);
function cellsOf(a,dx=0,dy=0,cells=a.cells){return cells.map(([x,y])=>[x+a.x+dx,y+a.y+dy])}
function fits(cs){return cs.every(([x,y])=>x>=0&&x<COLS&&y<ROWS&&(y<0||!TG.b[y][x]))}
function tSpawn(i){if(!TG.run||TG.act||TG.over)return;const o=i>=0?TG.opts[i]:{k:TG.opts[0].k,f:null};const cells=SH[o.k].map(p=>p.slice());
 const a={cells,x:o.k==='O'?4:3,y:0,f:o.f,k:o.k,ok:false,i,id:Date.now()%1e9+Math.floor(Math.random()*1000)};if(!fits(cellsOf(a))){tOver();return}TG.act=a;TG.acc2=0;sfx('tap');tUI()}
function tRot(){const a=TG.act;if(!a||a.k==='O')return;const mx=Math.max(...a.cells.map(c=>c[0])),my=Math.max(...a.cells.map(c=>c[1]));
 let rc=a.cells.map(([x,y])=>[my-y,x]);const ox=Math.round((mx-my)/2);rc=rc.map(([x,y])=>[x+ox,y-ox]);const mny=Math.min(...rc.map(c=>c[1]));if(mny<0)rc=rc.map(([x,y])=>[x,y-mny]);
 for(const k of[0,-1,1,-2,2])if(fits(cellsOf(a,k,0,rc))){a.cells=rc;a.x+=k;sfx('tap');return}}
function tMove(d){const a=TG.act;if(a&&fits(cellsOf(a,d,0)))a.x+=d}
function tDrop(){const a=TG.act;if(!a)return;while(fits(cellsOf(a,0,1)))a.y++;tLock()}
function tLandMs(){const a=TG.act;if(!a||a.ok||!TG.run||TG.paused||TG.over)return -1;let gy=0;while(fits(cellsOf(a,0,gy+1)))gy++;return Math.max(0,(gy+1)*tSlow()-(TG.acc2||0))}
function tLock(){const a=TG.act;if(!a)return;const ok=a.ok;
 cellsOf(a).forEach(([x,y])=>{if(y>=0)TG.b[y][x]=ok?{c:FAM[a.f].hex}:{c:'#8f8f8f',g:1}});
 if(ok){TG.score+=20;sfx('ok')}else{sfx('bad');toast(a.f?'來不及找到顏色，方塊變灰了':'還沒選顏色就到底了，方塊變灰了')}
 const full=[];let stuck=0;TG.b.forEach((r,i)=>{if(r.every(Boolean)){if(r.every(v=>!v.g))full.push(i);else stuck++}});if(stuck&&!full.length&&!TG.stuckTold){TG.stuckTold=1;toast('有灰色方塊的那一行不能消除喔')}
 if(full.length){TG.b=TG.b.filter((r,i)=>!full.includes(i));while(TG.b.length<ROWS)TG.b.unshift(Array(COLS).fill(null));TG.lines+=full.length;TG.score+=[0,100,300,500,800][Math.min(4,full.length)];sfx('win');toast(`消除 ${full.length} 行！`)}
 TG.opts=easyOpts();TG.act=null;TG.auto=0;
 if(TG.b[0].some(Boolean)||TG.b[1].some(Boolean)){tOver();return}tUI()}
function tOver(){if(TG.over)return;TG.over=true;TG.acc=tEl();TG.run=false;TG.prevBest=S.tetBest;if(TG.score>S.tetBest)S.tetBest=TG.score;save();sfx('bad');setTimeout(()=>go('tetris3'),400)}
function tLoop(t){if(!TG.last)TG.last=t;const dt=Math.min(100,t-TG.last);TG.last=t;
 const visible=cur==='tetris2';
 if(!TG.over&&!TG.paused&&(visible||cur==='cam')){
  if(TG.cd>0&&visible){TG.cd-=dt/1000;if(TG.cd<=0){TG.run=true;TG.t0=Date.now();tUI();toast(TG.diff>=1?'開始！方塊會自動掉下來，邊掉邊選顏色':'開始！請家長選一個顏色')}}
  if(TG.run&&!TG.act&&TG.diff>=1){TG.auto=(TG.auto||0)+dt;if(TG.auto>=900){TG.auto=0;tSpawn(-1)}}
  if(TG.run&&TG.act){TG.acc2+=dt;const iv=TG.act.ok?tFast():tSlow();if(TG.acc2>=iv){TG.acc2=0;if(fits(cellsOf(TG.act,0,1)))TG.act.y++;else tLock()}}
 }
 if(visible)tDraw();
 if(!TG.over)TG.raf=requestAnimationFrame(tLoop)}
function tDraw(){const cv=$('#tb2');if(!cv)return;const x=cv.getContext('2d'),dpr=cv.width/278;x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,278,480);
 const ox=9,oy=6,cs=26,rr=(X,Y,c,a=1)=>{x.globalAlpha=a;x.fillStyle=c;x.beginPath();x.roundRect(ox+X*cs+1,oy+Y*cs+1,cs-2,cs-2,3);x.fill();x.globalAlpha=1};
 for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){const v=TG.b[r][c];rr(c,r,v?v.c:'#2b2b2b')}
 const a=TG.act;
 if(a){let gy=0;while(fits(cellsOf(a,0,gy+1)))gy++;if(gy>0)cellsOf(a,0,gy).forEach(([X,Y])=>{x.strokeStyle='rgba(255,255,255,.28)';x.lineWidth=1.5;x.strokeRect(ox+X*cs+2.5,oy+Y*cs+2.5,cs-5,cs-5)});
  const pulse=.75+.25*Math.sin(Date.now()/180);cellsOf(a).forEach(([X,Y])=>{if(Y>=0)rr(X,Y,a.ok?FAM[a.f].hex:'#c9c9c9',a.ok?1:pulse)})}
 x.strokeStyle='#8ec100';x.lineWidth=2;x.setLineDash([6,5]);x.beginPath();x.moveTo(8,oy+2*cs);x.lineTo(270,oy+2*cs);x.stroke();x.setLineDash([]);
 if(TG.cd>0){x.fillStyle='rgba(20,20,20,.55)';x.fillRect(0,0,278,480);x.fillStyle='#8ec100';x.font='900 96px "Noto Sans TC",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(Math.ceil(TG.cd),139,230);x.font='700 15px "Noto Sans TC",sans-serif';x.fillStyle='#fff';x.fillText(TG.diff>=1?'方塊會自動掉下來，邊掉邊選顏色':'看看右邊，選一個顏色',139,300)}
 const sc=$('#tsc');if(sc){sc.textContent=comma(TG.score);$('#tln').textContent=TG.lines}}
function miniPiece(o){const cs=12,c=SH[o.k],mx=Math.max(...c.map(p=>p[0]))+1,my=Math.max(...c.map(p=>p[1]))+1-Math.min(...c.map(p=>p[1]));const mny=Math.min(...c.map(p=>p[1]));
 return `<span style="position:relative;display:block;width:${mx*cs}px;height:${my*cs}px">${c.map(([x,y])=>`<i style="position:absolute;left:${x*cs}px;top:${(y-mny)*cs}px;width:${cs-1.5}px;height:${cs-1.5}px;border-radius:2px;background:${FAM[o.f].hex}"></i>`).join('')}</span>`}
function tUI(){const p=$('#topts');if(!p)return;const a=TG.act;
 p.innerHTML=`<div style="font-size:10px;font-weight:700;color:#777;text-align:center;line-height:1.3;margin-bottom:-2px">${a&&a.f?'這次的<br>顏色':'選一個<br>顏色'}</div>`+TG.opts.map((o,i)=>`<button data-a="tpick:${i}" aria-label="${zh(o.f)}色" style="height:78px;width:62px;border-radius:12px;display:grid;place-items:center;${a&&a.f&&a.i===i?'background:#fafafa;box-shadow:0 0 0 2px var(--ink)':''};${a&&a.f&&a.i!==i?'opacity:.35':''}">${miniPiece(o)}</button>`).join('');
 const s=$('#tst');if(!s)return;
 const msg=!TG.run?'準備開始…':!a?(TG.diff>=1?'下一個方塊馬上掉下來…':'請家長選一個顏色'):!a.f?'方塊掉下來了，快選一個顏色！':a.ok?'找到了！把方塊放好吧':`等待手環吸取${zh(a.f)}色…`;
 s.innerHTML=`<b style="width:34px;height:34px;border-radius:50%;background:var(--g);display:grid;place-items:center;font-size:13px">爸</b><span style="font-size:13px;letter-spacing:-1px">- - - ›</span><b style="width:34px;height:34px;border-radius:50%;background:var(--ink);color:#fff;display:grid;place-items:center;font-size:13px">孩</b>
  <span style="font-size:13px;font-weight:500;display:flex;align-items:center;gap:6px">${a&&a.f&&!a.ok?swatch(FAM[a.f].hex,14):''}${msg}</span>`}
SCR.tetris2={html:()=>`${hdr('灰色俄羅斯','tleave',rb('tpause',IC.pause,'暫停'))}
 <div class="stat" style="left:16px;top:60px;width:134px;height:64px;text-align:left;padding:10px 12px"><small>分數</small><b id="tsc">${comma(TG.score)}</b></div>
 <div class="stat" style="left:160px;top:60px;width:102px;height:64px;text-align:left;padding:10px 12px"><small>消除</small><b id="tln">${TG.lines}</b></div>
 <div class="stat" style="left:270px;top:60px;width:104px;height:64px;text-align:left;padding:10px 12px"><small>難度</small><b style="font-size:16px">${['簡單','普通','困難'][TG.diff]}</b></div>
 <div id="board" class="abs" style="left:16px;top:138px;width:278px;height:480px;border-radius:16px;background:var(--ink);touch-action:none;overflow:hidden"><canvas id="tb2" width="556" height="960" style="width:278px;height:480px;display:block"></canvas></div>
 <div id="topts" class="abs" style="left:304px;top:138px;width:70px;height:480px;border-radius:16px;background:#e3e3e3;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px"></div>
 <div class="abs" style="left:16px;right:16px;top:632px;height:48px;border-radius:14px;border:1.5px dashed #aaa;display:flex;align-items:center;justify-content:center;gap:8px;font-size:13px;font-weight:700"><span style="width:18px;height:18px;display:block">${IC.watch}</span>顏色由孩子用手環找・手機負責擺方塊</div>
 <div class="abs sub" style="left:0;right:0;top:692px;text-align:center;font-size:11px">點一下旋轉・左右滑動移動・往下滑落下・灰色方塊不能消除</div>
 <div id="tst" class="abs" style="left:16px;right:16px;top:771px;height:55px;border-radius:16px;background:#e3e3e3;display:flex;align-items:center;gap:10px;padding:0 16px"></div>`,
 init(o){tUI();const B=$('#board');let g=null;
  B.onpointerdown=e=>{B.setPointerCapture(e.pointerId);g={x:e.clientX,y:e.clientY,t:Date.now(),mx:0,mv:false,dr:false}};
  B.onpointermove=e=>{if(!g||!TG.act)return;const dx=(e.clientX-g.x)/SC,dy=(e.clientY-g.y)/SC;if(Math.abs(dx)>8)g.mv=true;
   const st=Math.trunc(dx/22)-g.mx;if(st){for(let i=0;i<Math.abs(st);i++)tMove(Math.sign(st));g.mx+=st}
   if(!g.dr&&dy>70&&Math.abs(dx)<40){g.dr=true;g.mv=true;tDrop()}};
  B.onpointerup=e=>{if(!g)return;const dy=(e.clientY-g.y)/SC;if(!g.mv&&Math.abs(dy)<10&&Date.now()-g.t<400)tRot();g=null};
  const k=e=>{if(cur!=='tetris2'||TG.paused)return;if(e.key==='ArrowLeft')tMove(-1);else if(e.key==='ArrowRight')tMove(1);else if(e.key==='ArrowUp')tRot();else if(e.key==='ArrowDown'||e.key===' ')tDrop();else return;e.preventDefault()};
  addEventListener('keydown',k);if(o.paused)pauseModal('t');return()=>removeEventListener('keydown',k)}};
A.tstart=()=>{tStart();go('tetris2')};
A.tpick=i=>{if(TG.paused)return;if(!TG.run){toast('倒數結束後就可以選囉');return}
 if(TG.diff>=1){const a=TG.act;if(!a){toast('方塊馬上就掉下來了');return}if(a.f){if(a.i!=+i)toast('這個方塊已經選好顏色了');return}a.f=TG.opts[+i].f;a.i=+i;sfx('tap');tUI();return}
if(TG.act){if(TG.act.i!=+i)toast('先把這個方塊放好');return}tSpawn(+i)};
RET.tetris=(f,hex,src)=>{if(cur!=='tetris2')go('tetris2');if(!f||TG.over)return'none';const a=TG.act;
 if(!a){toast('請家長先選一個顏色');return'none'}if(a.ok){toast('這個方塊已經有顏色了');return'none'}
 if(!a.f){toast('爸媽還沒選這個方塊的顏色喔');return'none'}if(f===a.f){a.ok=true;TG.coop++;TG.acc2=0;sfx('ok');toast(`${src==='watch'?'孩子的手環：':''}找到${zh(f)}色了！`);tUI();return'ok'}else{sfx('bad');toast(`這是${zh(f)}色，要找${zh(a.f)}色喔`);return'bad'}};
A.tpause=()=>{if(TG.over)return;TG.acc=tEl();TG.paused=true;pauseModal('t')};
A.tresume=()=>{TG.paused=false;TG.t0=Date.now();closeLayer()};
A.trestart=()=>{closeLayer();tStart();go('tetris2',{},false)};
A.tleave=()=>{TG.over=true;cancelAnimationFrame(TG.raf);go('tetris1')};
A.tleave2=A.tleave;
SCR.tetris3={html:()=>{const best=TG.prevBest,nb=TG.score>best;
 return `<div class="abs" style="left:0;top:0;width:390px;height:420px;background:var(--ink);border-radius:0 0 30px 30px;color:#fff;text-align:center">
  <div style="padding-top:76px;font-size:16px;font-weight:700">遊戲結束</div>
  <div style="font-size:72px;font-weight:900;color:var(--g);line-height:96px;letter-spacing:-1px">${comma(TG.score)}</div>
  <div style="font-size:13px">${nb?'打破最高分紀錄了！太厲害了！':`最高分 ${comma(best)}・${TG.score>=best*.6?'差一點就破紀錄了！':'再接再厲！'}`}</div></div>
 ${[['消除',TG.lines+' 行'],['用時',mmss(TG.acc)],['合作吸色',TG.coop+' 次']].map(([k,v],i)=>`<div class="stat" style="left:${20+i*120}px;top:444px;width:110px"><small>${k}</small><b>${v}</b></div>`).join('')}
 <div class="abs sub" style="left:0;right:0;top:666px;text-align:center">再挑戰一次吧</div>
 <button class="btn gb b2" data-a="tstart">再玩一次</button><button class="btn ob b1" data-a="go:games">回到遊戲列表</button>`}};

/* ========== DEVICE LINK (PeerJS + pairing code) ========== */
let ROOM=null,DB=null,peers=[],roomState='off';
let PEER=null,CONN=null,linkUp=false,connTarget=null,phoneConnecting=false,wStatus='init',MYWID=null;
const roleTaken=()=>false;
const watchOnline=()=>MODE==='both'?!!S.watchSel:linkUp;
const phoneOnline=()=>linkUp;
const HANDLERS={};const onT=(t,f)=>{HANDLERS[t]=f};
function dispatch(msg){if(!msg||typeof msg.topic!=='string')return;const f=HANDLERS[msg.topic];if(f)try{f({data:msg.data,sameTab:false})}catch(e){}}
const LINK={emit(t,d){if(CONN&&CONN.open){try{CONN.send({topic:t,data:d})}catch(e){}}return Promise.resolve()}};
const PEER_PREFIX='caise-color-app-watch-';
const peerId=id=>PEER_PREFIX+String(id).replace(/[^A-Za-z0-9]/g,'').toUpperCase();
function setConn(c){if(CONN&&CONN!==c){try{CONN.close()}catch(e){}}CONN=c;
 const up=()=>{if(CONN!==c)return;linkUp=true;ROOM=LINK;onLinkUp()};
 c.on('open',up);c.on('data',dispatch);c.on('close',()=>{if(CONN===c){linkUp=false;ROOM=null;CONN=null;onLinkDown()}});c.on('error',()=>{});
 if(c.open)up()}
function onLinkUp(){
 if(MODE==='phone'){sendState(true);toast(`手環 ${esc(connTarget||'')} 已連線`);if(['riddle1','tetris1','watch'].includes(cur)&&!LY.innerHTML)go(cur,curO,false)}
 if(MODE==='watch'){flushQueue();if(W.scr==='idle')wGo('idle')}}
function onLinkDown(){
 if(MODE==='phone'){toast('手環連線中斷，重新連線中…');if(['riddle1','tetris1','watch'].includes(cur)&&!LY.innerHTML)go(cur,curO,false)}
 if(MODE==='watch'&&W.scr==='idle')wGo('idle')}
/* watch: open a peer named after its pairing code and wait for the phone */
function newWid(){return'RB-'+(1000+Math.floor(Math.random()*9000))}
function watchLinkInit(){
 try{MYWID=localStorage.getItem('caise_wid')}catch(e){}
 if(!MYWID){MYWID=newWid();try{localStorage.setItem('caise_wid',MYWID)}catch(e){}}
 if(!window.Peer){wStatus='nolib';return}
 const make=()=>{try{PEER=new Peer(peerId(MYWID))}catch(e){wStatus='nolib';return}
  PEER.on('open',()=>{wStatus='ready';if(W.scr==='idle')wGo('idle')});
  PEER.on('connection',c=>{if(CONN&&CONN.open&&c.peer!==CONN.peer){c.on('open',()=>{try{c.send({topic:'busy'})}catch(e){}setTimeout(()=>{try{c.close()}catch(e){}},400)});return}setConn(c)});
  PEER.on('disconnected',()=>{setTimeout(()=>{try{if(PEER&&!PEER.destroyed)PEER.reconnect()}catch(e){}},1500)});
  PEER.on('error',e=>{const t=e&&e.type;
   if(t==='unavailable-id'){MYWID=newWid();try{localStorage.setItem('caise_wid',MYWID)}catch(_){}try{PEER.destroy()}catch(_){}setTimeout(make,400)}
   else if(t==='network'||t==='server-error'||t==='socket-error'||t==='socket-closed'){wStatus='net';if(W.scr==='idle')wGo('idle')}})};
 make()}
/* phone: connect to the watch whose code was entered */
function phonePeer(){return new Promise(res=>{if(!window.Peer){res(null);return}
 if(PEER&&!PEER.destroyed&&PEER.open){res(PEER);return}
 if(!PEER||PEER.destroyed){try{PEER=new Peer()}catch(e){res(null);return}PEER.on('error',()=>{});PEER.on('disconnected',()=>{setTimeout(()=>{try{if(PEER&&!PEER.destroyed)PEER.reconnect()}catch(e){}},1500)})}
 const t=setTimeout(()=>res(PEER.open?PEER:null),8000);PEER.once('open',()=>{clearTimeout(t);res(PEER)})})}
async function phoneConnect(id,timeout=9000){const p=await phonePeer();if(!p)return false;
 return new Promise(res=>{let done=false,c;try{c=p.connect(peerId(id),{reliable:true})}catch(e){res(false);return}
  const t=setTimeout(()=>{if(!done){done=true;try{c.close()}catch(e){}res(false)}},timeout);
  c.on('open',()=>{if(done)return;done=true;clearTimeout(t);connTarget=id;setConn(c);res(true)});c.on('error',()=>{})})}
let busyAt=0;function dropLink(id){if(connTarget===id&&CONN){const c=CONN;CONN=null;linkUp=false;ROOM=null;try{c.close()}catch(e){}}if(connTarget===id)connTarget=null}
onT('busy',()=>{if(MODE!=='phone')return;busyAt=Date.now();dropLink(connTarget);toast('這支手環正在和另一支手機連線，一次只能一對一');if(cur==='watch')go('watch',{},false)});
setInterval(()=>{if(MODE!=='phone'||!S.watchSel||phoneConnecting||Date.now()-busyAt<60000)return;if(linkUp&&connTarget===S.watchSel)return;
 phoneConnecting=true;phoneConnect(S.watchSel,8000).finally(()=>{phoneConnecting=false})},7000);
/* phone shares the parts of its data the watch shows */
let stTm=null;
function sendState(now){if(MODE!=='phone'||!linkUp)return;clearTimeout(stTm);const go2=()=>{const coll={};for(const k in S.coll)coll[k]={n:S.coll[k].n};LINK.emit('s',{users:S.users,cur:S.cur,coll,watchSel:S.watchSel})};if(now)go2();else stTm=setTimeout(go2,500)}
const save0=save;save=function(){save0();sendState()};
/* watch keeps collections it made while the phone was away */
const Q_KEY='caise_queue';
const qGet=()=>{try{return JSON.parse(localStorage.getItem(Q_KEY))||[]}catch(e){return[]}};
const qSet=a=>{try{localStorage.setItem(Q_KEY,JSON.stringify(a.slice(-50)))}catch(e){}};
function flushQueue(){const q=qGet();if(!q.length||!linkUp)return;q.forEach(v=>LINK.emit('k',v));qSet([])}
const doneCollect=new Set();
function applyCollect(v){if(!v||doneCollect.has(v.u))return;doneCollect.add(v.u);
 if(!FAM[v.fam])return;const hex=/^#[0-9a-fA-F]{6}$/.test(v.hex)?v.hex:FAM[v.fam].hex;
 addColor(v.fam,hex);if(!CR[v.id]){toast(`孩子的手環收集到${zh(v.fam)}色`);if(cur==='book'||cur==='home')go(cur,curO,false);return}addCreature(v.id,`吸到${zh(v.fam)}色時`,'孩子的手環');toast(`孩子的手環收集到${zh(v.fam)}色，遇見了「${esc(NAMES[v.id])}」！`);
 if(cur==='book'||cur==='home')go(cur,curO,false)}
onT('c',m=>phoneOnColor(m));
onT('k',m=>{if(MODE==='phone'&&m.data){applyCollect(m.data);LINK.emit('ka',{u:m.data.u})}});
onT('ka',m=>{});
onT('r',m=>watchOnResult(m));
onT('g',m=>{if(MODE==='watch'&&m.data&&typeof m.data==='object'){G=m.data;G.at=Date.now()}});
onT('s',m=>{if(MODE!=='watch'||!m.data||!Array.isArray(m.data.users))return;const d=m.data;S.users=d.users;S.cur=d.cur|0;S.coll=d.coll||{};S.watchSel=d.watchSel;if(W.scr==='idle')wGo('idle')});

/* game state the phone shares with the watch */
let G={ctx:'free'},pairSeq=0,lastPair=null,lastG='',lastGt=0;
function phoneGame(){
 let ctx='free';
 if(RG.pair&&(cur==='riddle2'||(cur==='cam'&&CAM.mode==='riddle')))ctx='riddle';
 else if(TG.b&&!TG.over&&TG.diff!=null&&cur==='tetris2')ctx='tetris';
 const o={ctx};
 if(ctx==='riddle'){if(RG.pair!==lastPair){lastPair=RG.pair;pairSeq++}o.rk=pairSeq;o.rt=RG.pair[1].t;o.rd=RG.done&&RG.done[1]?FAM[RG.pair[1].fam].hex:0}
 if(ctx==='free'&&forestOn())o.ctx=ctx='forest';
 if(ctx==='forest')o.f=fData();
 if(ctx==='free'&&cur==='riddle3'&&RG.pic){o.ctx=ctx='riddledone';o.pic=RG.pic;o.n=RG.regs.length}
 if(ctx==='free'&&cur==='forest5'&&FG.reward){o.ctx=ctx='forestwin';o.rw=FG.reward;o.wk=FG.t0}
 if(ctx==='tetris'){const a=TG.act;o.act=a?{id:a.id,k:a.k,f:a.f,ok:a.ok,x:a.x,y:a.y,cells:a.cells,lms:Math.round(tLandMs()/100)*100}:null;
  o.b=TG.b.map(r=>r.map(v=>!v?'.':v.g?'g':String(COLOR_FAMS.indexOf(Object.keys(FAM).find(k=>FAM[k].hex===v.c))).replace('-1','g')).join('')).join('')}
 return o}
setInterval(()=>{if(MODE==='both'){G=phoneGame();G.at=Date.now()}
 else if(MODE==='phone'&&ROOM){const g=phoneGame(),s=JSON.stringify(g);if(s!==lastG||Date.now()-lastGt>1500){lastG=s;lastGt=Date.now();ROOM.emit('g',g).catch(()=>{})}}},250);
const answered=new Map();
function phoneOnColor(m){if(MODE!=='phone'||m.sameTab||!m.data)return;const d=m.data;if(typeof d.id!=='string')return;
 if(answered.has(d.id)){ROOM.emit('r',{id:d.id,r:answered.get(d.id)}).catch(()=>{});return}
 if(!['riddle','tetris','forest'].includes(d.mode)||!FAM[d.fam])return;const hex=/^#[0-9a-fA-F]{6}$/.test(d.hex)?d.hex:FAM[d.fam].hex;
 let r='none';if(d.mode==='riddle'&&RG.pair)r=RET.riddle(d.fam,hex,'watch')||'none';if(d.mode==='forest'&&FG.m&&!FG.over)r=RET.forest(d.fam,hex,'watch')||'none';if(d.mode==='tetris'&&TG.b&&!TG.over)r=RET.tetris(d.fam,hex,'watch')||'none';
 answered.set(d.id,r);ROOM.emit('r',{id:d.id,r}).catch(()=>{})}
const pending={};
function watchOnResult(m){if(MODE!=='watch'||!m.data)return;const p=pending[m.data.id];if(p){delete pending[m.data.id];clearInterval(p.iv);p.res(String(m.data.r))}}
function wSend(mode,fam,hex){
 if(MODE==='both')return Promise.resolve(RET[mode](fam,hex,'watch')||'none');
 if(!ROOM)return Promise.resolve('offline');
 const id=Math.random().toString(36).slice(2,10);
 return new Promise(res=>{let n=0;const send=()=>{if(++n>5){clearInterval(pending[id].iv);delete pending[id];res('offline');return}ROOM.emit('c',{id,mode,fam,hex}).catch(()=>{})};
  pending[id]={res,iv:setInterval(send,1300)};send()})}
function wCollect(fam,hex,id){
 if(MODE==='both'){applyCollect({u:Math.random().toString(36),fam,hex,id});return}
 const v={u:Math.random().toString(36).slice(2),fam,hex,id,t:Date.now()};
 if(id){S.coll[id]=S.coll[id]||{n:0};S.coll[id].n++}
 if(linkUp)LINK.emit('k',v);else{const q=qGet();q.push(v);qSet(q)}}
const gCtx=()=>(MODE==='watch'&&Date.now()-(G.at||0)>6000)?'free':(G.ctx||'free');
const gBoard=()=>{if(!G.b||G.b.length!==ROWS*COLS)return null;const out=[];for(let r=0;r<ROWS;r++){out.push([]);for(let c=0;c<COLS;c++){const ch=G.b[r*COLS+c];out[r].push(ch==='.'?null:ch==='g'?'#8f8f8f':(FAM[COLOR_FAMS[+ch]]||{hex:'#8f8f8f'}).hex)}}return out};

/* ========== WATCH (child) ========== */
const W={scr:'idle',ctx:'free',res:null,got:null,cre:null,actKey:null,actOk:null,pairKey:null,live:false,photo:null,tm:[],last:0};
const wT=(f,ms)=>{W.tm.push(setTimeout(f,ms))};
const wClear=()=>{W.tm.forEach(clearTimeout);W.tm=[]};
WB.innerHTML=`<div class="wbody"><div class="wscr" id="wscr"></div></div>`;
const WSC=$('#wscr');let wStream=null;
const wAct=()=>{const a=G.act;if(!a||!a.f)return null;return{key:a.id,ok:a.ok,lms:(a.ok||a.lms==null||a.lms<0)?-1:a.lms-(Date.now()-(G.at||0))}};
/* tetris on the watch: 3-second warning before the piece lands */
const WCD=document.createElement('div');WCD.style.cssText='position:absolute;left:0;right:0;top:0;height:0;display:none;pointer-events:none;z-index:5';let wCdN=0;
function wTetCd(ms,on){if(!on||ms<0||ms>3000){if(wCdN){wCdN=0;WCD.style.display='none';WCD.innerHTML=''}return}
 const n=Math.max(1,Math.ceil(ms/1000));if(n===wCdN)return;wCdN=n;sfx('tap');try{navigator.vibrate&&navigator.vibrate(90)}catch(e){}
 WCD.style.display='block';WCD.innerHTML=`<div style="position:absolute;left:0;right:0;margin:0 auto;width:max-content;min-width:196px;box-sizing:border-box;justify-content:center;top:18px;height:36px;padding:0 16px 0 8px;border-radius:18px;background:#e0b25f;color:#1c1a19;display:flex;align-items:center;gap:8px;font-size:14px;font-weight:700;white-space:nowrap;box-shadow:0 2px 8px rgba(0,0,0,.35);animation:wpop .3s"><b style="width:22px;height:22px;border-radius:50%;background:#1c1a19;color:#e0b25f;display:grid;place-items:center;font-size:14px">${n}</b>方塊快到底了</div>`}
const wStop=()=>{if(wStream){wStream.getTracks().forEach(t=>t.stop());wStream=null}W.live=false};
const lite=h=>{const n=parseInt(h.slice(1),16),m=c=>Math.round(c+(255-c)*.45);return`rgb(${m(n>>16)},${m(n>>8&255)},${m(n&255)})`};
const WF="font-family:'Noto Sans TC',sans-serif;";
function ping(){if(MODE==='both'&&!WIDE&&VIEW==='phone')$('#vtd').style.display='block'}
const actNeed=()=>G.act&&G.act.f&&!G.act.ok;
const WSCR={
 idle(){const d=new Date(),p=n=>String(n).padStart(2,'0'),av=(S.users[S.cur]||{}).avatar||'a07';
  if(MODE==='watch'&&!linkUp){const qr=(()=>{try{const q=qrcode(0,'M');q.addData('CAISE:'+MYWID);q.make();return q.createDataURL(5,2)}catch(e){return''}})();
   const st={init:'連線服務準備中…',ready:'等待手機配對…',net:'網路連不上，請檢查網路',nolib:'連線元件載入失敗'}[wStatus]||'';
   return`<div class="abs" style="left:28px;top:40px;width:146px;height:146px;border-radius:14px;background:#fff;padding:7px">${qr?`<img src="${qr}" alt="配對 QR Code" style="width:100%;height:100%;image-rendering:pixelated">`:''}</div>
   <div class="abs" style="left:188px;top:56px;font-size:13px;color:#8a8a8a">配對碼</div>
   <div class="abs" style="left:186px;top:78px;font-size:30px;font-weight:500;letter-spacing:1px">${esc(MYWID||'')}</div>
   <div class="abs" style="left:188px;top:126px;font-size:13px;color:#bbb;line-height:1.6">在手機的「手環」<br>頁面輸入這組號碼</div>
   <div class="wt" style="top:212px;font-size:13px;color:${wStatus==='net'||wStatus==='nolib'?'#e07a5f':'#8a8a8a'}">${st}${qGet().length?`・有 ${qGet().length} 筆收集等待同步`:''}</div>
   <button class="wbtn" data-w="cam" aria-label="開始吸色" style="top:276px;background:#262422"><i style="background:#33302d"></i></button>`}
  const linkTxt=MODE==='watch'?'':(S.watchSel?'':'尚未和手機配對');
  return`<div class="abs" style="left:36px;top:40px;${WF}font-weight:900;font-size:104px;line-height:1;color:#97c03a;letter-spacing:-3px">${p(d.getHours())}</div>
  <div class="abs" style="left:32px;top:150px;${WF}font-weight:900;font-size:104px;line-height:1;color:#fff;letter-spacing:-3px">${p(d.getMinutes())}</div>
  <div class="abs" style="left:178px;top:46px;${WF}font-weight:900;font-size:22px">${p(d.getMonth()+1)}月${p(d.getDate())}日</div>
  <img src="${IMG(av)}" alt="" class="abs" style="left:172px;top:90px;width:140px;height:140px">
  ${linkTxt?`<div class="wt" style="top:250px;font-size:12px;color:#8a8a8a">${linkTxt}</div>`:''}
  <button class="wbtn" data-w="cam" aria-label="開始吸色" style="top:276px;background:#262422"><i style="background:#33302d"></i></button>`},
 cam(){return`<div class="wt" style="top:24px;font-size:19px">對準顏色後按下按鈕…</div>
  <button class="abs" data-w="back" aria-label="返回" style="left:22px;top:20px;width:34px;height:34px;border-radius:50%;background:#2f2d2a;color:#bbb;display:grid;place-items:center"><span style="width:18px;height:18px;display:block">${IC.back}</span></button>
  <div class="abs" style="left:30px;top:66px;width:272px;height:190px;border-radius:14px;background:#2f2d2a;padding:7px">
   <div style="position:relative;width:100%;height:100%;border-radius:10px;overflow:hidden;background:#111">
    <video id="wvid" playsinline muted autoplay style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:none"></video>
    <div id="whint" style="position:absolute;left:0;right:0;bottom:10px;text-align:center;font-size:12px;color:#8a8a8a">按下綠色按鈕打開相機</div>
    <div style="position:absolute;left:50%;top:50%;width:46px;height:46px;margin:-23px 0 0 -23px;border-radius:50%;border:2.5px solid #fff;box-shadow:0 0 0 1px rgba(0,0,0,.3)"></div>
   </div></div>
  <button class="wbtn" data-w="shoot" aria-label="拍攝" style="top:276px;background:#1c1a19"><i style="background:#97c03a"></i></button>`},
 ana(){return`<div class="abs" style="left:30px;top:96px;width:272px;height:190px;border-radius:14px;background:#2f2d2a;padding:7px">
   <div style="position:relative;width:100%;height:100%;border-radius:10px;overflow:hidden;background:#111 url(${W.photo}) center/cover">
    <div style="position:absolute;left:12px;right:12px;top:40px;height:96px;border-radius:12px;background:rgba(44,36,28,.86);padding:14px 16px;font-size:22px;line-height:1.5">顏色辨識中<span style="animation:wdots 1s infinite">…</span><br>請稍後</div></div></div>`},
 got(){return`<div class="abs" style="left:91px;top:36px;width:150px;height:150px;border-radius:50%;background:${W.got.hex};animation:wpop .5s"></div>
  <div class="wt" style="top:206px;font-size:22px">採色成功！<br>你獲得了${zh(W.got.fam)}色！</div>`},
 hmm(){return`<div class="abs" style="left:50px;top:132px;font-size:23px;line-height:1.55">…咦？<br>好像有什麼出現了</div>`},
 newc(){return`<button class="abs" data-w="home" style="inset:0"><img src="${IMG(W.cre)}" alt="" class="abs" style="left:76px;top:22px;width:180px;height:180px;animation:wpop .6s">
  <div class="wt" style="top:216px;font-size:20px">哇！是「${esc(NAMES[W.cre]||'小生物')}」！<br>要好好跟它相處喔～</div></button>`},
 wait(){return`<div class="wt" style="top:150px;font-size:20px">傳給手機中<span style="animation:wdots 1s infinite">…</span></div>`},
 off(){return`<div class="wt" style="top:120px;font-size:20px;color:#e07a5f">手機沒有回應</div><div class="wt" style="top:168px;font-size:15px;color:#bbb">請確認手機的畫面<br>還開著這個遊戲</div>`},
 riddle(){const t=G.rt||'',dn=G.rd||0,r=W.res||(dn?{r:'ok',hex:dn,wait:1}:null);
  const inner=r?`<i style="width:88px;height:88px;border-radius:50%;background:${r.hex};display:block;animation:wpop .4s"></i>`:`<i style="width:88px;height:88px;border-radius:50%;border:2.5px dashed #5a5650;display:grid;place-items:center;font-style:normal;font-size:30px;color:#6d6a64">?</i>`;
  const msg=!r?`<div class="wt" style="top:268px;font-size:15px;color:#8a8a8a">點一下開始找顏色</div>`
   :r.r==='ok'?`<div class="wt" style="top:250px;font-size:34px;font-weight:400;color:#a8a85e">答對了！</div>${r.wait?'<div class="wt" style="top:302px;font-size:13px;color:#8a8a8a">等爸媽找到他們的題目…</div>':''}`
   :r.r==='mine'?`<div class="wt" style="top:262px;font-size:18px;font-weight:400;color:#e0b25f">這是爸媽的題目喔<br>找找你自己的顏色</div>`
   :r.r==='near'?`<div class="wt" style="top:262px;font-size:18px;font-weight:400;color:#e0b25f">圖案裡有這個顏色<br>但不是謎語的答案喔</div>`
   :`<div class="wt" style="top:254px;font-size:34px;font-weight:400;color:#e07a5f">答錯了…</div>`;
  return`<button class="abs" ${r?'':'data-w="cam"'} style="inset:0;display:block">
  <div class="wt" style="top:32px;font-size:18px;font-weight:400;padding:0 40px;line-height:1.65">${esc(t)}</div>
  <div class="abs" style="left:104px;top:116px;width:124px;height:124px;border-radius:50%;border:7px solid ${r&&r.r!=='ok'?'#7a4a3e':'#a8a85e'};display:grid;place-items:center">${inner}</div>${msg}</button>`},
 rdone(){const D=W.D||{};if(!picF(D.pic).length)return'';return`<div class="abs" style="left:71px;top:14px;width:190px;height:190px;border-radius:50%;background:#97c03a;animation:wpop .4s"></div><img src="${IMG(D.pic)}" alt="" class="abs" style="left:81px;top:24px;width:170px;height:170px;animation:wpop .6s">
  <div class="wt" style="top:218px;font-size:30px;font-weight:400;color:#a8a85e">圖案完成！</div><div class="wt" style="top:268px;font-size:15px;font-weight:400;color:#ccc">${D.n|0} 個色塊全部塗滿了</div>`},
 rest(){return`<button class="abs" data-w="home" style="inset:0;display:block"><div class="wt" style="top:44px;font-size:24px;font-weight:400">休息一下眼睛</div>
  <div class="wt" style="top:90px;font-size:14px;font-weight:400;color:#bbb;line-height:1.6">已經吸了 ${LIM_N} 次顏色<br>等一下再來找吧</div>
  <div class="wt" style="top:156px;font-size:56px;font-weight:300;color:#a8a85e;font-variant-numeric:tabular-nums">${mmss(limLeft('watch'))}</div>
  <div class="wt" style="top:256px;font-size:13px;color:#8a8a8a">點一下回到時鐘</div></button>`},
 nocre(){const c=W.noc||{};return`<button class="abs" data-w="home" style="inset:0;display:block"><div class="abs" style="left:116px;top:46px;width:100px;height:100px;border-radius:50%;background:${c.hex||'#888'}"></div>
  <div class="wt" style="top:170px;font-size:26px;font-weight:400">收集到${zh(c.fam||'gray')}色</div><div class="wt" style="top:216px;font-size:14px;font-weight:400;color:#bbb;line-height:1.6">這個顏色沒有小生物<br>換個顏色試試吧</div></button>`},
 fwin(){return`<div class="wt" style="top:118px;font-size:34px;font-weight:400;color:#a8a85e">攻略成功！</div><div class="wt" style="top:176px;font-size:18px;font-weight:400;color:#ccc">打倒怪物了</div>`},
 forest(){const F=W.F;if(!F||!F.team)return'<div class="wt" style="top:160px;font-size:18px;color:#bbb">等待戰鬥開始…</div>';const r=W.res;
  const msg=r&&r.r==='bad'?`<div class="wt" style="top:262px;font-size:22px;font-weight:400;color:#e07a5f">找錯了…</div><div class="wt" style="top:296px;font-size:13px;font-weight:400;color:#ccc">隊伍裡沒有${zh(r.fam)}色的小生物</div>`
   :r&&r.r==='dup'?`<div class="wt" style="top:262px;font-size:20px;font-weight:400;color:#e0b25f">${zh(r.fam)}色找過了</div><div class="wt" style="top:296px;font-size:13px;font-weight:400;color:#ccc">找還沒亮起來的顏色吧</div>`
   :r&&r.r==='part'?`<div class="wt" style="top:262px;font-size:22px;font-weight:400;color:#a8a85e">找到${zh(r.fam)}色！</div><div class="wt" style="top:296px;font-size:13px;font-weight:400;color:#ccc">${F.msg&&F.msg.k==='part'?esc(F.msg.text):'集滿顏色小生物就會攻擊'}</div>`
   :`<div class="wt" style="top:266px;font-size:14px;font-weight:400;color:#ccc">找齊小生物的顏色就會攻擊！</div><div class="wt" style="top:296px;font-size:12px;color:#8a8a8a">點一下開始找顏色</div>`;
  const dots=t=>(t.fams||[t.f]).map(f=>{const h=(t.got||[]).includes(f),c=FAM[f]?FAM[f].hex:'#888';return`<i style="width:9px;height:9px;border-radius:50%;box-sizing:border-box;${h?`background:${c}`:`border:1.5px solid ${c}`}"></i>`}).join('');
  return`<button class="abs" ${r?'':'data-w="cam"'} style="inset:0;display:block">
  <img src="${IMG(F.mon)}" alt="" class="abs" style="left:36px;top:20px;width:56px;height:56px">
  <div class="abs" style="left:102px;top:28px;width:150px;text-align:left"><div style="font-size:12px;color:#8a8a8a">怪物血量 ${F.hp} / ${F.max}</div><div style="height:7px;border-radius:4px;background:#3a3836;margin-top:7px"><div style="height:100%;border-radius:4px;background:#fff;width:${Math.max(0,F.hp/F.max*100)}%"></div></div></div>
  <div class="abs" style="left:262px;top:34px;font-size:16px;color:${F.left<=10?'#e07a5f':'#bbb'}">${F.left}s</div>
  ${F.team.map((t,i)=>`<div class="abs" style="left:${30+i*94}px;top:90px;width:84px;text-align:center"><span style="display:block;width:60px;height:60px;margin:0 auto;border-radius:50%;border:3px solid ${t.weak?'#a8a85e':'#3a3836'};background:#2a2826;overflow:hidden"><img src="${IMG(t.id)}" alt="" style="width:100%;height:100%"></span><div style="font-size:12px;margin-top:5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(t.name)}</div><div style="display:flex;gap:3px;justify-content:center;flex-wrap:wrap;margin-top:5px">${dots(t)}</div><div style="font-size:11px;color:#bbb;margin-top:4px">攻擊 ${t.pow||20}${t.weak?'・弱點':''}</div></div>`).join('')}
  ${msg}</button>`},
 fatk(){const a=W.atk||{};return`<img src="${IMG(a.id)}" alt="" class="abs" style="left:91px;top:28px;width:150px;height:150px;animation:wpop .45s">
  <div class="wt" style="top:192px;font-size:21px;font-weight:400">「${esc(a.name||'')}」<br>發動了攻擊！</div><div class="wt" style="top:270px;font-size:34px;font-weight:500;color:#e07a5f">-${a.dmg|0}</div>`},
 tshape(){const a=G.act;if(!a||!SH[a.k]||!FAM[a.f])return WSCR.twait();const c=SH[a.k],mx=Math.max(...c.map(p=>p[0]))+1,mny=Math.min(...c.map(p=>p[1])),my=Math.max(...c.map(p=>p[1]))+1-mny,cs=56,g=6;
  const w=mx*cs-g,h=my*cs-g,ox=(332-w)/2,oy=40+(170-h)/2;
  return`<button class="abs" data-w="cam" style="inset:0;display:block">${c.map(([x,y])=>`<i class="abs" style="left:${ox+x*cs}px;top:${oy+(y-mny)*cs}px;width:${cs-g}px;height:${cs-g}px;border-radius:12px;background:${FAM[a.f].hex};animation:wpop .4s"></i>`).join('')}
  <div class="wt" style="top:226px;font-size:34px;font-weight:400;color:${lite(FAM[a.f].hex)}">「${zh(a.f)}色」</div>
  <div class="wt" style="top:290px;font-size:13px;color:#8a8a8a">點一下開始找顏色</div></button>`},
 tboard(){return`<canvas id="wbd" width="320" height="576" class="abs" style="left:34px;top:44px;width:160px;height:288px;border-radius:8px"></canvas>
  <div class="abs" style="left:208px;top:126px;width:110px;font-size:17px;line-height:1.6"><span style="color:#a8a85e">找到了！</span><br><span style="font-size:14px;color:#bbb">等爸媽把<br>方塊放好</span></div>`},
 twait(){return`<canvas id="wbd" width="320" height="576" class="abs" style="left:34px;top:44px;width:160px;height:288px;border-radius:8px"></canvas>
  <div class="abs" style="left:208px;top:126px;width:110px;font-size:15px;line-height:1.6;color:#bbb">等爸媽<br>選顏色<span style="animation:wdots 1s infinite">…</span></div>`},
 tlate(){return`<div class="wt" style="top:84px;font-size:32px;font-weight:400;color:#e07a5f">方塊到底了！</div><div class="wt" style="top:150px;font-size:17px;font-weight:400;color:#ccc;line-height:1.7">這次來不及了<br>先暫停吸色，等下一個方塊</div>`},
 tbad(){return`<div class="abs" style="left:116px;top:44px;width:100px;height:100px;border-radius:50%;background:${W.got.hex};animation:wpop .4s"></div>
  <div class="wt" style="top:172px;font-size:30px;font-weight:400;color:#e07a5f">找錯了！</div>
  <div class="wt" style="top:226px;font-size:19px;font-weight:400">這是${zh(W.got.fam)}色<br>要找「<span style="color:${lite(FAM[W.bad].hex)}">${zh(W.bad)}色</span>」喔</div>`}
};
function wGo(n){const h=WSCR[n]();if(n===W.scr&&h===W.html&&WSC.firstChild)return;if(W.scr==='cam'&&n!=='cam')wStop();const anim=n!==W.scr;W.scr=n;W.html=h;WSC.innerHTML=`<div class="${anim?'wfade':''}" style="position:absolute;inset:0">${h}</div>`;WSC.appendChild(WCD);
 if(n==='cam')wCamInit();if(n==='tboard'||n==='twait')wDraw()}
const wHome=()=>W.ctx==='forest'?'forest':W.ctx==='riddle'?'riddle':W.ctx==='tetris'?(actNeed()?'tshape':'twait'):'idle';
function wCamInit(){const v=$('#wvid');
 if(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia)navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false}).then(st=>{
  if(W.scr!=='cam'){st.getTracks().forEach(t=>t.stop());return}wStream=st;v.srcObject=st;v.style.display='block';$('#whint').style.display='none';W.live=true;v.play().catch(()=>{})}).catch(()=>{})}
function wAnalyzeFrom(src,sw,sh){const c=document.createElement('canvas');c.width=258;c.height=176;const x=c.getContext('2d',{willReadFrequently:true}),s=Math.max(258/sw,176/sh);
 x.drawImage(src,(258-sw*s)/2,(176-sh*s)/2,sw*s,sh*s);W.photo=c.toDataURL('image/jpeg',.8);W.got=analyze(x,129,88,20);W.mode=W.ctx;W.shotKey=(wAct()||{}).key;wStop();wGo('ana');sfx('tap');wT(wResult,1400)}
function wOffline(){wGo('off');wT(()=>{if(W.scr==='off')wGo(wHome())},2600)}
function wResult(){const g=W.got;wGo('got');sfx('ok');
 if(W.mode==='free'){limUse('watch');const id=pickCreature(g.fam);W.cre=id;wCollect(g.fam,g.hex,id);
  if(!id){W.noc={fam:g.fam,hex:g.hex};wT(()=>wGo('nocre'),1800);wT(()=>{if(W.scr==='nocre')wGo('idle')},6000);return}
  wT(()=>wGo('hmm'),1800);wT(()=>{wGo('newc');sfx('win')},3600);wT(()=>{if(W.scr==='newc')wGo('idle')},10000)}
 else if(W.mode==='riddle'){wT(async()=>{if(W.ctx!=='riddle'){wGo('idle');return}wGo('wait');const r=await wSend('riddle',g.fam,g.hex);
   if(r==='offline'){wOffline();return}if(W.ctx!=='riddle'){wGo(wHome());return}W.res={r,hex:g.hex};wGo('riddle');
   wT(()=>{W.res=null;W.pairKey=G.rk;if(W.scr==='riddle')wGo('riddle')},2600)},1300)}
 else if(W.mode==='forest'){wT(async()=>{if(W.ctx!=='forest'){wGo('idle');return}wGo('wait');const r=await wSend('forest',g.fam,g.hex);
   if(r==='offline'){wOffline();return}W.res=r==='ok'?null:{r,hex:g.hex,fam:g.fam};W.F=G.f||W.F;wGo('forest');wT(()=>{W.res=null;if(W.scr==='forest'){W.F=G.f||W.F;wGo('forest')}},2200)},1200)}
 else if(W.mode==='tetris'){wT(async()=>{if(W.ctx!=='tetris'){wGo('idle');return}const need=G.act&&G.act.f;wGo('wait');if((wAct()||{}).key!==W.shotKey){wGo(actNeed()?'tshape':'twait');return}const r=await wSend('tetris',g.fam,g.hex);if(W.scr==='tlate')return;
   if(r==='offline'){wOffline();return}
   if(r==='ok'){W.actOk=true;wGo('tboard')}else if(r==='bad'&&need){W.bad=need;wGo('tbad');wT(()=>{if(W.scr==='tbad')wGo(actNeed()?'cam':'twait')},2000)}else wGo(actNeed()?'tshape':'twait')},1200)}
}
function wDraw(){const cv=$('#wbd'),B=gBoard();if(!cv||!B)return;const x=cv.getContext('2d'),cs=32;x.fillStyle='#0f0e0d';x.fillRect(0,0,320,576);
 const cell=(c,r,col,a=1)=>{x.globalAlpha=a;x.fillStyle=col;x.beginPath();x.roundRect(c*cs+2,r*cs+2,cs-4,cs-4,5);x.fill();x.globalAlpha=1};
 for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++){const v=B[r][c];cell(c,r,v||'#2b2b2b')}
 const a=G.act;if(a&&Array.isArray(a.cells)&&FAM[a.f])a.cells.forEach(([X,Y])=>{const c=X+a.x,r=Y+a.y;if(r>=0)cell(c,r,a.ok?FAM[a.f].hex:'#c9c9c9',a.ok?1:.8)})}
const wHome2=()=>W.ctx==='forest'?'forest':W.ctx==='riddle'?'riddle':'idle';
WB.addEventListener('click',e=>{const t=e.target.closest('[data-w]');if(!t)return;const k=t.dataset.w;audio();sfx('tap');
 if(k==='cam'){if((W.ctx||'free')==='free'&&limLeft('watch'))wGo('rest');else wGo('cam')}
 else if(k==='back')wGo(wHome());
 else if(k==='home')wGo('idle');
 else if(k==='shoot'){const v=$('#wvid');if(W.live&&v&&v.readyState>=2){wAnalyzeFrom(v,v.videoWidth,v.videoHeight)}
  else{const fi=$('#fileCam');fi.value='';fi.onchange=()=>{const f=fi.files[0];if(!f)return;const u=URL.createObjectURL(f),im=new Image();im.onload=()=>{if(W.scr==='cam')wAnalyzeFrom(im,im.naturalWidth,im.naturalHeight);URL.revokeObjectURL(u)};im.src=u};fi.click()}}
});
setInterval(()=>{
 if(MODE!=='watch'&&MODE!=='both')return;
 const ctx=gCtx(),busy=['cam','ana','got','hmm','newc','tbad','wait','off','fwin','fatk'].includes(W.scr);
 if(ctx!==W.ctx){W.ctx=ctx;
  if(ctx==='riddle'){wClear();W.res=null;W.pairKey=G.rk;wGo('riddle');ping()}
  else if(ctx==='tetris'){wClear();W.actKey=G.act&&G.act.id;W.actOk=G.act&&G.act.ok;W.actOkPrev=W.actOk;wGo(actNeed()?'tshape':'twait')}
  else if(ctx==='riddledone'){wClear();W.D={pic:G.pic,n:G.n};wGo('rdone');sfx('win');ping()}
  else if(ctx==='forestwin'){const k=G.rw+':'+G.wk;if(W.winKey!==k&&CR[G.rw]){W.winKey=k;wClear();W.mode='free';W.cre=G.rw;wGo('fwin');sfx('win');ping();wT(()=>wGo('hmm'),1800);wT(()=>{wGo('newc');sfx('win')},3600);wT(()=>{if(W.scr==='newc')wGo(wHome2())},12000)}}
  else if(ctx==='forest'){wClear();W.res=null;W.F=G.f;W.atkT=G.f&&G.f.atk&&G.f.atk.t;wGo('forest');ping()}
  else if(!(W.mode==='free'&&busy)){wClear();wGo('idle')}}
 if(ctx==='riddle'&&W.scr==='riddle'&&!W.res){if(G.rk!==W.pairKey){W.pairKey=G.rk;ping()}wGo('riddle')}
 if(ctx!=='tetris')wTetCd(-1);
 if(ctx==='tetris'){const A2=wAct(),k2=A2?A2.key:null;
  if(k2!==W.actKey){const late=W.actKey!=null&&!W.actOkPrev&&['tshape','cam','ana','got','tbad','wait'].includes(W.scr);W.actKey=k2;W.actOkPrev=A2?A2.ok:null;
   if(late){wClear();wTetCd(-1);wGo('tlate');sfx('bad');ping();wT(()=>{if(W.scr!=='tlate')return;const B=wAct();if(B&&!B.ok){wGo('tshape');ping()}else wGo('twait')},1900)}
   else if(A2&&!A2.ok&&!busy&&W.scr!=='tlate'){wGo('tshape');ping()}else if(!A2&&(W.scr==='tboard'||W.scr==='tshape'))wGo('twait')}
  else if(A2){W.actOkPrev=A2.ok;if(A2.ok&&W.scr==='tshape')wGo('tboard')}
  wTetCd(A2?A2.lms:-1,!!A2&&!A2.ok&&['tshape','cam'].includes(W.scr));
  if(W.scr==='tboard'||W.scr==='twait')wDraw()}
 if(ctx==='forest'&&G.f){const F=G.f;if(F.atk&&F.atk.t!==W.atkT){W.atkT=F.atk.t;if(!['cam','ana','got'].includes(W.scr)){W.atk=F.atk;wGo('fatk');sfx('hit');wT(()=>{if(W.scr==='fatk')wGo('forest')},2400)}}}
 if(ctx==='forest'&&W.scr==='forest'&&G.f){W.F=G.f;wGo('forest')}
 if(W.scr==='rest'){if(!limLeft('watch'))wGo('idle');else wGo('rest')}
 if(W.scr==='idle'&&Date.now()-W.last>5000){W.last=Date.now();wGo('idle')}
},150);
VT.onclick=()=>{VIEW=VIEW==='phone'?'watch':'phone';$('#vtd').style.display='none';$('#vti').innerHTML=VIEW==='phone'?IC.watch:IC.phone;fit()};
$('#vti').innerHTML=IC.watch;wGo('idle');

/* ========== ROLE PICKER ========== */
SCR.role={html:()=>{
 const card=(r,y,ic,t,d)=>{const taken=roleTaken(r);return`<button class="abs press" ${taken?'disabled':`data-a="pick:${r}"`} style="left:20px;top:${y}px;width:350px;height:128px;border-radius:22px;background:${taken?'#e6e6e6':'#e3e3e3'};border:2.5px solid ${taken?'#d0d0d0':'var(--ink)'};text-align:left;padding:0 18px 0 112px;${taken?'opacity:.55':''}">
  <span class="abs" style="left:20px;top:24px;width:76px;height:76px;border-radius:50%;background:${r==='phone'?'var(--g)':'var(--ink)'};color:${r==='phone'?'var(--ink)':'#fff'};display:grid;place-items:center"><span style="width:34px;height:34px;display:block">${ic}</span></span>
  <div style="font-size:21px;font-weight:900">${t}</div><div class="sub" style="font-size:12px;margin-top:4px;line-height:1.5">${d}</div>
  </button>`};
 const st=window.Peer?'選好後，到手機的「手環」頁面按＋，輸入手環畫面上的配對碼':'連線元件載入失敗，請重新整理頁面';
 return`<img class="abs" src="img/logo.png" alt="採色" style="left:120px;top:70px;width:150px;height:107px">
 <div class="abs" style="left:0;right:0;top:206px;text-align:center;font-size:24px;font-weight:900">這台裝置要當作？</div>
 <div class="abs sub" style="left:0;right:0;top:244px;text-align:center;font-size:13px">一台選手機、一台選手環，配對後兩台會共用同一份資料</div>
 ${card('phone',290,IC.phone,'手機','家長用・登入、出謎語、選形狀、看圖鑑')}
 ${card('watch',436,IC.watch,'手環','孩子用・拍顏色、收小生物、回答謎語')}
 <div class="abs" style="left:30px;right:30px;top:592px;text-align:center;font-size:12.5px;color:#555;line-height:1.7">${st}</div>
 <div class="abs sub" style="left:30px;right:30px;top:640px;text-align:center;font-size:11.5px;line-height:1.7">兩台裝置都要連上網路。配對過一次，之後打開會自動連線。</div>
 <button class="abs" data-a="pick:both" style="left:0;right:0;top:770px;font-size:13px;font-weight:700;text-decoration:underline;text-underline-offset:3px;color:#555">在同一台裝置同時顯示兩個（測試用）</button>`}};
A.pick=r=>{if(r!=='both'&&roleTaken(r)){toast('這個角色已經有裝置在用了');return}
 MODE=r;try{localStorage.setItem('caise_role',r)}catch(e){}
 document.body.classList.toggle('wmode',r==='watch');WB.classList.toggle('solo',r==='watch');fit();
 if(r==='watch'){V.innerHTML='';watchLinkInit();W.ctx='free';W.html='';wGo('idle')}
 else go('start')};

/* ========== boot ========== */
window.__app={go,S:()=>S,RET,CAM,RG,FG,TG,A,R1,pool,CR,fDmg,cFams,closeLayer,setF:v=>{FSel=v},setT:v=>{T1.diff=v},W};
const imgs=['start.jpg','home_bg.jpg','games.jpg','logo.png','ic_user.png','ic_watch.png','ic_pick.png','ic_book.png'];imgs.forEach(s=>{const i=new Image();i.src='img/'+s});
fit();go('role');
}
