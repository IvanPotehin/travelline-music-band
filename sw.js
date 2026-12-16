// The online library always checks for the current access list. Never cache decrypted content.
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
  if(event.request.mode!=='navigate'||!event.request.url.startsWith(self.registration.scope))return;
  event.respondWith(fetch(event.request).catch(()=>new Response(
    '<!doctype html><html lang="ru"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>TravelLine Music Band</title><body style="background:#121215;color:#f5f4ed;padding:9vw;font:17px system-ui"><strong style="color:#ff774e">TravelLine Music Band</strong><h1>Репертуар недоступен</h1><p>Проверьте интернет и повторите попытку.</p><a style="color:#ff885b" href="./">Обновить</a></body></html>',{headers:{'Content-Type':'text/html;charset=utf-8','Cache-Control':'no-store'}})));
});
