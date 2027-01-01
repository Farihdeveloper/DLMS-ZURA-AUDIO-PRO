// ZURA AUDIO PRO V2.0.0_DEV_B003 — complete offline shell only.
// Never cache user audio files, tab content, media streams, or third-party URLs.
// No reload, audio interruption, or forced navigation during service-worker update.
const RELEASE='V2.0.0_DEV_B003';
const scope=new URL(self.registration.scope);
const PREFIX='zura-audio-pro:'+self.registration.scope+':';
const CACHE=PREFIX+RELEASE;
const EXPECTED={
  "index.html": "600bf38c0516dce925bebd6ee066ea99c1e73ef2e1e357f111beef3be4b87dff",
  "manifest.webmanifest": "6242da2c39a0edc943a7c0bcc61e69f6dd287a0e5164d3be215577f81546ffa6",
  "icon-192.png": "b45289ef43485a4412ad5f78879cd582f9afb8fc1f8d92f83ac6c565f2e012ed",
  "icon-512.png": "2e373a42013b8c8f3aa771f175f3566ff3b925401bd002b026451f474e941f06",
  "icon-maskable-512.png": "2e373a42013b8c8f3aa771f175f3566ff3b925401bd002b026451f474e941f06",
  "apple-touch-icon.png": "e2f7147d45494cd48cc165e1ee78340cff984ffa0a38cb2020ff355fdb2e8bbb"
};
const FILES=Object.keys(EXPECTED);
const urlFor=f=>new URL(f,scope).href;
const HEX=b=>Array.from(new Uint8Array(b),v=>v.toString(16).padStart(2,'0')).join('');
async function digest(res){return HEX(await crypto.subtle.digest('SHA-256',await res.arrayBuffer()));}
async function installRelease(){
 try{
  const c=await caches.open(CACHE);
  for(const f of FILES){
   const u=urlFor(f),res=await fetch(new Request(u,{cache:'reload',credentials:'same-origin'}));
   if(!res.ok||res.redirected||await digest(res.clone())!==EXPECTED[f])throw Error('Invalid release asset: '+f);
   await c.put(u,res);
  }
  await self.skipWaiting();
 }catch(e){await caches.delete(CACHE);throw e;}
}
self.addEventListener('install',e=>e.waitUntil(installRelease()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(PREFIX)&&k!==CACHE)await caches.delete(k);
 await self.clients.claim();
})()));
async function getShell(){
 const c=await caches.open(CACHE),cached=await c.match(urlFor('index.html'));
 if(cached)return cached;
 // Storage eviction: fetch only a version-matching shell, otherwise report offline failure.
 const res=await fetch(new Request(urlFor('index.html'),{cache:'no-store',credentials:'same-origin'}));
 if(!res.ok||res.redirected||await digest(res.clone())!==EXPECTED['index.html'])throw Error('Offline shell unavailable');
 await c.put(urlFor('index.html'),res.clone());return res;
}
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==scope.origin||!r.url.startsWith(scope.href))return;
 if(r.mode==='navigate'&&(u.pathname===scope.pathname||u.pathname===new URL('index.html',scope).pathname)){
  e.respondWith(getShell());return;
 }
 const f=FILES.find(f=>urlFor(f)===r.url);
 if(f)e.respondWith((async()=>{const c=await caches.open(CACHE),hit=await c.match(r);if(hit)return hit;const res=await fetch(r);if(!res.ok||res.redirected||await digest(res.clone())!==EXPECTED[f])throw Error('Asset unavailable');await c.put(r,res.clone());return res;})());
});
self.addEventListener('message',e=>{
 if(e.data?.type!=='ZURA_OFFLINE_CHECK'||!e.ports?.[0])return;
 e.waitUntil((async()=>{let ready=false;try{const c=await caches.open(CACHE);ready=(await Promise.all(FILES.map(f=>c.match(urlFor(f))))).every(Boolean);}catch(_){}
 e.ports[0].postMessage({release:RELEASE,ready});})());
});
