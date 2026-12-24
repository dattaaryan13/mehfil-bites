/* Shared header, footer and cart drawer, added to every page. Edit the page list here to change the menu everywhere. */
const PAGES=[['menu.html','Menu'],['build.html','Build a box'],['story.html','Our story'],['events.html','Events'],['contact.html','Contact']];
const here=(location.pathname.split('/').pop()||'index').replace('.html','');
document.body.insertAdjacentHTML('afterbegin',`<header><div class="wrap"><a href="index.html" class="logo script" aria-label="Mehfil Bites home">Mehfil</a><nav>${PAGES.map(([h,t])=>`<a href="${h}"${h.replace('.html','')===here?' class="on"':''}>${t}</a>`).join('')}</nav><button class="pill" id="cartBtn">Cart (<span id="cnt">0</span>)</button></div></header>`);
document.body.insertAdjacentHTML('beforeend',`<footer>
  <div class="cols">
    <div><span class="script">Mehfil</span>A small, home-run bakery in Alpharetta, GA. Baked by Simra for full tables and the people you love most. <b>Everything we bake is halal.</b></div>
    <div><h4>Explore</h4><a href="menu.html">Menu</a><a href="build.html">Build a box</a><a href="events.html">Events &amp; catering</a><a href="story.html">Our story</a></div>
    <div><h4>Contact</h4><a href="https://www.instagram.com/mehfilbitesatl" target="_blank" rel="noopener">@mehfilbitesatl</a><a href="contact.html">Questions</a><span>Alpharetta, GA</span></div>
  </div>
  <div class="legal">Made in a home kitchen. Please ask about ingredients and allergens before ordering. We can’t guarantee any cookie is free of common allergens. © 2026 Mehfil Bites.</div>
</footer>
<div class="scrim" id="scrim"></div>
<aside class="drawer" id="drawer" aria-label="Cart">
  <h2>Your cart</h2>
  <div class="items" id="items"></div>
  <div class="when" id="when"></div>
  <div class="sums"><div class="sub"><span>Subtotal</span><span id="sub">$0.00</span></div><div class="sub" id="rushRow" style="display:none"><span>Rush fee</span><span id="rushAmt">$5.00</span></div><div class="sub"><span>Tax</span><span>Calculated at checkout</span></div></div>
  <p class="aid" id="aid" style="margin-top:14px"></p>
  <a class="gold" id="checkout" target="_blank" rel="noopener" style="text-align:center">Check out</a>
  <button class="pill" id="closeCart" style="margin-top:10px">Keep browsing</button>
</aside>
<div class="toast" id="toast" role="status"></div>`);
const COOKIES=[
 {id:'cc',name:'Chocolate Chip',desc:'Classic, chewy, loaded with chocolate.',c:'#c98a4b',d:'#3b1a0e'},
 {id:'fs',name:'Frosted Sugar Cookie',desc:'Soft sugar cookie with sweet frosting.',c:'#f2d9b0',d:'#e58fa0'},
 {id:'br',name:'Brownie Cookie',desc:'Fudgy brownie in cookie form.',c:'#4a2416',d:'#9a6a48'},
 {id:'bi',name:'Biscoff',desc:'Spiced cookie butter, caramelized crunch.',c:'#b5733a',d:'#ecc489'},
 {id:'sm',name:'S’mores',desc:'Toasted marshmallow, chocolate, graham crunch.',c:'#c08a4a',d:'#fff3dc'}];
