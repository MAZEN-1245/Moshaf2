fetch('quran.json').then(r=>r.json()).then(D=>{
const {S,N,C}=D,$=i=>document.getElementById(i),AR=n=>n.toLocaleString('ar-EG');
const J='1:1 2:142 2:253 3:93 4:24 4:148 5:82 6:111 7:88 8:41 9:93 11:6 12:53 15:1 17:1 18:75 21:1 23:1 25:21 27:56 29:46 33:31 36:28 39:32 41:47 46:1 51:31 58:1 67:1 78:1'.split(' ').map(x=>x.split(':').map(Number));
const name=s=>N[s-1].replace('_',' ');
const MD=[2,3,4,5,8,9,13,22,24,33,47,48,49,55,57,58,59,60,61,62,63,64,65,66,76,98,99,110],kind=s=>MD.includes(s)?'مدنية':'مكية';
const words=(s,a)=>{let w=S[s-1][a-1].split(' ');return a==1&&s!=1&&s!=9?[w.slice(0,4),w.slice(4)]:[[],w]};
const isW=x=>/[\u0621-\u064A]/.test(x);
const strip=x=>x.replace(/[\u064B-\u065F\u06D6-\u06ED\u0640]/g,'');
const bare=(s,a)=>words(s,a)[1].filter(isW).map(strip);
const gr=(w,n)=>w.slice(n-1).map((_,i)=>w.slice(i,i+n).join(' '));
const grams=w=>[...gr(w,4),...gr(w,3)];
// عبارة التلات كلمات تتحسب لو نادرة (٦ آيات بالكتير) ومش قصيرة
const hit=k=>{const n=G.get(k)?.size,c=k.split(' ');return n>1&&(c.length==4||n<=6&&c.join('').length>=10)};
const G=new Map();S.forEach((v,x)=>v.forEach((_,y)=>grams(bare(x+1,y+1)).forEach(k=>{if(!G.has(k))G.set(k,new Set());G.get(k).add((x+1)+','+(y+1))})));
let marks=[];try{marks=JSON.parse(localStorage.getItem('marks'))||[]}catch(e){}
let cur=1,tab='s';
let notes={};try{notes=JSON.parse(localStorage.getItem('notes'))||{}}catch(e){}
const esc=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const keep=()=>{try{localStorage.setItem('marks',JSON.stringify(marks));localStorage.setItem('notes',JSON.stringify(notes));return true}catch(e){return false}};
function menu(k,b){let[s,a]=k.split(',').map(Number);
$('d').innerHTML=`<h3>${name(s)} — آية ${AR(a)}</h3><p><label><input type="checkbox" id="mk"> علامة على الآية</label></p><textarea id="nt" rows="5" placeholder="اكتب ملاحظتك" style="width:100%;box-sizing:border-box;font:inherit;background:var(--bg);color:var(--ink);border:1px solid var(--ln);border-radius:8px"></textarea><button id="sv">حفظ</button><form method="dialog"><button>إلغاء</button></form>`;
$('mk').checked=marks.includes(k);$('nt').value=notes[k]||'';
$('sv').onclick=()=>{let v=$('nt').value.trim();if(v)notes[k]=v;else delete notes[k];marks=marks.filter(x=>x!=k);if($('mk').checked)marks.push(k);b.classList.toggle('on',$('mk').checked);b.classList.toggle('note',!!v);if(keep())$('d').close();else $('sv').textContent='تعذر الحفظ على الجهاز'};
$('d').showModal()}
function ayah(s,a){let[b,w]=words(s,a),i=0,m={};[4,3].forEach(n=>gr(bare(s,a),n).forEach((k,x)=>{if(hit(k))for(let j=x;j<x+n;j++)m[j]??=k}));
let h=w.map(x=>{if(!isW(x))return x;let k=m[i++];return k?`<u tabindex="0" data-k="${k}">${x}</u>`:`<span class="w">${x}</span>`}).join(' ').replace(/<u [^>]*>[^<]*<\/u>/g,v=>`<span class="w">${v}</span>`);
return(b.length?`<div class="b">${b.join(' ')}</div>`:'')+`<span class="ay" data-y="${s},${a}">`+h+` <button class="n${marks.includes(s+','+a)?' on':''}${notes[s+','+a]?' note':''}" data-m="${s},${a}" aria-label="علامة على الآية ${a}">${AR(a)}</button></span> `}
const juz=(s,a)=>J.filter(([x,y])=>x<s||x==s&&y<=a).length;
function view(r){$('read').hidden=!r;$('back').hidden=!r;$('list').hidden=r;$('tabs').hidden=r;if($('sb'))$('sb').hidden=r;if($('tools'))$('tools').hidden=r;$('title').textContent=r?'':'المصحف'}
// بدايات صفحات مصحف المدينة من بيانات تنزيل (quran-data.xml، رخصة CC BY 3.0)
const P=[[1,1],[2,1],[2,6],[2,17],[2,25],[2,30],[2,38],[2,49],[2,58],[2,62],[2,70],[2,77],[2,84],[2,89],[2,94],[2,102],[2,106],[2,113],[2,120],[2,127],[2,135],[2,142],[2,146],[2,154],[2,164],[2,170],[2,177],[2,182],[2,187],[2,191],[2,197],[2,203],[2,211],[2,216],[2,220],[2,225],[2,231],[2,234],[2,238],[2,246],[2,249],[2,253],[2,257],[2,260],[2,265],[2,270],[2,275],[2,282],[2,283],[3,1],[3,10],[3,16],[3,23],[3,30],[3,38],[3,46],[3,53],[3,62],[3,71],[3,78],[3,84],[3,92],[3,101],[3,109],[3,116],[3,122],[3,133],[3,141],[3,149],[3,154],[3,158],[3,166],[3,174],[3,181],[3,187],[3,195],[4,1],[4,7],[4,12],[4,15],[4,20],[4,24],[4,27],[4,34],[4,38],[4,45],[4,52],[4,60],[4,66],[4,75],[4,80],[4,87],[4,92],[4,95],[4,102],[4,106],[4,114],[4,122],[4,128],[4,135],[4,141],[4,148],[4,155],[4,163],[4,171],[4,176],[5,3],[5,6],[5,10],[5,14],[5,18],[5,24],[5,32],[5,37],[5,42],[5,46],[5,51],[5,58],[5,65],[5,71],[5,77],[5,83],[5,90],[5,96],[5,104],[5,109],[5,114],[6,1],[6,9],[6,19],[6,28],[6,36],[6,45],[6,53],[6,60],[6,69],[6,74],[6,82],[6,91],[6,95],[6,102],[6,111],[6,119],[6,125],[6,132],[6,138],[6,143],[6,147],[6,152],[6,158],[7,1],[7,12],[7,23],[7,31],[7,38],[7,44],[7,52],[7,58],[7,68],[7,74],[7,82],[7,88],[7,96],[7,105],[7,121],[7,131],[7,138],[7,144],[7,150],[7,156],[7,160],[7,164],[7,171],[7,179],[7,188],[7,196],[8,1],[8,9],[8,17],[8,26],[8,34],[8,41],[8,46],[8,53],[8,62],[8,70],[9,1],[9,7],[9,14],[9,21],[9,27],[9,32],[9,37],[9,41],[9,48],[9,55],[9,62],[9,69],[9,73],[9,80],[9,87],[9,94],[9,100],[9,107],[9,112],[9,118],[9,123],[10,1],[10,7],[10,15],[10,21],[10,26],[10,34],[10,43],[10,54],[10,62],[10,71],[10,79],[10,89],[10,98],[10,107],[11,6],[11,13],[11,20],[11,29],[11,38],[11,46],[11,54],[11,63],[11,72],[11,82],[11,89],[11,98],[11,109],[11,118],[12,5],[12,15],[12,23],[12,31],[12,38],[12,44],[12,53],[12,64],[12,70],[12,79],[12,87],[12,96],[12,104],[13,1],[13,6],[13,14],[13,19],[13,29],[13,35],[13,43],[14,6],[14,11],[14,19],[14,25],[14,34],[14,43],[15,1],[15,16],[15,32],[15,52],[15,71],[15,91],[16,7],[16,15],[16,27],[16,35],[16,43],[16,55],[16,65],[16,73],[16,80],[16,88],[16,94],[16,103],[16,111],[16,119],[17,1],[17,8],[17,18],[17,28],[17,39],[17,50],[17,59],[17,67],[17,76],[17,87],[17,97],[17,105],[18,5],[18,16],[18,21],[18,28],[18,35],[18,46],[18,54],[18,62],[18,75],[18,84],[18,98],[19,1],[19,12],[19,26],[19,39],[19,52],[19,65],[19,77],[19,96],[20,13],[20,38],[20,52],[20,65],[20,77],[20,88],[20,99],[20,114],[20,126],[21,1],[21,11],[21,25],[21,36],[21,45],[21,58],[21,73],[21,82],[21,91],[21,102],[22,1],[22,6],[22,16],[22,24],[22,31],[22,39],[22,47],[22,56],[22,65],[22,73],[23,1],[23,18],[23,28],[23,43],[23,60],[23,75],[23,90],[23,105],[24,1],[24,11],[24,21],[24,28],[24,32],[24,37],[24,44],[24,54],[24,59],[24,62],[25,3],[25,12],[25,21],[25,33],[25,44],[25,56],[25,68],[26,1],[26,20],[26,40],[26,61],[26,84],[26,112],[26,137],[26,160],[26,184],[26,207],[27,1],[27,14],[27,23],[27,36],[27,45],[27,56],[27,64],[27,77],[27,89],[28,6],[28,14],[28,22],[28,29],[28,36],[28,44],[28,51],[28,60],[28,71],[28,78],[28,85],[29,7],[29,15],[29,24],[29,31],[29,39],[29,46],[29,53],[29,64],[30,6],[30,16],[30,25],[30,33],[30,42],[30,51],[31,1],[31,12],[31,20],[31,29],[32,1],[32,12],[32,21],[33,1],[33,7],[33,16],[33,23],[33,31],[33,36],[33,44],[33,51],[33,55],[33,63],[34,1],[34,8],[34,15],[34,23],[34,32],[34,40],[34,49],[35,4],[35,12],[35,19],[35,31],[35,39],[35,45],[36,13],[36,28],[36,41],[36,55],[36,71],[37,1],[37,25],[37,52],[37,77],[37,103],[37,127],[37,154],[38,1],[38,17],[38,27],[38,43],[38,62],[38,84],[39,6],[39,11],[39,22],[39,32],[39,41],[39,48],[39,57],[39,68],[39,75],[40,8],[40,17],[40,26],[40,34],[40,41],[40,50],[40,59],[40,67],[40,78],[41,1],[41,12],[41,21],[41,30],[41,39],[41,47],[42,1],[42,11],[42,16],[42,23],[42,32],[42,45],[42,52],[43,11],[43,23],[43,34],[43,48],[43,61],[43,74],[44,1],[44,19],[44,40],[45,1],[45,14],[45,23],[45,33],[46,6],[46,15],[46,21],[46,29],[47,1],[47,12],[47,20],[47,30],[48,1],[48,10],[48,16],[48,24],[48,29],[49,5],[49,12],[50,1],[50,16],[50,36],[51,7],[51,31],[51,52],[52,15],[52,32],[53,1],[53,27],[53,45],[54,7],[54,28],[54,50],[55,17],[55,41],[55,68],[56,17],[56,51],[56,77],[57,4],[57,12],[57,19],[57,25],[58,1],[58,7],[58,12],[58,22],[59,4],[59,10],[59,17],[60,1],[60,6],[60,12],[61,6],[62,1],[62,9],[63,5],[64,1],[64,10],[65,1],[65,6],[66,1],[66,8],[67,1],[67,13],[67,27],[68,16],[68,43],[69,9],[69,35],[70,11],[70,40],[71,11],[72,1],[72,14],[73,1],[73,20],[74,18],[74,48],[75,20],[76,6],[76,26],[77,20],[78,1],[78,31],[79,16],[80,1],[81,1],[82,1],[83,7],[83,35],[85,1],[86,1],[87,16],[89,1],[89,24],[91,1],[92,15],[95,1],[97,1],[98,8],[100,10],[103,1],[106,1],[109,1],[112,1]];
const before=(x,y,s,a)=>x<s||x==s&&y<=a;
function page(i){if(i<0||i>=P.length)return;cur=i;try{localStorage.setItem('page',i)}catch(e){}let[s,a]=P[i],end=P[i+1]||[115,1],h='',top=s,x=s,y=a;view(true);
while(x<end[0]||x==end[0]&&y<end[1]){if(y==1){h+=`<div class="hd" id="h${x}">سورة ${name(x)} <small>(${kind(x)})</small></div>`;top=x}h+=ayah(x,y);if(++y>S[x-1].length){x++;y=1}}
$('title').textContent='سورة '+name(top);$('sn').textContent='صفحة '+AR(i+1)+' من '+AR(P.length);$('jz').textContent='الجزء '+AR(juz(s,a));$('q').innerHTML=h;$('prev').disabled=!i;$('next').disabled=i==P.length-1;scrollTo(0,0)}
function open_(s,a=1){let i=P.length-1;while(!before(P[i][0],P[i][1],s,a))i--;page(i);let e=a==1?$('h'+s):$('q').querySelector(`[data-m="${s},${a}"]`);if(e&&(a>1||P[i][0]!=s))e.scrollIntoView({block:'center'})}
function turn(d){let i=cur+d;if(i<0||i>=P.length)return;page(i);$('q').animate([{transform:`translateX(${-d*40}px)`,opacity:0},{transform:'none',opacity:1}],220)}
let x0=null,y0;$('read').ontouchstart=e=>{x0=e.touches.length==1?e.touches[0].clientX:null;y0=e.touches[0].clientY};
$('read').ontouchend=e=>{if(x0===null)return;let t=e.changedTouches[0],dx=t.clientX-x0;if(Math.abs(dx)>60&&Math.abs(dx)>1.5*Math.abs(t.clientY-y0))turn(dx>0?1:-1)};
document.onkeydown=e=>{if($('read').hidden||$('d').open||$('o').open)return;if(e.key=='ArrowLeft')turn(1);if(e.key=='ArrowRight')turn(-1)};
const row=(s,a,n,t,sub)=>`<button class="row" data-go="${s},${a}"><i>${AR(n)}</i><span>${t}<small>${sub}</small></span></button>`;
function list(t){tab=t;view(false);document.querySelectorAll('#tabs button').forEach(b=>b.classList.toggle('on',b.dataset.t==t));
const first=(s,a)=>words(s,a)[1].slice(0,4).join(' ')+'…';
$('list').innerHTML=t=='s'?S.map((v,i)=>row(i+1,1,i+1,'سورة '+name(i+1),AR(v.length)+' آية · '+kind(i+1))).join(''):t=='j'?J.map(([s,a],i)=>row(s,a,i+1,first(s,a),`سورة ${name(s)}، آية ${AR(a)}`)).join(''):[...new Set([...marks,...Object.keys(notes)])].map((m,i)=>{let[s,a]=m.split(',').map(Number);return row(s,a,i+1,first(s,a),`سورة ${name(s)}، آية ${AR(a)}`+(notes[m]?'<br>📝 '+esc(notes[m]):''))}).join('')||'<p>اضغط على رقم أي آية لإضافة علامة أو ملاحظة.</p>';scrollTo(0,0)}
function same(k,u){const src=u.closest('.ay').dataset.y;$('d').innerHTML=`<h3>مواضع العبارة</h3><p>${k}</p><p><small><mark class="ch">حرف عطف مختلف</mark> <mark class="mv">تقديم وتأخير</mark> <mark class="ad">زيادة أو اختلاف</mark></small></p>`+[...G.get(k)].filter(v=>v!=src).map(v=>`<p><button data-go="${v}"><b>${label(v)}</b></button></p>`+compare(src,v)).join('')+'<form method="dialog"><button>إغلاق</button></form>';
let y=u.closest('.ay'),nb=document.createElement('button');nb.textContent='📝 اكتب ملاحظة على الآية';nb.style.cssText='border:1px solid var(--gr);border-radius:999px;color:var(--gr)';
nb.onclick=()=>{$('d').close();menu(y.dataset.y,y.querySelector('.n'))};$('d').querySelector('h3').after(nb);$('d').showModal()}
document.onclick=e=>{let b=e.target.closest('[data-go],[data-m],[data-t],u');if(!b)return;let d=b.dataset;
if(d.go){$('d').close();open_(...d.go.split(',').map(Number))}else if(d.t)list(d.t);
else if(d.m)menu(d.m,b);
else if(!$('q').classList.contains('off'))choose(d.k,b)};
function choose(k,u){let y=u.closest('.ay'),key=y.dataset.y,[s,a]=key.split(',').map(Number);
$('d').innerHTML=`<h3>${name(s)} — آية ${AR(a)}</h3><p><button id="c1">🔍 شوف المتشابهات</button></p><p><button id="c2">🔖 علامة وملاحظة</button></p><p><button id="c3">📤 مشاركة</button></p><form method="dialog"><button>إلغاء</button></form>`;
const run=(id,f)=>$(id).onclick=()=>{$('d').close();f()};
run('c1',()=>same(k,u));run('c2',()=>menu(key,y.querySelector('.n')));run('c3',()=>shareImg(key,s,a));$('d').showModal()}
$('q').onkeydown=e=>{if(e.key=='Enter'&&e.target.tagName=='U')e.target.click()};
$('back').onclick=()=>list(tab);$('prev').onclick=()=>turn(-1);$('next').onclick=()=>turn(1);
$('set').onclick=()=>$('o').showModal();$('red').onchange=e=>$('q').classList.toggle('off',!e.target.checked);
let fs=1.65;const size=d=>{fs=Math.min(2.6,Math.max(1.2,fs+d));$('q').style.setProperty('--fs',fs+'rem');try{localStorage.setItem('fs',fs)}catch(e){}};$('plus').onclick=()=>size(.15);$('minus').onclick=()=>size(-.15);
document.querySelector('pre').textContent=C.join('\n');
const setMode=m=>{document.documentElement.dataset.mode=m;$('mode').value=m};
try{setMode(localStorage.getItem('mode')||'')}catch(e){}
$('mode').onchange=e=>{setMode(e.target.value);try{localStorage.setItem('mode',e.target.value)}catch(x){}};
const tb=document.body.appendChild(document.createElement('div'));tb.id='tb';tb.hidden=true;
tb.innerHTML='<button data-x="recite">🎙 سمّع من هنا</button><button data-x="note">🔖 علامة وملاحظة</button><button data-x="share">مشاركة</button><button data-x="close" aria-label="إغلاق">✕</button>';
let sel=null;const unsel=()=>{sel?.classList.remove('sel');sel=null;tb.hidden=true};
$('q').addEventListener('click',e=>{let y=e.target.closest('.ay');if(!y||e.target.closest('u,button'))return;let same_=y===sel;unsel();if(!same_){sel=y;y.classList.add('sel');tb.hidden=false}});
new MutationObserver(unsel).observe($('q'),{childList:true});$('back').addEventListener('click',unsel);
tb.onclick=e=>{let x=e.target.dataset.x;if(!x||!sel)return;let k=sel.dataset.y,[s,a]=k.split(',').map(Number);
if(x=='recite'){let y=sel;go.onclick();for(let w of $('q').querySelectorAll('.w')){if(y.contains(w))break;w.classList.add('ok')}y.scrollIntoView({block:'center'})}else if(x=='note'){menu(k,sel.querySelector('.n'));unsel()}else if(x=='share'){shareImg(k,s,a)}else unsel()};
async function shareImg(k,s,a){try{await document.fonts.load('40px "Amiri Quran"',S[s-1][a-1])}catch(e){}
const W=1080,L=[],c=document.createElement('canvas'),g=c.getContext('2d');
const add=(t,size,color,gap=0)=>{let font=size+'px "Amiri Quran", serif';g.font=font;let line='';const push=()=>{L.push({t:line,font,color,h:size*2,gap});gap=0};for(let w of t.split(/\s+/)){let n=line?line+' '+w:w;if(line&&g.measureText(n).width>W-140){push();line=w}else line=n}push()};
add('سورة '+name(s)+' — آية '+AR(a),38,'#0f7a55');add(words(s,a)[1].join(' '),54,'#161412');
const sim=new Set();grams(bare(s,a)).forEach(p=>hit(p)&&G.get(p).forEach(v=>{if(v!=k)sim.add(v)}));
if(sim.size){add('متشابهاتها',40,'#b3141c',30);[...sim].slice(0,10).forEach(v=>{let[x,y]=v.split(',').map(Number);add(words(x,y)[1].join(' ')+' ['+name(x)+' '+AR(y)+']',36,'#3a3024',16)});if(sim.size>10)add('و'+AR(sim.size-10)+' مواضع أخرى',30,'#6d6a62')}
if(notes[k]){notes[k].split('\n').forEach((t,n)=>add(t,40,'#0d2f73',n?0:40))}
c.width=W;c.height=L.reduce((n,l)=>n+l.h+l.gap,230);const H=c.height;
let bg=g.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#fdf9ee');bg.addColorStop(1,'#f1e7cd');g.fillStyle=bg;g.fillRect(0,0,W,H);
const frame=(m,w,col)=>{g.strokeStyle=col;g.lineWidth=w;g.strokeRect(m,m,W-2*m,H-2*m)};frame(22,10,'#14503f');frame(40,3,'#b8923f');
const star=(x,y,r)=>{g.fillStyle='#b8923f';for(let a of[0,Math.PI/4]){g.save();g.translate(x,y);g.rotate(a);g.fillRect(-r,-r,2*r,2*r);g.restore()}};
[[40,40],[W-40,40],[40,H-40],[W-40,H-40]].forEach(([x,y])=>star(x,y,13));
g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
let top=80;L.forEach((l,n)=>{if(l.gap){let y=top+l.gap/2+10;g.fillStyle='#b8923f';g.fillRect(160,y,W/2-200,2);g.fillRect(W/2+40,y,W/2-200,2);star(W/2,y+1,8)}top+=l.gap;
if(!n){g.fillStyle='#14503f';g.fillRect(90,top,W-180,l.h+20);g.strokeStyle='#b8923f';g.lineWidth=3;g.strokeRect(102,top+10,W-204,l.h)}
g.font=l.font;g.fillStyle=n?l.color:'#f3e7c4';g.fillText(l.t,W/2,top+l.h/2+(n?0:10));top+=l.h+(n?0:40)});
const show=()=>{$('d').innerHTML='<img alt="صورة المشاركة" style="max-width:100%"><p>المشاركة المباشرة غير مدعومة هنا. اضغط مطولًا على الصورة أو خد لقطة شاشة.</p><form method="dialog"><button>إغلاق</button></form>';$('d').querySelector('img').src=c.toDataURL('image/png');$('d').showModal()};
c.toBlob(b=>{let f=new File([b],'ayah.png',{type:'image/png'});if(navigator.canShare?.({files:[f]}))navigator.share({files:[f]}).catch(e=>{if(e.name!='AbortError')show()});else show()})}
// ===== التسميع (تلاوة فقط) =====
const go=document.createElement('button');go.textContent='🎙 تسميع';go.style.cssText='display:block;margin:auto;color:var(--gr)';$('q').before(go);
const rb=document.body.appendChild(document.createElement('div'));rb.id='rb';rb.hidden=true;
rb.innerHTML='<b id="ec"></b><div id="st"></div><button id="mic">🎙 ابدأ</button><button id="nw">أظهر الكلمة</button><button id="ex">إنهاء</button>';
const left=()=>$('q').querySelector('.w:not(.ok)');
const say=t=>$('st').textContent=t;
let carry=false,errs=0;
const showE=()=>sync();
const bad=w=>add(elKey(w),'manual'+elKey(w),{c:'help'});
const reveal=w=>{w.classList.add('ok');w.scrollIntoView({block:'nearest'});if(!left())finish()};
function finish(){if(cur>=P.length-1){stop();say('ختمت المصحف، الأخطاء: '+AR(errs));return}say('أحسنت، الصفحة التالية…');carry=true;turn(1)}
function stop(){tOn=false;tEnd();$('mic').textContent='🎙 ابدأ'}
function quit(){saveWeak();stop();rb.hidden=true;$('q').classList.remove('hide')}
go.onclick=()=>{fStop();unsel();saveWeak();counted.clear();E.clear();heard.clear();$('q').querySelectorAll('.ok,.bad,.pron').forEach(w=>w.classList.remove('ok','bad','pron'));$('q').classList.add('hide');rb.hidden=false;showE();say('اضغط ابدأ واقرأ. أول مرة بينزّل الموديل (حتى حوالي ٧٠ ميجا)')};
$('nw').onclick=()=>{const w=left();if(w){bad(w);reveal(w)}};
$('q').addEventListener('click',e=>{if(!$('q').classList.contains('hide')||$('q').classList.contains('shown'))return;e.stopImmediatePropagation();e.stopPropagation();e.target.closest('.ay')?.querySelectorAll('.w').forEach(w=>w.classList.add('ok'));if(!left())finish()},true);
new MutationObserver(()=>{if(carry){carry=false;$('q').classList.add('hide');if(tOn)tStart()}else quit()}).observe($('q'),{childList:true});$('back').addEventListener('click',quit);
// ===== تسميع بموديل تلاوة (MIT) — https://github.com/yazinsai/tilawa =====
const TL='https://esm.sh/@tilawa/core@2.5.1/web?deps=onnxruntime-web@1.30.0';
let tMod=null,tl=null,tlLoad=null,tMic=null,tSes=null,tGen=0,tOn=false,tPass=null;
rb.insertAdjacentHTML('afterbegin','<label id="prl" style="display:block"><input type="checkbox" id="pr" checked> دقّق التشكيل والحروف</label>');
try{$('pr').checked=localStorage.getItem('pron')!=='0'}catch(e){}
$('pr').onchange=()=>{try{localStorage.setItem('pron',$('pr').checked?'1':'0')}catch(e){}if(tOn)tStart()};
const PR={makharij:'مخرج الحرف',harakat:'الحركة',shadda:'الشدة',madd:'المد',tafkheem:'التفخيم',ghunna:'الغنة',qalqalah:'القلقلة'};
const loadTl=()=>tlLoad??=import(TL).then(m=>(tMod=m).createTilawa({telemetry:false,tier:hadr()?'lite':$('tier').value,wordVerifier:!hadr(),onProgress:p=>{if(tOn)say('تحميل الموديل… '+AR(Math.round(p.fraction*100))+'٪')}})).then(t=>tl=t).catch(e=>{tlLoad=null;throw e});
const wordEl=l=>l&&$('q').querySelector(`.ay[data-y="${l.surah},${l.ayah}"]`)?.querySelectorAll('.w')[l.word-1];
function passage(){const w=left();if(!w)return null;const[surah,fromAyah]=w.closest('.ay').dataset.y.split(',').map(Number);
const toAyah=Math.max(...[...$('q').querySelectorAll('.ay')].map(y=>y.dataset.y.split(',').map(Number)).filter(x=>x[0]==surah).map(x=>x[1]));return{surah,fromAyah,toAyah}}
function upTo(el){for(const w of $('q').querySelectorAll('.w')){if(!w.classList.contains('ok')){w.classList.add('ok');w.scrollIntoView({block:'nearest'})}if(w===el)break}}
function skipCheck(el){const[s,a]=el.closest('.ay').dataset.y.split(',').map(Number);
 const m=E.get(`${s},${a},1`);if(m?.delete('skip'+a)&&!m.size)E.delete(`${s},${a},1`);
 for(const y of $('q').querySelectorAll('.ay')){const[ys,ya]=y.dataset.y.split(',').map(Number);
  if(ys===s&&ya>=tPass.fromAyah&&ya<a&&!heard.has(y.dataset.y)&&y.querySelectorAll('.w').length>=2&&y.querySelector('.w:not(.ok)'))add(`${s},${ya},1`,'skip'+ya,{c:'skipped_passage'})}
 sync()}
function onEv(e){
 if(e.type==='capabilities'&&$('pr').checked&&!hadr()&&!(e.supported||[]).some(c=>!MS[c]))say('تنبيه: الموديل المحمّل مابيفحصش التجويد');
 // الحدر: اكشف بدري من غير انتظار التأكيد، بشرط إن القفزة صغيرة (لحد ٨ كلمات)
 if(e.type==='position'&&e.state!=='locked'&&$('er')?.checked){const hidden=[...$('q').querySelectorAll('.w:not(.ok)')].slice(0,12);
  const far=(e.observed||[]).filter(o=>hidden.includes(wordEl(o.word))).sort((a,b)=>hidden.indexOf(wordEl(b.word))-hidden.indexOf(wordEl(a.word)))[0];
  if(far)e={...e,state:'locked',observed:[far]};else return}
 if(e.type==='position'&&e.state==='locked'){const el=wordEl(e.observed?.[0]?.word);if(!el)return;skipCheck(el);heard.add(el.closest('.ay').dataset.y);upTo(el);
  const n=left();if(!n||+n.closest('.ay').dataset.y.split(',')[0]!==tPass.surah)tDrain()}
 else if(e.type==='checker')record(e);
}
async function tDrain(){const m=tMic,g=tGen;if(!m)return;tMic=null;say('براجع آخر الكلمات…');
 try{await m.stop()}catch(e){}if(g!==tGen||!tOn)return;if(left())tStart();else finish()}
function tEnd(){tGen++;const m=tMic,s=tSes;tMic=tSes=null;if(m)m.stop().catch(()=>{}).finally(()=>s?.dispose?.())}
async function tStart(){tEnd();const g=tGen;
 try{const t=await loadTl();if(g!==tGen||!tOn)return;
  tPass=passage();if(!tPass)return;
  const s=t.startMemorization(tPass,policy());s.subscribe(e=>{if(g===tGen)onEv(e)});
  const m=await t.listen(s);if(g!==tGen){m.stop();return}tSes=s;tMic=m;say(hadr()?'بسمعك… (وضع الحدر)':$('pr').checked?'بسمعك… (تلاوة + التشكيل)':'بسمعك… (تلاوة من غير تشكيل)')}
 catch(e){if(g!==tGen)return;console.error(e);tOn=false;$('mic').textContent='🎙 ابدأ';
  if(e.name==='MicrophoneError')say('الميك مش متاح. اسمح بالإذن وافتح الصفحة من https');
  else say('تلاوة ما اتحمّلتش ('+[e.stage,e.message,e.cause?.message].filter(Boolean).join(' | ')+'). اتأكد من النت واضغط ابدأ تاني')}}
const tlClick=()=>{if(tOn){stop();return}tOn=true;$('mic').textContent='⏹ إيقاف';if(tMod)try{Promise.resolve(tMod.prepareMicrophone?.()).catch(()=>{})}catch(e){}say('بجهّز الموديل…');tStart()};
$('mic').onclick=tlClick;
const MS={wrong_word:'كلمة غلط',omitted_word:'كلمة ناقصة',added_word:'كلمة زيادة',skipped_passage:'مقطع متخطّى'};
// ===== سجل الأخطاء: غلطة واحدة لكل كلمة =====
const E=new Map();
const INFO={wrong_word:['كلمة غلط','اتقرت كلمة مختلفة عن المصحف، وغالبًا من تشابه العبارات. راجع الآية ومتشابهاتها.'],
omitted_word:['كلمة ناقصة','الكلمة دي اتعدّت من غير ما تتقرى.'],added_word:['كلمة زيادة','اتقال هنا كلام مش في الآية.'],
skipped_passage:['مقطع متخطّى','حصل انتقال لموضع أبعد. ارجع واقرأ الجزء الفايت.'],
harakat:['غلط في الحركة','حركة اتقرت بدل التانية (فتح أو ضم أو كسر أو سكون).'],makharij:['غلط في مخرج الحرف','الحرف قرب من حرف تاني، زي ح/ه أو ص/س أو ق/ك.'],
shadda:['الشدة','الحرف المشدد ماخدش حقه.'],madd:['المد','المد الواجب طلع أقصر من مقداره.'],tafkheem:['التفخيم والترقيق','حرف مفخم اترقق أو العكس.'],
ghunna:['الغنة','الغنة ناقصة أو مش واضحة.'],qalqalah:['القلقلة','حرف القلقلة الساكن ماتقلقلش.'],help:['احتاجت مساعدة','الكلمة اتكشفت من غير ما تقراها صح.']};
const info=c=>INFO[c]||INFO[catOf(c)]||['ملاحظة نطق','راجع نطق الكلمة.'];
const isMem=c=>!!MS[c]||c==='help';
const elKey=w=>{const y=w.closest('.ay');return y.dataset.y+','+([...y.querySelectorAll('.w')].indexOf(w)+1)};
const arTxt=v=>{v=[].concat(v??[]).join(' ');return /[\u0621-\u064A]/.test(v)?esc(v):''};
function add(k,id,x){if(isMem(x.c)&&$('q').classList.contains('shown'))return;if(!E.has(k))E.set(k,new Map());E.get(k).set(id,x);sync()}
function record(e){const id=tGen+':'+e.id,l=e.location;
 if(e.state==='resolved'){for(const[k,m]of E){m.delete(id);if(!m.size)E.delete(k)}sync();return}
 if((e.state!=='confirmed'&&e.state!=='uncertain')||!l?.surah)return;if(!MS[e.errorClass]&&!catOn(e.errorClass))return;const n=l.word||1,c=e.errorClass;
 const unc=e.state==='uncertain'&&c!=='skipped_passage',soft=unc||catOf(c)==='ghunna'&&!MS[c]&&n===words(l.surah,l.ayah)[1].filter(isW).length;
 add(`${l.surah},${l.ayah},${n}`,id,{c,soft,exp:arTxt(e.expected),obs:arTxt(e.observed)});
 const el=wordEl({surah:l.surah,ayah:l.ayah,word:n});if(el)el.classList.add('ok');
 if(!unc&&!(isMem(c)&&$('q').classList.contains('shown')))say(info(c)[0]+(el?': '+el.textContent:''));sync()}
function sync(){let mem=0,pr=0;for(const m of E.values()){const x=[...m.values()];if(x.some(v=>isMem(v.c)&&!v.soft))mem++;else if(x.some(v=>!v.soft))pr++}
 errs=mem+pr;$('ec').innerHTML=`<span class="chip m">حفظ ${AR(mem)}</span><span class="chip p">نطق ${AR(pr)}</span>`;
 for(const w of $('q').querySelectorAll('.w')){const m=E.get(elKey(w)),x=m?[...m.values()]:[];const hm=x.some(v=>isMem(v.c)&&!v.soft),hp=!hm&&x.some(v=>!v.soft);
  w.classList.toggle('bad',hm||hp);w.classList.toggle('pron',hp)}}
const wordText=(s,a,n)=>words(s,a)[1].filter(isW)[n-1]||'';
function card(k){const[s,a,n]=k.split(',').map(Number);return `<div class="err"><b class="qw">${wordText(s,a,n)}</b>`+[...E.get(k).values()].map(v=>`<p><strong>${info(v.c)[0]}${v.soft?' (غير مؤكد، مش محسوب)':''}</strong><br>${info(v.c)[1]}${v.exp?'<br>المطلوب: '+v.exp:''}${v.obs?'<br>اللي اتسمع: '+v.obs:''}</p>`).join('')+`<button data-go="${s},${a}">${name(s)} — آية ${AR(a)}</button></div>`}
const dlg=(h,body)=>{$('d').innerHTML=`<h3>${h}</h3>${body}<form method="dialog"><button>إغلاق</button></form>`;$('d').showModal()};
document.addEventListener('click',e=>{const w=e.target.closest?.('#q .w.bad');if(!w||!E.has(elKey(w)))return;e.stopPropagation();dlg('تفاصيل الخطأ',card(elKey(w)))},true);
$('ex').onclick=()=>{quit();dlg('نتيجة التسميع',E.size?`<p>كلمات فيها أخطاء: <b>${AR(errs)}</b></p>`+[...E.keys()].map(card).join(''):'<p>ماتسجلش أي خطأ.</p>'+(heard.size?`<h4>الآيات اللي اتسمعت (${AR(heard.size)})</h4><p>`+[...heard].map(k=>{const[s,a]=k.split(',').map(Number);return `<button data-go="${k}">${name(s)} ${AR(a)}</button>`}).join('')+'</p>':''))};
// اعرف الآية من صوتك
let fMic=null,fSes=null,fGen=0,fOn=false;
const fb=document.createElement('button');fb.style.cssText='display:block;margin:auto;color:var(--gr)';$('q').before(fb);
function fStop(){fGen++;fOn=false;const m=fMic,s=fSes;fMic=fSes=null;if(m)m.stop().catch(()=>{}).finally(()=>s?.dispose?.());$('q').querySelectorAll('.ay.sel').forEach(y=>y.classList.remove('sel'));fLabel()}
fb.onclick=async()=>{if(fOn){fStop();return}quit();unsel();fOn=true;const g=++fGen;fb.textContent='⏳ بجهّز الموديل…';
 try{const t=await loadTl();if(g!==fGen)return;const s=t.startFreeRecitation();
  s.subscribe(e=>{if(g!==fGen||e.type!=='position')return;
   if(e.state==='ambiguous'){const c=[...new Set((e.observed||[]).map(o=>o.word&&o.word.surah+','+o.word.ayah).filter(Boolean))];
    if(c.length>1&&!$('d').open)dlg('ممكن تكون في أكتر من موضع',c.map(k=>{const[s,a]=k.split(',').map(Number);return `<p><button data-go="${k}"><b>${name(s)} — آية ${AR(a)}</b><br>${S[s-1][a-1]}</button></p>`}).join(''));return}
   if(e.state!=='locked')return;const l=e.observed?.[0]?.word;if(!l)return;
   const q=`.ay[data-y="${l.surah},${l.ayah}"]`;if(!$('q').querySelector(q))open_(l.surah,l.ayah);
   const y=$('q').querySelector(q);if(!y||y.classList.contains('sel'))return;
   $('q').querySelectorAll('.ay.sel').forEach(x=>x.classList.remove('sel'));y.classList.add('sel');y.scrollIntoView({block:'center'})});
  const m=await t.listen(s);if(g!==fGen){m.stop();return}fSes=s;fMic=m;fLabel()}
 catch(e){if(g!==fGen)return;console.error(e);fStop();fb.textContent='تعذّر التشغيل، اضغط للمحاولة تاني'}};
$('back').addEventListener('click',fStop);
// حجم الموديل
$('o').querySelector('details').insertAdjacentHTML('beforebegin','<p><label>موديل التسميع <select id="tier"><option value="auto">تلقائي</option><option value="full">كامل (٦٨ ميجا)</option><option value="lite">خفيف (٢٥ ميجا)</option></select></label></p>');
try{$('tier').value=localStorage.getItem('tier')||'auto'}catch(e){}
$('tier').onchange=()=>{try{localStorage.setItem('tier',$('tier').value)}catch(e){}quit();fStop();tl?.dispose();tl=null;tlLoad=null};
// ===== ضبط التصحيح =====
const heard=new Set();
const CATS={harakat:'الحركات',makharij:'الحروف والمخارج',shadda:'الشدة',madd:'المد',tafkheem:'التفخيم والترقيق',ghunna:'الغنة',qalqalah:'القلقلة'};
const catOf=c=>/madd/i.test(c)?'madd':/harak|vowel/i.test(c)?'harakat':/shadd/i.test(c)?'shadda':/ghunn/i.test(c)?'ghunna':/tafkh|tarqiq/i.test(c)?'tafkheem':/qalq/i.test(c)?'qalqalah':'makharij';
const ls=(k,d)=>{try{return localStorage.getItem(k)??d}catch(e){return d}};
const sel_=(id,label,opts)=>`<p><label>${label} <select id="${id}">${opts.map(([v,t])=>`<option value="${v}">${t}</option>`).join('')}</select></label></p>`;
$('o').querySelector('details').insertAdjacentHTML('beforebegin',
 sel_('cf','وقت التنبيه',[['next','بعد الكلمة التالية'],['delay','بعد مهلة قصيرة']])+sel_('mc','التشدد',[['0.6','عادي'],['0.8','تنبيهات أقل']])+
 sel_('sc','اللي صححته بنفسك',[['0','مايتحسبش'],['1','يتحسب']])+
 '<fieldset><legend>أحكام النطق</legend>'+Object.entries(CATS).map(([k,t])=>`<label style="display:inline-block;margin-inline-end:12px"><input type="checkbox" data-cat="${k}"> ${t}</label>`).join('')+'</fieldset>');
for(const[id,d]of[['cf','next'],['mc','0.6'],['sc','0']]){$(id).value=ls(id,d);$(id).onchange=()=>{try{localStorage.setItem(id,$(id).value)}catch(e){}if(tOn)tStart()}}
for(const c of $('o').querySelectorAll('[data-cat]')){c.checked=ls('cat_'+c.dataset.cat,'1')!=='0';c.onchange=()=>{try{localStorage.setItem('cat_'+c.dataset.cat,c.checked?'1':'0')}catch(e){}}}
const hadr=()=>$('hr')?.checked;
const catOn=c=>hadr()?catOf(c)==='harakat'&&!/length|long/i.test(c):$('o').querySelector(`[data-cat="${catOf(c)}"]`).checked;
const policy=()=>({confirm:$('cf').value==='delay'?{after:'delay',ms:2500}:{after:'next-word'},minConfidence:+$('mc').value,countSelfCorrections:$('sc').value==='1',pronunciation:hadr()||$('pr').checked});
// تسميع من تسجيل
rb.insertAdjacentHTML('beforeend','<button id="fl">📁 من تسجيل</button><input type="file" id="fi" accept="audio/*" hidden>');
$('fl').onclick=()=>$('fi').click();
$('fi').onchange=async()=>{const f=$('fi').files[0];$('fi').value='';if(!f)return;go.onclick();tOn=true;tEnd();const g=tGen;let ac,s;
 try{say('بجهّز الموديل…');const t=await loadTl();if(g!==tGen)return;tPass=passage();
  ac=new AudioContext();const b=await ac.decodeAudioData(await f.arrayBuffer()),d=b.getChannelData(0),n=Math.round(b.sampleRate/2);
  s=t.startMemorization(tPass,policy());s.subscribe(e=>{if(g===tGen)onEv(e)});
  for(let i=0;i<d.length&&g===tGen;i+=n){say('بسمع التسجيل… '+AR(Math.round(i/d.length*100))+'٪');await s.pushAudio(d.subarray(i,i+n),b.sampleRate)}
  await s.end();if(g===tGen)$('ex').onclick()}
 catch(e){console.error(e);if(g===tGen){tOn=false;say('تعذّر فحص التسجيل ('+e.message+')')}}
 finally{s?.dispose?.();ac?.close()}};
// تشغيل بدون نت
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
// ===== الواجهة =====
new MutationObserver(()=>rb.classList.toggle('live',$('mic').textContent.startsWith('⏹'))).observe($('mic'),{childList:true});
// ===== البحث في الآيات =====
const clean=t=>t.replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/\s+/g,' ').trim();
const sb=document.createElement('input');sb.id='sb';sb.type='search';sb.placeholder='ابحث بكلمة أو عبارة، أو اكتب ٢:٢٥٥';sb.setAttribute('aria-label','البحث في الآيات');$('list').before(sb);
let IX=null,st_=0;
function search(){const raw=sb.value.trim();if(!raw){list(tab);return}
 IX??=S.flatMap((v,x)=>v.map((t,y)=>({s:x+1,a:y+1,n:clean(words(x+1,y+1)[1].join(' '))})));
 const num=raw.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)),ref=num.match(/^(\d+)\s*[:：\s]\s*(\d+)$/),q=clean(raw);
 const res=ref?IX.filter(r=>r.s==ref[1]&&r.a==ref[2]):q.length<2?[]:IX.filter(r=>r.n.includes(q));
 const sur=q.length<2?[]:S.map((_,i)=>i+1).filter(i=>clean(name(i)).includes(q.replace(/^سوره /,'')));
 $('list').innerHTML=sur.slice(0,5).map(i=>row(i,1,i,'سورة '+name(i),AR(S[i-1].length)+' آية')).join('')+
  `<p class="cnt">${res.length?AR(res.length)+' آية'+(res.length>60?'، ظاهر أول ٦٠':''):sur.length?'':'مفيش نتايج. جرّب كلمة أقصر.'}</p>`+
  res.slice(0,60).map(r=>row(r.s,r.a,r.a,words(r.s,r.a)[1].join(' '),'سورة '+name(r.s))).join('')}
