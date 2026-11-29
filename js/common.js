/* India Post – shared code used by every page */
const $=s=>document.querySelector(s);
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const PATH={package:'M7.5 4.3l9 5.2M21 8l-9-5-9 5v8l9 5 9-5zM3.3 7L12 12l8.7-5M12 22V12',calc:'M5 2h14v20H5zM8 6h8M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01M8 18h8',search:'M21 21l-4.3-4.3M11 19a8 8 0 100-16 8 8 0 000 16z',globe:'M12 22a10 10 0 100-20 10 10 0 000 20zM2 12h20M12 2a15 15 0 010 20 15 15 0 010-20z',home:'M3 10l9-7 9 7v11H3zM9 21v-7h6v7',check:'M20 6L9 17l-5-5',menu:'M4 6h16M4 12h16M4 18h16',x:'M18 6L6 18M6 6l12 12',acc:'M12 5a1 1 0 100-.01M5 8l7 1 7-1M12 9v5M9 21l3-7 3 7',truck:'M1 4h13v12H1zM14 9h4l3 3v4h-7zM6 19a2 2 0 100-.01M17 19a2 2 0 100-.01'};
const ic=(n,s=24)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${PATH[n]}"/></svg>`;

const S={type:'',f:{},err:{},svc:'',confirmed:false,size:1,hc:false,menu:false,track:{q:'',res:null,err:'',busy:false},msg:'',speaking:false};
const SIZES=['100%','112.5%','125%','150%'];
const NAV=[['send-parcel','Send Parcel'],['parcel-details','Parcel Details'],['calculate-postage','Calculate Postage'],['track-parcel','Track Parcel'],['help-accessibility','Help & Accessibility']];
const url=h=>h==='home'?'index.html':h+'.html';

/* ---------- saved state (so form data survives moving between pages) ---------- */
const FLOW_KEY='indiapost.flow',A11Y_KEY='indiapost.a11y';
function load(){
 try{const d=JSON.parse(sessionStorage.getItem(FLOW_KEY)||'{}');S.type=d.type||'';S.f=d.f||{};S.svc=d.svc||'';S.confirmed=!!d.confirmed}catch(e){}
 try{const a=JSON.parse(localStorage.getItem(A11Y_KEY)||'{}');S.size=typeof a.size==='number'?a.size:1;S.hc=!!a.hc}catch(e){}
}
function save(){
 try{sessionStorage.setItem(FLOW_KEY,JSON.stringify({type:S.type,f:S.f,svc:S.svc,confirmed:S.confirmed}))}catch(e){}
 try{localStorage.setItem(A11Y_KEY,JSON.stringify({size:S.size,hc:S.hc}))}catch(e){}
}

/* ---------- reusable pieces ---------- */
const btn=(href,txt,cls='pri')=>`<a class="btn ${cls}" href="${url(href)}">${txt}</a>`;
const stepper=n=>`<ol class="stepper" aria-label="Progress">${['Parcel Type','Parcel Details','Postage','Confirmation'].map((t,i)=>`<li class="${i<n?'done':i==n?'cur':''}" ${i==n?'aria-current="step"':''}><b>${i<n?ic('check',16):i+1}</b>${t}<span class="sr">${i<n?' (completed)':i==n?' (current step)':''}</span></li>`).join('')}</ol>`;

/* ---------- images ---------- */
const IMG={pack:'assets/images/packing-parcel.jpg',scale:'assets/images/weighing-scale.jpg',scan:'assets/images/barcode-scan.jpg',banner:'assets/images/post-office-counter.jpg',hero:'assets/images/hero-delivery.jpg',logo:'assets/images/india-post-logo.png'};
const ALT={pack:'Hands packing a parcel in a cardboard box with bubble wrap, tape and string on a table',scale:'A sealed parcel on a digital weighing scale at a post office counter',scan:'A postal worker scanning the barcode label on a parcel with a handheld scanner',banner:'A smiling postal employee handing a parcel to a customer across a post office counter'};