const SIZES={single:{label:'Single',n:1,p:3.5},half:{label:'Half dozen',n:6,p:19.99},dozen:{label:'Dozen + 1 free',n:13,p:32.99}};
/* One script runs on every page. A missing element returns a harmless stand-in, so page-specific code simply does nothing elsewhere. */
const NONE=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>'':(k==='value'||k==='textContent'||k==='innerHTML'?'':(k==='dataset'?{}:NONE)),set:()=>true,apply:()=>NONE});
const $=s=>document.querySelector(s)||NONE, money=v=>'$'+v.toFixed(2);
const dots=[[30,34,0],[62,28,40],[44,52,80],[72,58,20],[28,68,60],[56,74,100],[80,40,10],[50,30,70]];
const edge=(()=>{let p='';for(let i=0;i<64;i++){const a=i*Math.PI/32,r=44+2.4*Math.sin(3*a+1)+1.4*Math.sin(7*a);p+=(i?'L':'M')+(50+r*Math.cos(a)).toFixed(1)+' '+(50+r*Math.sin(a)).toFixed(1)}return p+'Z'})();
const spr=[[38,36,20,'#f8ecd7'],[58,34,70,'#e0b65a'],[46,56,120,'#fff'],[66,52,40,'#f8ecd7'],[34,58,150,'#e0b65a'],[56,66,10,'#fff'],[50,44,90,'#e0b65a']];
function cookie(c){
  let top='';
  if(c.id==='fs')top=`<circle cx="50" cy="49" r="31" fill="${c.d}"/><circle cx="46" cy="44" r="22" fill="#fff" opacity=".12"/>`+spr.map(([x,y,r,f])=>`<rect x="${x}" y="${y}" width="7" height="2.4" rx="1.2" fill="${f}" transform="rotate(${r} ${x+3.5} ${y+1.2})"/>`).join('');
  else if(c.id==='br')top=`<path d="M24 46Q38 40 50 50T78 46M30 66Q44 58 58 68M52 28Q58 38 52 48" stroke="${c.d}" stroke-width="2" fill="none" stroke-linecap="round" opacity=".8"/><ellipse cx="38" cy="58" rx="7" ry="4.5" fill="#2a120a" opacity=".55" transform="rotate(-20 38 58)"/><ellipse cx="64" cy="36" rx="6" ry="4" fill="#2a120a" opacity=".55" transform="rotate(25 64 36)"/><ellipse cx="68" cy="64" rx="5" ry="3.5" fill="#fff" opacity=".12"/>`;
  else if(c.id==='sm')top=`<g fill="${c.d}"><circle cx="45" cy="46" r="11"/><circle cx="72" cy="66" r="10"/><circle cx="50" cy="76" r="7"/></g><g fill="#4a2414"><rect x="62" y="36" width="14" height="11" rx="2"/><rect x="33" y="62" width="13" height="10" rx="2"/></g>`;
  else if(c.id==='bi')top=`<path d="M22 44Q38 30 52 42T80 40M24 60Q40 48 54 60T78 58" stroke="${c.d}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".9"/>`+dots.map(([x,y])=>`<circle cx="${x+2}" cy="${y+4}" r="1.6" fill="${c.d}"/>`).join('');
  else top=dots.map(([x,y,r],i)=>`<ellipse cx="${x+(i%2?3:-2)}" cy="${y}" rx="${6+i%3}" ry="${4.5+i%2}" fill="${c.d}" transform="rotate(${r} ${x} ${y})"/>`).join('');
  return `<svg viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="52" cy="58" rx="44" ry="40" fill="rgba(0,0,0,.28)"/><path d="${edge}" fill="${c.c}" stroke="rgba(0,0,0,.3)" stroke-width="2.4"/><circle cx="44" cy="42" r="32" fill="#fff" opacity=".1"/>${top}</svg>`}
const byId=id=>COOKIES.find(c=>c.id===id);
$('#mini').innerHTML=COOKIES.map(c=>`<a href="menu.html">${cookie(c)}<b>${c.name}</b><span>${c.desc}</span></a>`).join('');
$('#heroArch').innerHTML=[[0,'k1'],[1,'k2'],[3,'k3'],[2,'k4']].map(([i,k])=>`<div class="hk ${k}">${cookie(COOKIES[i])}</div>`).join('');

