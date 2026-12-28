/* TekLab notifications: shows a phone notification for new chat messages and opens the chat when tapped. */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{let d={};try{d=e.data?e.data.json():{}}catch(x){d={body:e.data?e.data.text():''}}
  const title=d.title||'TekLab',opts={body:d.body||'New message',icon:'/icon-192-2.png',badge:'/favicon-32-2.png',tag:d.tag||'teklab-chat',renotify:true,data:{url:d.url||'/'}};
  e.waitUntil(self.registration.showNotification(title,opts))});
self.addEventListener('notificationclick',e=>{e.notification.close();const url=(e.notification.data&&e.notification.data.url)||'/';
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{for(const c of list){if('focus' in c){c.postMessage({type:'open-chat',url});return c.focus()}}return self.clients.openWindow(url)}))});