sb.oninput=()=>{clearTimeout(st_);st_=setTimeout(search,200)};
$('tabs').addEventListener('click',()=>{sb.value=''});
// ===== أيقونات التسميع والتعرّف =====
const ico=p=>`<span class="ic"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg></span>`;
const MIC=ico('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0013 0M12 18v3M8.5 21h7"/>');
const FIND=ico('<circle cx="10.5" cy="10.5" r="7"/><path d="M15.8 15.8L21 21M7.5 9.5v2M10.5 7.5v6M13.5 9.5v2"/>');
go.id='gob';fb.id='fbb';go.innerHTML=MIC+'<span><b>تسميع</b><small>اقرأ من حفظك</small></span>';
function fLabel(){fb.innerHTML=FIND+(fOn?'<span><b>وقف الاستماع</b><small>بدوّر على الآية</small></span>':'<span><b>اعرف الآية</b><small>اقرأ وأنا ألاقيها</small></span>')}
fLabel();
// ===== وضع الحدر: تشكيل فقط بالموديل الخفيف =====
$('prl').insertAdjacentHTML('afterend','<label style="display:block;width:100%;text-align:center;font-size:.85rem"><input type="checkbox" id="hr"> وضع الحدر (تشكيل بس، من غير أحكام)</label>');
$('hr').checked=ls('hadr','0')==='1';$('prl').hidden=$('hr').checked;
$('hr').onchange=()=>{try{localStorage.setItem('hadr',$('hr').checked?'1':'0')}catch(e){}$('prl').hidden=$('hr').checked;const was=tOn;stop();fStop();tl?.dispose();tl=null;tlLoad=null;say(was?'اتغيّر الوضع، اضغط ابدأ':'')};
$('hr').parentElement.insertAdjacentHTML('afterend','<label id="erl" style="display:block;width:100%;text-align:center;font-size:.85rem"><input type="checkbox" id="er"> كشف مبكر للكلمات</label>');
$('er').checked=ls('early','1')==='1';$('er').onchange=()=>{try{localStorage.setItem('early',$('er').checked?'1':'0')}catch(e){}};
// ===== إظهار أو إخفاء الآيات أثناء التسميع =====
rb.insertAdjacentHTML('afterbegin','<label style="display:block;width:100%;text-align:center;font-size:.85rem"><input type="checkbox" id="hv"> إخفاء الآيات</label>');
$('hv').checked=ls('hideAyat','1')==='1';
const applyHv=()=>{$('q').classList.toggle('shown',!$('hv').checked);rb.classList.toggle('nomem',!$('hv').checked)};applyHv();
$('hv').onchange=()=>{try{localStorage.setItem('hideAyat',$('hv').checked?'1':'0')}catch(e){}applyHv()};
// ===== الحفظ المحلي =====
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}};
const put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}};
let weak=get('weak',{});
const DAY=864e5,STEP=[0,1,3,7,14,30],counted=new Set();
function saveWeak(){for(const[k,m]of E){const v=k.split(',').slice(0,2).join(',');if(counted.has(v)||![...m.values()].some(x=>!x.soft))continue;counted.add(v);weak[v]={box:0,due:Date.now(),n:(weak[v]?.n||0)+1}}put('weak',weak)}
addEventListener('pagehide',saveWeak);
const verse=k=>{const[s,a]=k.split(',').map(Number);return words(s,a)[1].join(' ')};
const label=k=>{const[s,a]=k.split(',').map(Number);return name(s)+' — آية '+AR(a)};
// ===== مراجعة مواضع الضعف =====
function review(){const all=Object.keys(weak),due=all.filter(k=>weak[k].due<=Date.now()).sort((a,b)=>weak[b].n-weak[a].n),k=due[0];
 if(!k){dlg('مواضع ضعفي',all.length?`<p>مفيش مراجعة مستحقة دلوقتي. عندك ${AR(all.length)} موضع متسجل.</p>`:'<p>لسه مفيش مواضع. سمّع، والآيات اللي تغلط فيها هتتجمع هنا.</p>');return}
 const[s,a]=k.split(',').map(Number);
 dlg('مواضع ضعفي — فاضل '+AR(due.length),`<p><b>${label(k)}</b><br>${words(s,a)[1].slice(0,3).join(' ')} …</p><p class="qv" id="rv" hidden>${verse(k)}</p><p><button id="show">أظهر الآية</button> <button id="yes">حفظتها</button> <button id="no">لسه</button> <button data-go="${k}">افتح في المصحف</button></p>`);
 $('show').onclick=()=>$('rv').hidden=false;
 const mark=ok=>{const w=weak[k];w.box=ok?w.box+1:0;if(w.box>=STEP.length)delete weak[k];else w.due=Date.now()+(ok?STEP[w.box]:1)*DAY;put('weak',weak);$('d').close();review()};
 $('yes').onclick=()=>mark(true);$('no').onclick=()=>mark(false)}