/* cart */
/* Shopify setup. domain: your store address (like yourstore.myshopify.com). Variant IDs: the numbers from each product variant in Shopify admin. Anything left blank sends checkout to your Instagram instead. */
const SHOP={domain:'shop.mehfilbitesatl.shop',v:{sm:{single:'70122310107360',half:'70122310140128',dozen:'70122310172896'},cc:{single:'69673441001696',half:'69673441034464',dozen:'69673441067232'},fs:{single:'69673457647840',half:'69673457680608',dozen:'69673457713376'},br:{single:'69673467281632',half:'69673467314400',dozen:'69673467347168'},bi:{single:'69673472852192',half:'69673472884960',dozen:'69673472917728'}},box:{half:'69673483731168',dozen:'69673484320992'},sampler:'69673493561568',rush:'69775836545248'};
const IG='https://www.instagram.com/mehfilbitesatl';
const SOLD_OUT=[]; /* cookies that are sold out this week, e.g. ['br'] for Brownie. ids: cc, fs, br, bi */
/* Ordering rules, change anytime. Order by Tuesday 11:59 PM (Georgia time) for that Saturday; Wednesday or later gets the next Saturday. rushHours = notice needed for a rush order. If you change rushFee, also change the price of the "Rush Order Fee" product in Shopify so they match. blackout = dates you can't do, like ['2026-12-25']. maxDays = how far ahead they can book. times = the time choices. */
const ORDER={rushFee:5,rushHours:72,maxDays:60,blackout:[],times:['12:00 PM','2:00 PM','4:00 PM','6:00 PM']};
/* Limited-time free 13th cookie. ends = last day of the offer, like '2026-12-31'. Leave blank to just say "limited time" with no date. */
const PROMO={ends:''};
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('show'),1800)}
let cart=[];
const S={rush:false,date:'',time:''};
/* The cart is remembered between pages in this browser. */
const KEY='mehfil.v1',save=()=>{try{localStorage.setItem(KEY,JSON.stringify({cart,S}))}catch(e){}};
try{const d=JSON.parse(localStorage.getItem(KEY)||'null');if(d){cart=d.cart||[];Object.assign(S,d.S||{})}}catch(e){}
const leadTxt=h=>h>=168&&h%24===0?(h/24)+' days':h+' hours';
const fmt=d=>d.toLocaleString(undefined,{weekday:'short',month:'short',day:'numeric',hour:'numeric',minute:'2-digit'});
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
/* Weekly Saturday pickup, always worked out in Georgia time. */
const ET=new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'numeric'});
const etParts=t=>Object.fromEntries(ET.formatToParts(t).map(p=>[p.type,+p.value]));
function week(now=Date.now()){
  const p=etParts(now),day=n=>new Date(Date.UTC(p.year,p.month-1,p.day+n,12)),dow=day(0).getUTCDay();
  let add=6-dow+(dow>=3?7:0);
  while(ORDER.blackout.includes(day(add).toISOString().slice(0,10)))add+=7;
  const wed=(3-dow+7)%7||7;
  const cutoff=[4,5].map(h=>Date.UTC(p.year,p.month-1,p.day+wed,h)).find(t=>etParts(t).hour===0);
  return{date:day(add).toISOString().slice(0,10),label:day(add).toLocaleDateString('en-US',{timeZone:'UTC',weekday:'long',month:'short',day:'numeric'}),left:Math.max(0,cutoff-now),by:new Date(cutoff-6e4).toLocaleDateString('en-US',{timeZone:'America/New_York',weekday:'long',month:'short',day:'numeric'})};
}
const clock=ms=>{const s=Math.floor(ms/1000),d=Math.floor(s/86400),two=n=>String(n).padStart(2,'0');return(d?d+'d ':'')+two(Math.floor(s/3600)%24)+'h '+two(Math.floor(s/60)%60)+'m '+two(s%60)+'s'};
function sched(){
  const earliest=new Date(Date.now()+ORDER.rushHours*36e5);
  if(!S.rush){const w=week();return S.time?{ok:true,date:w.date,label:w.label+' at '+S.time}:{ok:false,msg:'Choose a pickup time.'}}
  if(!S.date||!S.time)return{ok:false,msg:'Choose a date and time.'};
  if(ORDER.blackout.includes(S.date))return{ok:false,msg:'We can\u2019t do that day. Please pick another.'};
  const m=S.time.match(/(\d+):(\d+) (AM|PM)/),h=+m[1]%12+(m[3]==='PM'?12:0),[y,mo,d]=S.date.split('-').map(Number),when=new Date(y,mo-1,d,h,+m[2]);
  if(when<earliest)return{ok:false,msg:'Earliest available: '+fmt(earliest)+'.'};
  return{ok:true,date:S.date,label:when.toLocaleDateString(undefined,{weekday:'short',month:'short',day:'numeric'})+' at '+S.time};
}
function buildWhen(){
  $('#when').innerHTML=`<b>When do you want it?</b><div class="mode"><button data-r="0" aria-pressed="${!S.rush}">Standard<small>Saturday pickup</small></button><button data-r="1" aria-pressed="${S.rush}">Rush +${money(ORDER.rushFee)}<small>order ${leadTxt(ORDER.rushHours)} ahead</small></button></div>${S.rush?`<label>Date<input type="date" id="dDate" value="${S.date}"></label>`:`<p>Pickup: <b>${week().label}</b></p>`}<label>Time<select id="dTime"><option value="">Choose a time</option>${ORDER.times.map(t=>`<option${t===S.time?' selected':''}>${t}</option>`).join('')}</select></label><p id="dMsg"></p>`;
  const i=$('#dDate');i.min=iso(new Date(Date.now()+ORDER.rushHours*36e5));i.max=iso(new Date(Date.now()+ORDER.maxDays*864e5));
}
$('#when').addEventListener('click',e=>{const b=e.target.closest('button[data-r]');if(!b)return;S.rush=b.dataset.r==='1';buildWhen();renderCart()});
$('#when').addEventListener('change',e=>{if(e.target.id==='dDate')S.date=e.target.value;if(e.target.id==='dTime')S.time=e.target.value;renderCart()});
$('#checkout').addEventListener('click',e=>{renderCart();if(!cart.length){e.preventDefault();toast('Your cart is empty')}else{const w=sched();if(!w.ok){e.preventDefault();toast(w.msg)}}});
$('#promoNote').textContent='Limited time: your 13th cookie is free on every dozen box'+(PROMO.ends?', through '+new Date(...PROMO.ends.split('-').map((v,i)=>i==1?v-1:+v)).toLocaleDateString(undefined,{month:'long',day:'numeric'}):'')+'.';
function addCart(name,detail,price,vid,note){const f=cart.find(i=>i.name===name&&i.detail===detail);f?f.q++:cart.push({name,detail,price,vid,note,q:1});renderCart();toast('Added to cart')}
function checkoutUrl(){
  if(!SHOP.domain||!cart.length||cart.some(i=>!i.vid)||(S.rush&&!SHOP.rush))return IG;
  const w=sched(),m={};cart.forEach(i=>m[i.vid]=(m[i.vid]||0)+i.q);
  if(S.rush)m[SHOP.rush]=1;
  const parts=[],q=[];
  if(w.ok)parts.push((S.rush?'RUSH ORDER. ':'')+'Wanted: '+w.label);
  cart.filter(i=>i.note).forEach(i=>parts.push(`${i.q} \u00d7 ${i.name}: ${i.note}`));
  if(parts.length)q.push('note='+encodeURIComponent(parts.join(' | ')));
  if(w.ok){q.push('attributes[Requested date]='+encodeURIComponent(w.date));q.push('attributes[Requested time]='+encodeURIComponent(S.time));q.push('attributes[Order type]='+(S.rush?'Rush':'Standard'))}
  return `https://${SHOP.domain}/cart/${Object.entries(m).map(([v,k])=>v+':'+k).join(',')}`+(q.length?'?'+q.join('&'):'');
}
function renderCart(){
  $('#cnt').textContent=cart.reduce((a,i)=>a+i.q,0);
  const t=cart.reduce((a,i)=>a+i.q*i.price,0);
  $('#items').innerHTML=cart.length?cart.map((i,k)=>`<div class="item"><div><b>${i.name}</b>${i.detail?`<small>${i.detail}</small>`:''}<div class="qty"><button data-k="${k}" data-a="-" aria-label="Fewer">−</button><span>${i.q}</span><button data-k="${k}" data-a="+" aria-label="More">+</button><button class="rm" data-k="${k}" data-a="x">Remove</button></div></div><span>${money(i.q*i.price)}</span></div>`).join(''):'<p style="color:var(--mute)">Your cart is empty. Pick a cookie to get started.</p>';
  $('#sub').textContent=money(t);
  $('#aid').textContent=t?`About ${money(t*.1)} of this order goes to humanitarian aid for Palestine. Thank you for supporting a small business.`:'';
  $('#rushRow').style.display=S.rush?'flex':'none';$('#rushAmt').textContent=money(ORDER.rushFee);
  const w=sched();$('#dMsg').textContent=cart.length?(w.ok?'\u2713 '+w.label:w.msg):'';
  $('#checkout').classList.toggle('dis',!cart.length||!w.ok);
  $('#checkout').href=checkoutUrl();save();
}
$('#items').onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=+b.dataset.k,a=b.dataset.a;if(a==='+')cart[k].q++;else if(a==='-'){cart[k].q--;if(cart[k].q<1)cart.splice(k,1)}else cart.splice(k,1);renderCart()};
const openCart=o=>{$('#drawer').classList.toggle('open',o);$('#scrim').classList.toggle('open',o)};
$('#cartBtn').onclick=()=>openCart(true);$('#closeCart').onclick=$('#scrim').onclick=()=>openCart(false);

