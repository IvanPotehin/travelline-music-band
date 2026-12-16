// The online library always checks for the current access list. Never cache decrypted content.
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return;
  const url=new URL(req.url);
  if(req.mode!=='navigate'){
    if(['image','font','manifest'].includes(req.destination)&&!url.searchParams.has('rev')){
      const revision=new URL(self.location.href).searchParams.get('rev');
      if(!revision)return;
      url.searchParams.set('rev',revision);
      event.respondWith(fetch(new Request(url.href,req),{cache:'no-store'}));
    }
    return;
  }
  // Request a fresh entry point on each launch, even with an older installed icon.
  url.hash='';
  url.searchParams.set('launch',String(Date.now()));
  event.respondWith(fetch(url,{cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',redirect:'error'}).catch(()=>new Response(
    '<!doctype html><html lang="ru"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>TravelLine Music Band</title><body style="background:#121215;color:#f9f8ff;padding:9vw;font:17px system-ui"><strong style="color:#d1b3ff">TravelLine Music Band</strong><h1>Репертуар недоступен</h1><p>Проверьте интернет и повторите попытку.</p><a style="color:#d1b3ff" href="./">Обновить</a></body></html>',{headers:{'Content-Type':'text/html;charset=utf-8','Cache-Control':'no-store'}})));
});