// ===== اختبار المتشابهات =====
const mix=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
let pool=null,score=0,total=0;
function quiz(){pool??=[...G.keys()].filter(hit);
 for(let t=0;t<500;t++){const key=pool[Math.random()*pool.length|0],len=key.split(' ').length;
  const opts=mix([...G.get(key)]).map(v=>{const[s,a]=v.split(',').map(Number),w=words(s,a)[1].filter(isW),i=(' '+bare(s,a).join(' ')+' ').indexOf(' '+key+' ');
   const at=bare(s,a).join(' ').slice(0,i).split(' ').filter(Boolean).length+len;return{v,head:w.slice(0,at).join(' '),tail:w.slice(at,at+5).join(' ')}}).filter(o=>o.tail);
  const ok=opts[0];if(!ok)continue;
  const seen=[],list=opts.filter(o=>{const p=clean(o.tail);if(seen.some(q=>q.startsWith(p)||p.startsWith(q)))return false;seen.push(p);return true}).slice(0,4);
  if(list.length<2)continue;
  dlg('اختبار المتشابهات — '+AR(score)+' من '+AR(total),`<p><b>${label(ok.v)}</b></p><p class="qv">${ok.head} ……</p>${mix(list).map(o=>`<button class="opt" data-ok="${o===ok?1:0}">${o.tail}</button>`).join('')}<p id="res"></p><button id="more">سؤال تاني</button> <button data-go="${ok.v}">افتح الآية</button>`);
  let done=false;$('d').querySelectorAll('.opt').forEach(b=>b.onclick=()=>{if(done)return;done=true;total++;const right=b.dataset.ok==='1';if(right)score++;
   else{weak[ok.v]={box:0,due:Date.now(),n:(weak[ok.v]?.n||0)+1};put('weak',weak)}
   $('d').querySelector('[data-ok="1"]').classList.add('right');if(!right)b.classList.add('wrong');$('res').textContent=right?'صح':'الصح هو المتلوّن بالأخضر، واتضاف لمواضع ضعفك'});
  $('more').onclick=()=>{$('d').close();quiz()};return}}