/* menu */
$('#menu').innerHTML=COOKIES.map(c=>`<article class="card${SOLD_OUT.includes(c.id)?' out':''}" data-id="${c.id}"><div class="ph">${cookie(c)}</div><div class="body"><h3>${c.name}</h3><p>${c.desc}</p>${c.id==='sm'?'<p class="tag">♡ Halal, like everything we bake</p>':''}<div class="sizes">${Object.entries(SIZES).map(([k,s],i)=>`<button data-s="${k}" aria-pressed="${i==0}">${k==='single'?'Single':k==='half'?'6 pack':'12 + 1<small>Limited time</small>'}</button>`).join('')}</div>
<button class="gold"${SOLD_OUT.includes(c.id)?' disabled':''}>${SOLD_OUT.includes(c.id)?'Sold out':'Add to cart'}</button></div></article>`).join('');

$('#menu').onclick=e=>{
  const card=e.target.closest('.card');if(!card)return;
  const sb=e.target.closest('.sizes button');
  if(sb){card.querySelectorAll('.sizes button').forEach(b=>b.setAttribute('aria-pressed',b===sb));return}
  if(e.target.closest('.gold')){const c=byId(card.dataset.id),k=card.querySelector('[aria-pressed=true]').dataset.s,s=SIZES[k];addCart(c.name,s.label+(s.n>1?` (${s.n} cookies)`:''),s.p,SHOP.v[c.id][k])}
};

