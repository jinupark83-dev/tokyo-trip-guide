/* 받아 둔 파일이 있으면 그것을, 없으면 인터넷에서 받아 저장한다. 바꾸는 건 안내서의 「새 버전 받기」만 */
const C='trip-off';self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url),same=u.origin===location.origin,font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
if(!same&&!font)return;if(same&&u.pathname.endsWith('/version.json'))return;
const base=new URL('./',self.registration.scope).pathname,key=same?(u.pathname.endsWith('/')?u.pathname+'index.html':u.pathname):r.url;
e.respondWith(caches.open(C).then(async c=>{const m=await c.match(key,{ignoreSearch:true});if(m)return m;try{const res=await fetch(r);if(res.ok||res.type==='opaque')c.put(key,res.clone());return res}catch(err){if(r.mode==='navigate'){const i=await c.match(base+'index.html');if(i)return i}throw err}}))});
