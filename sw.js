const V='mushaf-v2',SHELL=['./','index.html','app.js','style.css','quran.json'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// الشبكة أولًا لملفات التطبيق، والكاش أولًا للخطوط ومكتبة التسميع
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url),own=u.origin===location.origin,ext=/fonts\.(googleapis|gstatic)\.com|esm\.sh/.test(u.host);
 if(r.method!=='GET'||!(own||ext))return;
 const net=()=>fetch(r).then(x=>{if(x.ok){const c=x.clone();caches.open(V).then(s=>s.put(r,c))}return x});
 e.respondWith(own?net().catch(()=>caches.match(r,{ignoreSearch:true})):caches.match(r).then(m=>m||net()))});