/* box builder */
let N=6,box=Array(N).fill(null);
function setN(n){N=n;box=Array(n).fill(null);renderBox()}
$('#modes').onclick=e=>{const b=e.target.closest('button');if(!b)return;document.querySelectorAll('#modes button').forEach(x=>x.setAttribute('aria-pressed',x===b));setN(+b.dataset.n)};
function renderBox(){
  const sl=$('#slots');sl.className='boxrow';
  const sb=(id,i)=>`<button class="slot" data-i="${i}" ${id?`draggable="true" aria-label="${byId(id).name}, tap to remove"`:`aria-label="Empty spot ${i+1}"`}>${id?cookie(byId(id)):''}</button>`;
  sl.innerHTML=`<div class="sg${N==13?' c4':''}">${box.slice(0,N==13?12:N).map((id,i)=>sb(id,i)).join('')}</div>`+(N==13?`<div class="extra">+1 FREE${sb(box[12],12)}</div>`:'');
  $('#tray').innerHTML=COOKIES.filter(c=>!SOLD_OUT.includes(c.id)).map(c=>`<div class="chip" draggable="true" data-id="${c.id}" tabindex="0" role="button" aria-label="Add ${c.name}">${cookie(c)}<b>${c.name}</b><small>${box.filter(x=>x===c.id).length} in box</small></div>`).join('');
  const f=box.filter(Boolean).length;
  $('#status').textContent=f==N?'Your box is full. Ready to go!':`${f} of ${N} cookies. ${N-f} spot${N-f>1?'s':''} left.`;
  $('#addBox').disabled=f<N;
}
function fill(id){const i=box.indexOf(null);if(i>-1){box[i]=id;renderBox()}else toast('The box is full')}
$('#tray').addEventListener('click',e=>{const c=e.target.closest('.chip');if(c)fill(c.dataset.id)});
$('#tray').addEventListener('keydown',e=>{const c=e.target.closest('.chip');if(c&&(e.key=='Enter'||e.key==' ')){e.preventDefault();fill(c.dataset.id);document.querySelector(`.chip[data-id="${c.dataset.id}"]`).focus()}});
$('#slots').addEventListener('click',e=>{const s=e.target.closest('.slot');if(s&&box[s.dataset.i]){box[s.dataset.i]=null;renderBox()}});
document.addEventListener('dragstart',e=>{const c=e.target.closest&&e.target.closest('.chip,.slot[draggable]');if(!c)return;e.dataTransfer.setData('text/plain',c.classList.contains('chip')?'t:'+c.dataset.id:'s:'+c.dataset.i);e.dataTransfer.effectAllowed='move'});
document.addEventListener('dragover',e=>{const t=e.target.closest&&e.target.closest('.slot,#tray');if(t){e.preventDefault();t.classList.add('over')}});
document.addEventListener('dragleave',e=>{const t=e.target.closest&&e.target.closest('.slot,#tray');if(t)t.classList.remove('over')});
document.addEventListener('drop',e=>{
  const t=e.target.closest&&e.target.closest('.slot,#tray');if(!t)return;e.preventDefault();
  const [k,v]=e.dataTransfer.getData('text/plain').split(':');
  if(t.id==='tray'){if(k==='s'){box[+v]=null}}
  else{const i=+t.dataset.i;if(k==='t')box[i]=v;else if(k==='s'&&+v!==i){[box[i],box[+v]]=[box[+v],box[i]]}}
  renderBox();
});
$('#clear').onclick=()=>setN(N);
$('#addBox').onclick=()=>{
  const cnt={};box.forEach(id=>cnt[id]=(cnt[id]||0)+1);
  const detail=COOKIES.filter(c=>cnt[c.id]).map(c=>`${cnt[c.id]} ${c.name}`).join(', ');
  addCart(N==6?'Custom half dozen':'Custom dozen + 1 free',detail,N==6?SIZES.half.p:SIZES.dozen.p,N==6?SHOP.box.half:SHOP.box.dozen,detail);setN(N);openCart(true)
};
const QP=['M50 50L50 6A44 44 0 0 1 94 50Z','M50 50L94 50A44 44 0 0 1 50 94Z','M50 50L50 94A44 44 0 0 1 6 50Z','M50 50L6 50A44 44 0 0 1 50 6Z'];
$('#sampSvg').innerHTML=QP.map((d,i)=>`<path d="${d}" fill="${COOKIES[i].c}" stroke="#2b0707" stroke-width="3"/>`).join('');
$('#sampBtn').onclick=()=>addCart('Cookie Sampler','A quarter of each: Chocolate Chip, Frosted Sugar, Brownie, Biscoff',4,SHOP.sampler);
$('#surprise').onclick=()=>{const av=COOKIES.filter(c=>!SOLD_OUT.includes(c.id));if(av.length){box=box.map(x=>x||av[Math.floor(Math.random()*av.length)].id);renderBox()}};
/* Event requests. email = where the optional "email instead" button sends (leave blank to hide it). minDays = earliest event date people can pick. */
const EVENT={email:'',minDays:14};
function evText(){const g=id=>$('#'+id).value.trim();return `Event inquiry for Mehfil Bites\nName: ${g('evName')}\nContact: ${g('evContact')}\nEvent type: ${g('evType')}\nEvent date: ${g('evDate')}\nGuests: ${g('evGuests')}\nCookies wanted: ${g('evCookies')}\nNotes: ${g('evNotes')}`}
function evOK(){if(!$('#evName').value.trim()||!$('#evContact').value.trim()||!$('#evDate').value){$('#evMsg').textContent='Please add your name, contact info and event date.';return false}$('#evMsg').textContent='';return true}
$('#evIG').onclick=()=>{if(!evOK())return;try{navigator.clipboard.writeText(evText()).catch(()=>{})}catch(e){}$('#evMsg').textContent='Your request is copied. Paste it into the Instagram message that just opened.';window.open('https://ig.me/m/mehfilbitesatl','_blank','noopener')};
$('#evMail').onclick=()=>{if(!evOK())return;location.href='mailto:'+EVENT.email+'?subject='+encodeURIComponent('Event inquiry')+'&body='+encodeURIComponent(evText())};
if(EVENT.email)$('#evMail').hidden=false;
$('#evDate').min=iso(new Date(Date.now()+EVENT.minDays*864e5));
buildWhen();renderBox();renderCart();

