// Scrabble KG · © 2026 KANGA KOUMOU Gloire Fridney (Congo). Tous droits réservés.
// Reproduction interdite sans autorisation de l'auteur. Voir LICENSE.
// Garde l'appli en mémoire sur le téléphone pour qu'elle s'ouvre sans connexion.
const C='scrabble-v21';
const BASE=['./','./index.html','./icon.png','./mots-5-lettres.txt','./mots-7-lettres.txt'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(BASE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  // Définitions : gérées par l'appli elle-même (gardées dans IndexedDB)
  if(u.hostname.endsWith('wiktionary.org'))return;
  // La page elle-même : on prend la version en ligne si possible (mises à jour), sinon celle en mémoire
  if(r.mode==='navigate'||u.pathname.endsWith('/index.html')){
    e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put('./index.html',cp));return res}).catch(()=>caches.match('./index.html')));
    return;
  }
  // Le reste (icône, polices, outils de lecture d'images et de PDF) : en mémoire d'abord
  e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res})));
});