// ===== فروق الآيتين =====
function diff(x,y){const c=Array.from({length:x.length+1},()=>Array(y.length+1).fill(0));
 for(let i=x.length-1;i>=0;i--)for(let j=y.length-1;j>=0;j--)c[i][j]=x[i]===y[j]?c[i+1][j+1]+1:Math.max(c[i+1][j],c[i][j+1]);
 const A=new Set(),B=new Set();for(let i=0,j=0;i<x.length&&j<y.length;){if(x[i]===y[j]){A.add(i++);B.add(j++)}else if(c[i+1][j]>=c[i][j+1])i++;else j++}return[A,B]}
function paint(w,same_,other,otherSame){const rest=other.filter((_,i)=>!otherSame.has(i)),stem=t=>t.replace(/^[وف]/,'');let i=0;
 return w.map(t=>{if(!isW(t))return t;const n=i++;if(same_.has(n))return t;const b=strip(t);
  const cls=rest.includes(b)?'mv':rest.some(r=>stem(r)===stem(b))?'ch':'ad';return`<mark class="${cls}">${t}</mark>`}).join(' ')}
function compare(src,v){const p=k=>k.split(',').map(Number),x=bare(...p(src)),y=bare(...p(v)),[A,B]=diff(x,y);
 return`<p class="qv">${paint(words(...p(v))[1],B,x,A)}</p><p class="qv mine"><small>آيتك:</small> ${paint(words(...p(src))[1],A,y,B)}</p>`}