/* Deadline strip in the header, on every page. */
document.querySelector('header')?.insertAdjacentHTML('beforeend','<div class="due" id="due"></div>');
document.head.insertAdjacentHTML('beforeend','<style>.due{background:var(--gold);color:var(--ox);text-align:center;padding:8px 16px;font-size:1.05rem;line-height:1.35}.due b{display:inline-block}#cdBy{display:block;font:600 1.35rem/1.25 var(--serif);color:var(--gold)}html{scroll-padding-top:150px}</style>');
/* Countdown pop-up. It sits in the corner and never blocks the page. */
document.body.insertAdjacentHTML('beforeend',`<aside class="cd" id="cd" aria-label="Order deadline" hidden><button id="cdX" aria-label="Close">×</button><p>Order by<strong id="cdBy"></strong>at 11:59 PM to pick up <b id="cdDay"></b>.</p><div id="cdTime"></div><a class="gold" href="menu.html">Order cookies</a></aside>`);
let shown=week().date,closed=false;
try{closed=sessionStorage.getItem('mehfil.cd')===shown}catch(e){}
function tick(){
  const w=week();
  if(w.date!==shown){shown=w.date;closed=false;buildWhen();renderCart()}
  $('#cdBy').textContent=w.by;const due=$('#due'),txt=`<b>Order by ${w.by} at 11:59 PM</b> for pickup ${w.label}`;if(due.dataset.t!==txt){due.dataset.t=txt;due.innerHTML=`<span>${txt}</span><button id="dueX" aria-label="Hide order deadline">×</button>`}
  $('#cdDay').textContent=w.label;$('#cdTime').textContent=clock(w.left);$('#cd').hidden=closed;
  $('#leadNote').textContent=`Order in the next ${clock(w.left)} for pickup ${w.label}.`;
}
$('#cdX').onclick=()=>{closed=true;try{sessionStorage.setItem('mehfil.cd',shown)}catch(e){}tick()};
tick();setInterval(tick,1000);

