// De app is verhuisd naar /goob-games/: deze oude versie ruimt zichzelf op.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.registration.unregister()));