// ===== النسخ الاحتياطي =====
$('o').querySelector('details').insertAdjacentHTML('beforebegin','<p><button type="button" id="exp">تصدير العلامات والملاحظات</button> <button type="button" id="imp">استيراد</button><input type="file" id="impf" accept=".json" hidden><br><span id="bk"></span></p>');
$('exp').onclick=()=>{const u=URL.createObjectURL(new Blob([JSON.stringify({marks,notes,weak},null,1)],{type:'application/json'})),l=document.createElement('a');l.href=u;l.download='mushaf-backup.json';l.click();setTimeout(()=>URL.revokeObjectURL(u),1000)};
$('imp').onclick=()=>$('impf').click();
$('impf').onchange=async()=>{const f=$('impf').files[0];$('impf').value='';if(!f)return;
 try{const d=JSON.parse(await f.text()),ok=k=>{const[s,a]=String(k).split(',').map(Number);return /^\d+,\d+$/.test(k)&&!!S[s-1]?.[a-1]};
  if(!Array.isArray(d.marks))throw 0;
  marks=[...new Set([...marks,...d.marks.filter(ok)])];
  for(const[k,v]of Object.entries(d.notes||{}))if(ok(k)&&typeof v==='string')notes[k]=notes[k]&&notes[k]!==v?notes[k]+'\n'+v:v;
  for(const[k,v]of Object.entries(d.weak||{}))if(ok(k)&&Number.isFinite(v?.due))weak[k]={box:+v.box||0,due:v.due,n:+v.n||1};
  $('bk').textContent=keep()&&put('weak',weak)?'تم الاستيراد':'تعذر الحفظ على الجهاز';page(cur)}catch(e){$('bk').textContent='الملف مش نسخة احتياطية صالحة'}};
// ===== أزرار الفهرس =====
$('list').insertAdjacentHTML('beforebegin','<div id="tools"><button id="qz">اختبار المتشابهات</button><button id="wk">مواضع ضعفي</button></div>');
$('qz').onclick=quiz;$('wk').onclick=review;
const f0=+get('fs',0);if(f0)size(f0-fs);
const p0=+get('page',0);page(P[p0]?p0:0);

}).catch(e=>{console.error(e);document.getElementById('list').textContent='تعذر تحميل المصحف. افتح الصفحة من استضافة أو سيرفر محلي.'});