/* ---------- page shell (header + footer, same on every page) ---------- */
const PAGE={id:'home',title:'Home',body:()=>'',actions:{},submit:{},input:null,change:null};
function shell(r,body){return`<header><div class="wrap bar"><a class="logo" href="index.html" aria-label="India Post home"><img src="${IMG.logo}" alt="India Post – Dak Sewa, Jan Sewa" width="350" height="231"></a><button class="mb" data-a="menu" aria-expanded="${S.menu}" aria-controls="nav" aria-label="Menu">${ic(S.menu?'x':'menu')}</button><nav id="nav" class="${S.menu?'open':''}" aria-label="Main"><ul>${NAV.map(n=>`<li><a href="${url(n[0])}" ${n[0]===r?'aria-current="page"':''}>${n[1]}</a></li>`).join('')}</ul></nav></div></header><main id="main" tabindex="-1">${body}</main><footer><div class="wrap"><p><strong>India Post – Inclusive Digital Parcel Services</strong><br>Design prototype. Demo values only; not connected to live India Post systems.</p><ul><li><a href="index.html">Home</a></li>${NAV.map(n=>`<li><a href="${url(n[0])}">${n[1]}</a></li>`).join('')}</ul></div></footer>`}
function render(focus){$('#app').innerHTML=shell(PAGE.id,PAGE.body());document.title=PAGE.title+' – India Post';
 if(focus==='h1'){window.scrollTo(0,0);($('h1')||$('main')).focus({preventScroll:true})}
 if(focus==='err'){const e=$('#esum')||$('#type-err')||$('[role=alert]');if(e){e.setAttribute('tabindex','-1');e.focus()}}}
function applyA11y(){const h=document.documentElement;h.style.fontSize=SIZES[S.size];S.hc?h.setAttribute('data-hc',''):h.removeAttribute('data-hc')}
function start(){load();applyA11y();render()}

function speak(){if(!('speechSynthesis' in window)){S.msg='Read aloud is not supported in this browser. Try another browser, or use a screen reader.';$('#rmsg').textContent=S.msg;return}
 speechSynthesis.cancel();const u=new SpeechSynthesisUtterance($('#main').innerText);u.lang='en-IN';speechSynthesis.speak(u);S.msg='Reading aloud…';$('#rmsg').textContent=S.msg}
function stopSpeech(){try{window.speechSynthesis&&speechSynthesis.cancel()}catch(e){}}
function say(m){$('#live').textContent=m}

/* ---------- events (generic ones; each page adds its own in js/pages/) ---------- */
document.addEventListener('click',ev=>{const b=ev.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;
 if(a==='skip'){ev.preventDefault();$('#main').focus();return}
 if(a==='menu'){S.menu=!S.menu;render();$('.mb').focus();return}
 if(a==='reset'){S.type='';S.f={};S.svc='';S.confirmed=false;save();return}
 if(a.startsWith('sz')){S.size=a==='sz+'?Math.min(3,S.size+1):a==='sz-'?Math.max(0,S.size-1):1;applyA11y();save();render();say('Text size '+['default','large','larger','largest'][S.size]);return}
 if(a.startsWith('hc')){S.hc=a==='hc1';applyA11y();save();render();say(S.hc?'High contrast on':'Standard contrast on');return}
 if(a==='rd')speak();
 if(a==='pause'){if('speechSynthesis' in window){speechSynthesis.speaking&&!speechSynthesis.paused?(speechSynthesis.pause(),S.msg='Paused.'):(speechSynthesis.resume(),S.msg='Resumed.');$('#rmsg').textContent=S.msg}}
 if(a==='stop'){stopSpeech();S.msg='Stopped.';$('#rmsg').textContent=S.msg}
 if(PAGE.actions[a])PAGE.actions[a](b,ev)});
document.addEventListener('input',ev=>{if(PAGE.input)PAGE.input(ev.target)});
document.addEventListener('change',ev=>{if(PAGE.change)PAGE.change(ev.target)});
document.addEventListener('submit',ev=>{ev.preventDefault();const h=PAGE.submit[ev.target.id];if(h)h(ev)});
