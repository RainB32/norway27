// 신호가 없어도 열리도록 앱 파일을 휴대폰에 저장한다
const V='no27-3e79b852',F=['./','index.html','cloud.js','firebase-config.js','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('no27-')&&n!==V&&n!=='no27-font').map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
 if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return e.respondWith(caches.open('no27-font').then(async c=>{const m=await c.match(e.request);if(m)return m;const r=await fetch(e.request);if(r.ok||r.type==='opaque')c.put(e.request,r.clone());return r}));
 if(u.origin!==location.origin)return;
 e.respondWith((async()=>{const c=await caches.open(V);try{const t=new AbortController(),i=setTimeout(()=>t.abort(),4000),r=await fetch(e.request,{signal:t.signal,cache:'no-cache'});clearTimeout(i);if(r.ok)c.put(e.request,r.clone());return r}catch{return await c.match(e.request,{ignoreSearch:true})||(e.request.mode==='navigate'?c.match('index.html'):Response.error())}})())});
