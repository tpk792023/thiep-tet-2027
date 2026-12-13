// Giữ lịch trên máy để mở được khi không có mạng. Đổi số phiên bản mỗi lần sửa lịch.
const KHO='lich-1',TEP=['./','index.html','kieu.css','am.js','hoa.js','lich.js','manifest.webmanifest','icon-192.png','icon-512.png'];
const cat=(q,r)=>{const c=r.clone();caches.open(KHO).then(k=>k.put(q,c));return r};
self.addEventListener('install',e=>e.waitUntil(caches.open(KHO).then(c=>c.addAll(TEP)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('lich-')&&x!==KHO).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url);
 if(u.origin===location.origin)e.respondWith(fetch(q).then(r=>r.ok?cat(q,r):r).catch(()=>caches.match(q,{ignoreSearch:true})));
 else if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.host))e.respondWith(caches.match(q).then(r=>r||fetch(q).then(r=>cat(q,r))))});