/* Phones: slide the top bar up a little while scrolling down. */
let lastY=scrollY;
addEventListener('scroll',()=>{const h=$('header'),y=scrollY;if(Math.abs(y-lastY)<8)return;
  h.style.transform=innerWidth<=860&&y>lastY&&y>120?`translateY(-${Math.max(0,$('header nav').offsetTop-8)}px)`:'';lastY=y},{passive:true});

/* "Added" feedback on the button that was tapped. */
document.addEventListener('click',e=>{const b=e.target.closest('.card .gold, #sampBtn');if(!b||b.dataset.t)return;
  b.dataset.t=b.textContent;b.textContent='Added ✓';setTimeout(()=>{b.textContent=b.dataset.t;delete b.dataset.t},1200)});

/* Motion: sections glide in, taps ripple, the cart count bumps, a gold line tracks scrolling. */
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!calm&&'IntersectionObserver' in window){
  const io=new IntersectionObserver(list=>list.filter(x=>x.isIntersecting).forEach((x,i)=>{
    x.target.style.transitionDelay=i*80+'ms';x.target.classList.add('in');io.unobserve(x.target);
    setTimeout(()=>{x.target.classList.remove('rv','in');x.target.style.transitionDelay=''},900+i*80)}),{rootMargin:'0px 0px -40px'});
  document.querySelectorAll('.title,.card,.mini a,.cards .c,.steps>div,.samp,.size').forEach(el=>{el.classList.add('rv');io.observe(el)});
  document.addEventListener('pointerdown',e=>{const b=e.target.closest('.gold,.pill,.sizes button,.modes button');if(!b||b.disabled)return;
    const r=b.getBoundingClientRect(),d=document.createElement('i');d.className='rip';
    d.style.left=e.clientX-r.left+'px';d.style.top=e.clientY-r.top+'px';
    if(getComputedStyle(b).position==='static')b.style.position='relative';
    b.style.overflow='hidden';b.appendChild(d);setTimeout(()=>d.remove(),600)});
  new MutationObserver(()=>$('#cartBtn').animate([{transform:'scale(1)'},{transform:'scale(1.18)'},{transform:'scale(1)'}],350)).observe($('#cnt'),{childList:true,characterData:true,subtree:true});
}
document.body.insertAdjacentHTML('beforeend','<div id="prog" aria-hidden="true"></div>');
addEventListener('scroll',()=>{$('#prog').style.transform=`scaleX(${scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)})`},{passive:true});

/* The add button shows the price of the size picked. */
const priceTag=card=>{const b=card.querySelector('.gold'),k=card.querySelector('[aria-pressed=true]')?.dataset.s;if(!b||!k)return;const t='Add · '+money(SIZES[k].p);if(b.dataset.t){b.dataset.t=t;return}const changed=b.textContent!==t&&b.textContent.startsWith('Add ·');b.textContent=t;
  if(changed&&!calm)b.animate([{opacity:.2,letterSpacing:'.04em'},{opacity:1,letterSpacing:'normal'}],{duration:350,easing:'ease-out'})};
document.querySelectorAll('#menu .card').forEach(priceTag);
document.addEventListener('click',e=>{const b=e.target.closest('#menu .sizes button');if(b)priceTag(b.closest('.card'))});

/* Hide the order deadline for this visit. It comes back the next time the site is opened. */
const hideDue=()=>{$('#due').hidden=true;closed=true;$('#cd').hidden=true};
try{if(sessionStorage.getItem('mehfil.due'))hideDue()}catch(e){}
$('#due').addEventListener('click',e=>{if(e.target.id!=='dueX')return;hideDue();try{sessionStorage.setItem('mehfil.due','1')}catch(e){}});
