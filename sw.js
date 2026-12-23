// حفظ الصفحة ومكتبة تلاوة للعمل بدون نت (الموديل تخزنه المكتبة نفسها)
const C='mushaf-v1';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.add('./index.html')).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.pathname.endsWith('.onnx'))return;
 const own=u.origin===location.origin,lib=/(^|\.)(esm\.sh|fonts\.googleapis\.com|fonts\.gstatic\.com|tilawa\.dev)$/.test(u.hostname);if(!own&&!lib)return;
 const net=()=>fetch(r).then(res=>{if(res.ok){const copy=res.clone();caches.open(C).then(c=>c.put(r,copy))}return res});
 e.respondWith(own?net().catch(()=>caches.match(r).then(m=>m||caches.match('./index.html'))):caches.match(r).then(m=>m||net()))});
