importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js','https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
firebase.initializeApp({apiKey:'AIzaSyDUWxd1JAfXwTaYG6j84ZV7kLOf_qTfeX4',authDomain:'cv-marcacoes.firebaseapp.com',projectId:'cv-marcacoes',storageBucket:'cv-marcacoes.firebasestorage.app',messagingSenderId:'176270187929',appId:'1:176270187929:web:2bd90ac065cf0db305c708'});
const m=firebase.messaging();
m.onBackgroundMessage(p=>{const d=p.data||{};self.registration.showNotification(d.titulo||'Centro Veterinário Linda-a-Velha',{body:d.texto||'',icon:'icon-192.png',badge:'icon-192.png',data:{url:d.url||'./'}})});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=(e.notification.data&&e.notification.data.url)||'./';e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{for(const c of l){if('focus' in c)return c.focus()}return clients.openWindow(u)}))});
